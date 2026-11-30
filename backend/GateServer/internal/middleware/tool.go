package tool

import (
	"crypto/rand"
	"encoding/hex"
)

func GenerateRequestID() (string, error) {
	data := make([]byte, 16)

	if _, err := rand.Read(data); err != nil {
		return "", err
	}

	return hex.EncodeToString(data), nil
}
