package router

import (
	"net/http"

	mygrpc "GateServer/internal/grpc"
	"GateServer/internal/handler"
)

func NewRouter(userClient *mygrpc.UserClient) http.Handler {
	mux := http.NewServeMux()
	login_handler := handler.NewLoginHandler(userClient)

	mux.HandleFunc("GET /health", handler.HealthHandle)
	mux.HandleFunc("GET api/login", login_handler.LoginHandle)

	return mux
}
