package server

import (
	"context"
	"net/http"
	"time"

	"errors"
)

type HTTPServer struct {
	server *http.Server
}

func CreateHTTPServer(addr string, handler http.Handler) *HTTPServer {
	s := &http.Server{
		Addr:    addr,
		Handler: handler,

		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,

		MaxHeaderBytes: http.DefaultMaxHeaderBytes,
	}

	return &HTTPServer{
		server: s,
	}
}

func (s *HTTPServer) Start() error {
	err := s.server.ListenAndServe()

	if errors.Is(err, http.ErrServerClosed) {
		return nil
	}

	return err
}

func (s *HTTPServer) Close(ctx context.Context) error {
	return s.server.Shutdown(ctx)
}
