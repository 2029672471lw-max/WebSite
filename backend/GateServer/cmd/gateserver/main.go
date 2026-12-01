package main

import (
	"context"
	"log"
	"os"
	"os/signal"
	"strconv"
	"syscall"
	"time"

	"GateServer/internal/config"
	mygrpc "GateServer/internal/grpc"
	"GateServer/internal/router"
	"GateServer/internal/server"
)

func main() {
	cfg, err := config.LoadConfig()
	if err != nil {
		log.Fatalf("配置文件读取失败 %v", err)
	}
	cfg.PrintConfig()
	//拼凑配置文件信息
	UserMgrAddr := cfg.UserMgrServer.Host + ":" + strconv.Itoa(cfg.UserMgrServer.Port)

	//启用gRPC并注册入路由器
	mux := router.NewRouter(startGRPC(UserMgrAddr))

	//启用HTTP服务器监听前端
	httpServer := server.CreateHTTPServer(strconv.Itoa(cfg.GateServer.Port), mux)

	ctx, stop := signal.NotifyContext(
		context.Background(),
		os.Interrupt,
		syscall.SIGTERM,
	)
	defer stop()

	//创建channel，以接受GoRoutine的错误信息
	errCh := make(chan error, 1)
	go func() {
		log.Println("GateServer listening on:" + strconv.Itoa(cfg.GateServer.Port))
		errCh <- httpServer.Start()
	}()

	//处理服务器退出或异常信号
	select {
	case err := <-errCh:
		if err != nil {
			log.Fatalf("HTTP server failed: %v", err)
		}
	case <-ctx.Done():
		log.Println("Shutdown signal received")
	}

	//优雅关闭
	shutdownCtx, cancel := context.WithTimeout(
		context.Background(),
		10*time.Second,
	)

	defer cancel()

	if err := httpServer.Close(shutdownCtx); err != nil {
		log.Println("GateServer stopped")
	}
}

func startGRPC(userMgrAddr string) *mygrpc.UserClient {
	user_client, err := mygrpc.NewUserClient(userMgrAddr)
	if err != nil {
		log.Fatal("grpc.UserClient创建失败")
	}
	return user_client
}
