package mygrpc

import (
	"context"

	userpb "GateServer/internal/pb/user"

	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

type UserClient struct {
	conn   *grpc.ClientConn
	client userpb.UserMgrServiceClient
}

func NewUserClient(addr string) (*UserClient, error) {
	conn, err := grpc.NewClient(
		addr,
		grpc.WithTransportCredentials(insecure.NewCredentials()),
	)
	if err != nil {
		return nil, err
	}

	return &UserClient{
		conn:   conn,
		client: userpb.NewUserMgrServiceClient(conn),
	}, nil
}

func (c *UserClient) Login(
	ctx context.Context,
	request_id string,
	phone string,
	password string,
) (*userpb.LoginResponse, error) {

	req := &userpb.LoginRequest{
		RequestId: request_id,
		Phone:     phone,
		Password:  password,
	}

	return c.client.Login(ctx, req)
}

func (c *UserClient) Close() error {
	return c.conn.Close()
}
