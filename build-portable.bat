@echo off
echo 正在打包绿色版本...

:: 检查是否安装了 pnpm
where pnpm >nul 2>nul
if %errorlevel% neq 0 (
    echo 未检测到 pnpm，使用 npm 打包...
    npm run build:portable
) else (
    echo 使用 pnpm 打包...
    pnpm build:portable
)

:: 如果打包成功，打开输出目录
if %errorlevel% equ 0 (
    echo 打包完成！
    echo 正在打开输出目录...
    start release
) else (
    echo 打包失败，错误代码：%errorlevel%
    pause
) 