@echo off
echo 正在启动开发环境...

:: 检查是否安装了 pnpm
where pnpm >nul 2>nul
if %errorlevel% neq 0 (
    echo 未检测到 pnpm，尝试使用 npm...
    npm run electron:dev
) else (
    pnpm electron:dev
)

:: 如果程序异常退出，暂停显示错误信息
if %errorlevel% neq 0 (
    echo 程序异常退出，错误代码：%errorlevel%
    pause
) 