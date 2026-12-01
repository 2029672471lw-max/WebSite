package main

import (
	"crypto/rand"
	"encoding/base64"
	"log"
	"os"
)

func main() {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		log.Fatal("密钥生成错误")
	}
	secret := base64.StdEncoding.EncodeToString(b)
	if _, err := os.Stat("configs/jwt.yaml"); err == nil {
		log.Fatal("文件以存在，请检查configs/jwt.yaml是否已存在")
	}

	err := os.WriteFile(
		"configs/jwt.yaml",
		[]byte("Jwt:\n    Secret: "+`"`+secret+`"`),
		0660,
	)

	if err != nil {
		log.Fatal("密钥写入失败")
	}
	log.Println("密钥生成完毕")
}
