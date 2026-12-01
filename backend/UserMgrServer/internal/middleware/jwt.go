package jwt

import (
	"UserMgrServer/internal/config"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

func GenerateToken(uid int64) (string, error) {
	claims := jwt.MapClaims{
		"uid": uid,
		"exp": time.Now().Add(2 * time.Hour).Unix(),
	}

	return jwt.NewWithClaims(jwt.SigningMethodHS256, claims).
		SignedString([]byte(config.Cfg.Jwt.Secret))
}
