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
	Jwt           JwtConfig    `yaml:"Jwt"`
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

type JwtConfig struct {
	Secret string `yaml:"secret"`
}

func LoadConfig() error {
	//读取解压configs.yaml
	data, err := os.ReadFile("configs/configs.yaml")
	if err != nil {
		return fmt.Errorf("read config error: %w", err)
	}
	if err := yaml.Unmarshal(data, &Cfg); err != nil {
		return fmt.Errorf("parse config error: %w", err)
	}
	//读取解压jwt.yaml
	data, err = os.ReadFile("configs/jwt.yaml")
	if err != nil {
		return fmt.Errorf("read config error: %w", err)
	}
	if err = yaml.Unmarshal(data, &Cfg); err != nil {
		return fmt.Errorf("parse config error: %w", err)
	}
	return nil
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

var Cfg Config
