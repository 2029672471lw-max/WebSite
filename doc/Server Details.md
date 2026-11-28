## WebServer
### 文件结构
- `GateServer/`
    - `cmd/`
        - `webserver`
            - `main.go`
    - `internal/`
        - `config/`
            - `config.go`
        - `server/`
            - `server.go`
        - `router/`
            - `router.go`
    - `web/`
    - `configs/`
        - `config.yaml`
    - `proto/`
        - `verify/`
            - `verify.proto`
#### 结构说明
- `cmd/`
    存储主程序的go文件，整个进程的入口
- `internal/`
    存储服务器实现的代码
    - `config/`
        - `config.go`
            读取config信息
    - `middleware/`
        用于存储一些工具
    - `server/`
        - `server.go`
            储服务器管理与实现
    - `handler`
        请求处理逻辑实现
        - `page_handler.go`
        - `user_handler.go`
    - `router/`
        - `router.go`
            用于与其他服务器通信
    - `grpc/`
        用于存储grpc的文件
    - `proto/`
        用来存放proto文件

### 功能说明
#### 手机验证服务
计划订购阿里等短信验证服务
#### 账号登录功能
```
前端
 |
 |  HTTPS
 |  {phone,password}
 v
GateServer
 |
 |  gRPC
 |  {request_id,phone,password}
 v
UserMgrServer
 |
 |  gRPC
 |  {error_code,access_token,expires_in}
 v
GateServer
 |
 |  HTTPS
 |  {error_code，data:{access_token,expires_in}}
 v
前端
```

