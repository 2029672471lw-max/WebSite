# Git 工作流规范

> 适用仓库：WebSite
> 最后更新：2026-11-24

---

## 分支模型
采用 **GitHub Flow + Tag 发布**。只有 `main` 一条长期分支，其余全是短命分支。

```
main                    唯一长期分支，任何时刻都可部署
feature/*               新功能
fix/*                   普通缺陷修复
docs/*                  纯文档变更
config/*                 依赖升级、构建配置
chore/*                 杂项更改，如.gitignore
refactor/*              不改变行为的重
构
```

### 分支生命周期

| 项    | 规定                      |
| ---- | ----------------------- |
| 存活时间 | 建议 ≤ 3 天，超过 5 天必须拆分     |
| 起点   | 永远从最新 `main` 切          |
| 终点   | 通过 PR 合入 `main`，合并后立即删除 |

---

##  分支命名

格式：`<类型>/<服务/doc>-<简短描述>`

- 全小写，单词用 下划线`_` 连接
- 服务名取目录名去掉 `Server` 后缀：`user_mgr` / `gate` / `verify` / `order_mgr` / `article_mgr` / `web`
- 跨服务或纯基建改动可省略服务名
- 关联 issue 时追加编号：`feature/user-mgr-login-12`

### 示例

```bash
feature/user_mgr-phone_login
feature/order_mgr-create_api
feature/gate-grpc_timeout
fix/article_mgr-pagination
fix/verify-sms_retry
refactor/user_mgr-dao_layer
docs/grpc-api_update
chore/docker-compose-redis
```

---

## 提交流程
1. 从远程仓库pull，并测试功能是否正常
2. 依旧提交内容创建新分支，并push到远程仓库(禁止直接push到main分支)
3. 提交PR，申请合并到main分支
4. 将PR申请更新到main分支最新后，尝试合并与解决冲突
---

## 版本发布与 Tag
### 版本号

遵循 **SemVer**：`v<主>.<次>.<修订>`

| 变更                    | 示例                  |
| --------------------- | ------------------- |
| 破坏性变更（proto 不兼容、接口删除） | `v1.2.0` → `v2.0.0` |
| 新增功能（向后兼容）            | `v1.2.0` → `v1.3.0` |
| 修 bug                 | `v1.2.0` → `v1.2.1` |
