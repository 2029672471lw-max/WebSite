package config

import (
	"fmt"
	"os"

	"gopkg.in/yaml.v3"
)

type Config struct {
	GateServer    ServerConfig `yaml:"GateServer"`
	UserMgrServer ServerConfig `yaml:"UserMgrServer"`
	VerifyServer  ServerConfig `yaml:"VerifyServer"`
	OrderServer   ServerConfig `yaml:"OrderServer"`
	MySQL         MySQLConfig  `yaml:"MySQL"`
}

type ServerConfig struct {
	Host string `yaml:"Host"`
	Port int    `yaml:"Port"`
}

type MySQLConfig struct {
	Host      string `yaml:"Host"`
	Port      int    `yaml:"Port"`
	User      string `yaml:"User"`
	Password  string `yaml:"Password"`
	TableName string `yaml:"TableName"`
}

func LoadConfig(path string) (*Config, error) {
	data, err := os.ReadFile(path)
	if err != nil {
		return nil, fmt.Errorf("read config error: %w", err)
	}

	var cfg Config

	if err := yaml.Unmarshal(data, &cfg); err != nil {
		return nil, fmt.Errorf("parse config: %w", err)
	}
	return &cfg, nil
}

func (cfg *Config) PrintConfig() {
	fmt.Println("=====Configuration=====")

	fmt.Println("[GateServer]")
	fmt.Printf("Host: %s\n", cfg.GateServer.Host)
	fmt.Printf("Port: %d\n", cfg.GateServer.Port)

	fmt.Println("\n[UserMgrServer]")
	fmt.Printf("Host: %s\n", cfg.UserMgrServer.Host)
	fmt.Printf("Port: %d\n", cfg.UserMgrServer.Port)

	fmt.Println("\n[VerifyServer]")
	fmt.Printf("Host: %s\n", cfg.VerifyServer.Host)
	fmt.Printf("Port: %d\n", cfg.VerifyServer.Port)

	fmt.Println("\n[OrderServer]")
	fmt.Printf("Host: %s\n", cfg.OrderServer.Host)
	fmt.Printf("Port: %d\n", cfg.OrderServer.Port)

	fmt.Printf("\n[MySQL]")
	fmt.Printf("Host: %s\n", cfg.MySQL.Host)
	fmt.Printf("Port: %d\n", cfg.MySQL.Port)
	fmt.Printf("User: %s\n", cfg.MySQL.User)
	fmt.Printf("Password: %s\n", cfg.MySQL.Password)
	fmt.Printf("TableName: %s\n", cfg.MySQL.TableName)
	fmt.Printf("========================")
}
