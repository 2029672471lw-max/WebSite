package mygrpc

import (
	"context"
	"database/sql"

	jwt "UserMgrServer/internal/middleware"
	"UserMgrServer/internal/mysql"
	gatepb "UserMgrServer/internal/pb/gate"
)

type GateServer struct {
	gatepb.UnimplementedUserMgrServiceServer
	db *sql.DB
}

func NewGateServer(db *sql.DB) *GateServer {
	return &GateServer{db: db}
}

func (s *GateServer) Login(
	ctx context.Context,
	req *gatepb.LoginRequest,
) (*gatepb.LoginResponse, error) {
	resp := &gatepb.LoginResponse{
		ErrorCode: 0,
	}

	userInfo, err := mysql.GetInfoByPhone(ctx, s.db, req.Phone)
	if err != nil {
		resp.ErrorCode = 020001
		resp.Message = "mysql调用失败"
		return resp, err
	}
	//进行错误判断
	if userInfo.Phone == "" {
		resp.ErrorCode = 021001
		resp.Message = "手机号不存在"
		return resp, err
	}
	if userInfo.Password_hash != req.Password {
		resp.ErrorCode = 021001
		resp.Message = "密码错误"
		return resp, err
	}

	//生成 token
	token, err := jwt.GenerateToken(userInfo.Uid)
	if err != nil || token == "" {
		resp.ErrorCode = 020002
		resp.Message = "token生成错误"
		return resp, err
	}
	resp.AccessToken = token
	return resp, nil
}
