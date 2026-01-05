#!/bin/bash

echo "正在启动开发环境..."

# 检查是否安装了 pnpm
if command -v pnpm >/dev/null 2>&1; then
    echo "使用 pnpm 启动项目..."
    pnpm electron:dev
else
    echo "未检测到 pnpm，使用 npm 启动项目..."
    npm run electron:dev
fi

# 如果程序异常退出，等待用户按键
if [ $? -ne 0 ]; then
    echo "程序异常退出，错误代码：$?"
    read -n 1 -s -r -p "按任意键继续..."
fi 