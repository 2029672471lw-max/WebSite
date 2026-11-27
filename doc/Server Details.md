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