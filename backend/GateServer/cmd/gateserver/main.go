package main

import (
	"GateServer/internal/config"
	"log"
)

func main() {
	cfg, err := config.LoadConfig("configs/configs.yaml")
	if err != nil {
		log.Fatal("配置文件读取失败")
	}

	cfg.PrintConfig()
}
