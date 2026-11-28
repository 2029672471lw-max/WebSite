
@echo off
chcp 65001 > nul

:: =================================
:: 自定义配置
:: =================================

:: Proto 文件所在目录
set "PROTO_DIR=..\..\..\..\proto\verify"

:: 生成代码的输出目录
set "OUTPUT_DIR=..\..\internal\pb\verify"

:: Go Module 名称（必须与 go.mod 一致）
set "GO_MODULE=GateServer"

:: Proto 文件名
set "PROTO_FILE=verify.proto"

:: =================================
:: 检查工具
:: =================================

where protoc > nul 2>&1
if errorlevel 1 (
    echo [ERROR] protoc not found!
    pause
    exit /b 1
)

where protoc-gen-go > nul 2>&1
if errorlevel 1 (
    echo [ERROR] protoc-gen-go not found!
    pause
    exit /b 1
)

where protoc-gen-go-grpc > nul 2>&1
if errorlevel 1 (
    echo [ERROR] protoc-gen-go-grpc not found!
    pause
    exit /b 1
)

:: =================================
:: 执行生成
:: =================================

cd /d "%~dp0"

if not exist "%OUTPUT_DIR%" mkdir "%OUTPUT_DIR%"

protoc --proto_path="%PROTO_DIR%" ^
    --go_out="%OUTPUT_DIR%" ^
    --go_opt=paths=source_relative ^
    --go-grpc_out="%OUTPUT_DIR%" ^
    --go-grpc_opt=paths=source_relative ^
    "%PROTO_FILE%"

if errorlevel 1 (
    echo [ERROR] Code generation failed!
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Code generation completed!
echo Output: %OUTPUT_DIR%
pause
