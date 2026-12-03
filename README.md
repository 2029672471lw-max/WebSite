# WebSite
## 项目简介
用于宣传梨园
## 功能需求
- 前端
	- 展示，宣传
- 后端
	- 园主/管理员，上传宣传视频/图片/文章
		通过用户uid来识别园主，或管理员。展示不同的前端与功能
	- 用户注册与登录功能
		用户可通过手机号进行注册与登录
	- 订单系统
- 角色权限
	- 网站管理员
	- 园主
		可增删管理员，上传文章
	- 管理员
		可上传文章
	- 用户
		可进行订购，投稿
	- 游客
		只能浏览网站
## 整体架构
```mermaid
flowchart TB
    User["用户浏览器"]

    subgraph Frontend["前端层"]
        Nginx["Nginx"]
        Web["Web"]
    end

    subgraph Backend["后端服务层"]
        Gate["GateServer"]

        subgraph Services["业务服务层"]
            UserMgr["UserMgrServer"]
            Article["ArticleMgrServer"]
            Order["OrderServer"]
        end
    end

    subgraph Storage["数据存储层"]
        MySQL[("MySQL")]
        File["图片 / 视频存储"]
    end

    User -->|"HTTPS"| Nginx
    Nginx -->|"静态资源"| User
    User -->|"加载并运行"| Web
    Web -->|"HTTP API"| Nginx
    Nginx -->|"反向代理 /api"| Gate

    Gate <-->|"gRPC"| UserMgr
    Gate <-->|"gRPC"| Article
    Gate <-->|"gRPC"| Order

    UserMgr --> MySQL
    Article --> MySQL
    Order --> MySQL

    Article --> File
```
- 服务端内部采用分布式，通过grpc通信
	- nginx
		负责转发前端文件，将后端请求转发给GateServer
	- GateServer
		负责通过grpc调用其他服务器
	- UserMgrServer
		负责人员增删，与身份修改，记录登录信息(token等信息)
	- OrderMgrServer
		负责订单的信息增添与记录，后续可能与其他系统对接，或者被舍弃
	- ArticleMgrServer
		负责文章投递管理，比如增删查改
- 其他需求
	- 验证服务器密码加密
	- 通信信息加密
	- ip封禁防止Dos攻击
	- 预防其他网络攻击与安全漏洞
	- sql注入防范
## 技术栈
Git，Docker，Go，Mysql，Redis，Grpc，React
## 目录结构
- `frontend/`
	- `web/`
- `backend/`
	- `GateServer/`
	- `UserMgrServer/`
	- `OrderMgrServer/`
	- `ArticleMgrServer/`
- `doc/`
	- `AI/`
		- `AI_WORK_LOG/`
			- `Web/`
			- `GateServer/`
		- `AI_RULES.md`
	- `Server Details.md`
	- `Grpc Api.md`
	- `RunTime Requirements.md`
	- `Config Instruction.md`
	- `Redis Instruction.md`
	- `MySQL Instruction.md`
	- `Git Workflow.md`
- `proto/`
	- `user/`
- `recycle bin/`

