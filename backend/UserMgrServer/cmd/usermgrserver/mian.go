package main

import (
	"UserMgrServer/internal/config"
	mygrpc "UserMgrServer/internal/grpc"
	"UserMgrServer/internal/mysql"
	gatepb "UserMgrServer/internal/pb/gate"
	"log"
	"net"
	"strconv"

	"google.golang.org/grpc"
)

func main() {
	if err := config.LoadConfig(); err != nil {
		log.Fatalf("配置文件读取失败 %v", err)
	}
	lis, err := net.Listen("tcp", ":"+strconv.Itoa(config.Cfg.UserMgrServer.Port))
	if err != nil {
		log.Fatal("服务器启用失败")
	}

	db, err := mysql.NewDB()
	if err != nil {
		log.Fatalf("MySQL启用失败 %v", err)
	}
	s := grpc.NewServer()
	gatepb.RegisterUserMgrServiceServer(s, mygrpc.NewGateServer(db))

	if err := s.Serve(lis); err != nil {
		log.Fatalf("gRPC服务器异常退出: %v", err)
	}

}
