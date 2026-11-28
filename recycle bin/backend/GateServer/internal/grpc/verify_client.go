package grpc

import (
	"context"

	verifypb "GateServer/internal/pb/verify"

	"google.golang.org/grpc"
	"google.golang.org/grpc/credentials/insecure"
)

type VerifyClient struct {
	conn   *grpc.ClientConn
	client verifypb.VerifyServiceClient
}

func NewVerifyClient(addr string) (*VerifyClient, error) {
	conn, err := grpc.NewClient(
		addr,
		grpc.WithTransportCredentials(insecure.NewCredentials()),
	)
	if err != nil {
		return nil, err
	}

	return &VerifyClient{
		conn:   conn,
		client: verifypb.NewVerifyServiceClient(conn),
	}, nil
}

// 发送验证码
func (c *VerifyClient) SendCode(
	ctx context.Context,
	purpose int32,
	requestID string,
	phone string,
) (*verifypb.SendCodeResponse, error) {

	req := &verifypb.SendCodeRequest{
		Purpose:   purpose,
		RequestId: requestID,
		Phone:     phone,
	}

	return c.client.SendCode(ctx, req)
}

// 核实验证码
func (c *VerifyClient) VerifyCode(
	ctx context.Context,
	purpose int32,
	requestID string,
	phone string,
	code string,
) (*verifypb.VerifyCodeResponse, error) {

	req := &verifypb.VerifyCodeRequest{
		Purpose:          purpose,
		RequestId:        requestID,
		Phone:            phone,
		VerificationCode: code,
	}

	return c.client.VerifyCode(ctx, req)
}

// 关闭连接
func (c *VerifyClient) Close() error {
	return c.conn.Close()
}
