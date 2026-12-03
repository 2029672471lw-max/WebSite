# 代码规范
- 一切代码的编写与更改需要在指定AI工作目录里编写
- 每次编写代码都要先从github里拉取与合并再进行代码编写
- 上传时要遵循 `doc/Git Workflow.md`，最总要的一点是不能直接push到main分支，要创建新的分支后提交PR。PR由人审理
- 文件与文件夹的命名需要仿照其他目录的文件与结构，同时更新
 `Server Details.md`
- 错误码要遵循 `doc/ErrorCode.md` 。如若需要新的错误码，则要更新 `doc/ErrorCode.md` 
## 前端代码
- 前端使用 React + vite + TypeScript
## 后端代码
- 代码采用Go语言，如果需要新增填依赖要在 `doc/RunTime Requirements.md` 更新
## 文档编写
- 文档风格与结构要仿照文档的整体风格
- 要以最精简的话语总结最全面的信息

# 日志记录
- 每次编写都要写日志记录到 `doc/AI/AI_WORK_LOG/里的对应文件夹里`
- 如果涉及多个模块，可以编写多个目录
- 日志文件的命名格式为 `年 月 日 简要内容`
## 日志内容
### 基本信息
```
## Commit #001 - 实现用户登录接口

- 日期：2026-12-03
- 开发模块：GateServer
- 开发类型：功能开发
- 涉及语言：Go
- 涉及技术：HTTP、gRPC、JWT
- Git Commit：xxxxxxxx
- 状态：待审核
```

### 工作内容
```
### 2. 工作内容

1. 在 GateServer 中新增 LoginHandler。
2. 接收前端提交的手机号和密码。
3. 通过 gRPC 调用 UserMgrServer。
4. 接收 UserMgrServer 返回的 JWT。
5. 将 JWT 写入 HttpOnly Cookie。
6. 增加登录失败的错误处理。
```

### 修改记录
```
### 3. 文件修改

| 文件 | 修改内容 |
|---|---|
| internal/handler/user_handler.go | 新增 LoginHandler |
| internal/router/router.go | 注册登录路由 |
| internal/grpc/user_client.go | 增加 Login RPC 调用 |
```