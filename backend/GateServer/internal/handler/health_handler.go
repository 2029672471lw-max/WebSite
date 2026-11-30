package handler

import (
	"net/http"
)

func HealthHandle(w http.ResponseWriter, r *http.Request) {
	w.WriteHeader(http.StatusOK)
	w.Write([]byte("GateServer is running"))
}
