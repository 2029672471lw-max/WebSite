package handler

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"strings"
	"time"

	mygrpc "GateServer/internal/grpc"
	tool "GateServer/internal/middleware"
)

// 定义LoginHandler与其构造函数
type LoginHandler struct {
	userClient *mygrpc.UserClient
}

func NewLoginHandler(userClient *mygrpc.UserClient) *LoginHandler {
	return &LoginHandler{
		userClient: userClient,
	}
}

// 定义请求与返回body的结构体
type LoginRequest struct {
	Phone    string `json:"phone"`
	Password string `json:"password"`
}

type LoginResponse struct {
	ErrorCode int32  `json:"error_code"`
	Message   string `json:"message"`
}

// 实现登录接口
func (h *LoginHandler) LoginHandle(w http.ResponseWriter, r *http.Request) {
	//解析 HTTP 请求的，解析JOSN文件
	var req LoginRequest

	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<20))

	if err := decoder.Decode(&req); err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}
	//检查JSON对象是否为一，不唯一为返回错误
	var extra interface{}
	if err := decoder.Decode(&extra); !errors.Is(err, io.EOF) {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	//json值检验
	req.Phone = strings.TrimSpace(req.Phone)
	req.Password = strings.TrimSpace(req.Password)
	if req.Phone == "" || req.Password == "" {
		writeJSON(w, http.StatusBadRequest, LoginResponse{
			ErrorCode: 5002,
			Message:   "手机号或密码不能为空",
		})
		return
	}

	//生成 request_id
	requestID, err := tool.GenerateRequestID()
	if err != nil {
		writeJSON(w, http.StatusBadRequest, LoginResponse{
			ErrorCode: 5000,
			Message:   "服务器内部错误",
		})
		return
	}

	//通过gRPC调用Login
	ctx, cancel := context.WithTimeout(r.Context(), 5*time.Second)
	defer cancel()

	grpcResp, err := h.userClient.Login(
		ctx,
		requestID,
		req.Phone,
		req.Password,
	)

	if err != nil {
		writeJSON(w, http.StatusBadGateway, LoginResponse{
			ErrorCode: 5001,
			Message:   "UserMgr服务器暂不可用",
		})
		return
	}

	//判断grpc结果
	if grpcResp.GetErrorCode() != 0 {
		writeJSON(w, http.StatusUnauthorized, LoginResponse{
			ErrorCode: grpcResp.ErrorCode,
			Message:   grpcResp.Message,
		})
		return
	}

	//设置Token
	token := grpcResp.AccessToken
	expiresIn := grpcResp.ExpiresIn
	if token == "" || expiresIn <= 0 {
		writeJSON(w, http.StatusInternalServerError, LoginResponse{
			ErrorCode: 5002,
			Message:   "UserMsg返回数据异常",
		})
		return
	}

	http.SetCookie(w, &http.Cookie{
		Name:     "access_token",
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		Secure:   true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   int(expiresIn),
	})
}

func writeJSON(w http.ResponseWriter, status int, resp LoginResponse) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)

	_ = json.NewEncoder(w).Encode(resp)
}
