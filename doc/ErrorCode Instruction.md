# 错误码分配规则
`SSNNNN`错误码一共6位
- 前两位为服务器编号
- 后四位为具体错误编号
## 服务器编号
- `00` 公共错误
- `01` GateServer
- `02` UserServer
- `03` OrderServer
- `04` ArticleServer
# 错误编号
## 00
- `0000 SUCCESS` 
	- 成功
## 01
## 02
- `0001` mysql调用错误
- `0002` token生成错误
- `1001` 手机号不存在
- `1002` 密码错误
