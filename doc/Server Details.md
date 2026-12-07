## GateServer
### 文件结构
- `GateServer/`
    - `cmd/`
        - `webserver`
            - `main.go`
            启动服务器
        - `grpc`
            - `user_generation.bat`
            生成grpc文件
    - `configs/`
        - `configs.yaml`
        配置文件存储
    - `internal/`
        存储服务器实现的代码
        - `config/`
            - `config.go`
                读取config信息
        - `grpc/`
            用来实现与其他服务器grpc通信的文件
        - `handler/`
            请求处理逻辑实现
            - `health_handler.go`
            - `login_handler.go`
        - `middleware/`
            用于存储一些工具函数
        - `pb/`
            存放grpc生成的pb文件
            - `user/`
        - `router/`
            用于对请求的解耦与调用
            - `router.go`
        - `server/`
            储服务器管理与实现
            - `server.go`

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
## UserMgrServer
- `UserMgrServer/`
    - `cmd/`
        - `webserver/`
            - `main.go`
        - `mysql/`
            用于创建用户表
            - `create_user_table.go`
    - `internal/`
        - `config/`
        - `grpc/`
        - `middleware/`
        - `pb/`
        - `router/`
        - `server/`
    - `configs/`
        - `config.yaml`


## Web 静态预览
frontend/web/public/orchard/index.html 为独立梨园首页，images/ 存放展示图片。无需启动服务。
