<!--
 * @Author: dagu 243065157@qq.com
 * @Date: 2025-01-26 14:55:09
 * @LastEditors: dagu 243065157@qq.com
 * @LastEditTime: 2025-03-21 17:25:30
 * @FilePath: \format-bug-msg\README.md
 * @Description: Bug信息格式化工具
-->

# Bug 信息格式化工具

这是一个基于 Electron + React + TypeScript 开发的桌面应用程序，用于格式化和管理 Bug 信息，并提供图片尺寸换算功能。

## 功能需求

### 1. Bug 信息格式化

- 支持输入 Bug 标题、描述、复现步骤等信息
- 自动格式化输出，保持统一的格式规范
- 支持复制格式化后的内容到剪贴板

### 2. 图片尺寸换算器

- 支持输入原始图片尺寸（宽度 × 高度）
- 支持输入目标尺寸（宽度或高度）
- 自动计算等比例缩放后的另一个尺寸
- 保持图片原始比例
- 支持重置输入数据

## 格式规范

### Bug 信息格式

```
【Bug 标题】
xxx

【问题描述】
xxx

【复现步骤】
1. xxx
2. xxx
3. xxx

【期望结果】
xxx

【实际结果】
xxx

【环境信息】
- 系统版本：xxx
- 浏览器版本：xxx
- 其他相关信息：xxx
```

### 图片尺寸换算规则

- 输入框仅支持数字
- 计算结果保留两位小数
- 保持原始宽高比例
- 支持宽度优先或高度优先计算

## 项目结构

```
format-bug-msg/
├── src/                # React 前端源码
│   ├── assets/        # 静态资源
│   ├── App.tsx        # 主应用组件
│   ├── ErrorGenerator.tsx # 错误生成器组件
│   ├── main.tsx       # 应用入口
│   └── *.css         # 样式文件
├── electron/          # Electron 主进程代码
├── public/            # 静态资源
├── dist/             # 构建输出目录
├── dist-electron/    # Electron 构建输出目录
├── dev.bat           # Windows 开发环境启动脚本
├── dev.sh            # macOS/Linux 开发环境启动脚本
├── build-portable.bat # Windows 绿色版打包脚本
└── build-portable.sh  # macOS/Linux 绿色版打包脚本
```

## 技术栈

- **前端框架**：React 18.3.1
- **开发语言**：TypeScript 5.6.2
- **构建工具**：Vite 6.0.3
- **桌面框架**：Electron 28.1.0
- **UI 框架**：TailwindCSS 3.4.17
- **包管理器**：pnpm/npm/yarn
- **数据存储**：electron-store 8.1.0

## 主要功能

- Bug 信息的格式化处理
- 支持多种格式的导入导出
- 本地数据持久化存储
- 自定义模板管理
- 批量处理功能

## 开发指南

### 环境要求

- Node.js >= 16
- pnpm >= 8.0 或 npm >= 8.0 或 yarn >= 1.22

### 快速开始

1. 克隆项目

> 备注：项目使用 MIT 许可证，欢迎贡献代码和提出建议

```bash
git clone [项目地址]
cd format-bug-msg
```

2. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

3. 启动开发环境

```bash
# Windows：
# 方式一：使用脚本
双击运行 dev.bat

# macOS/Linux：
# 方式一：使用脚本
chmod +x dev.sh  # 首次运行前需要授予执行权限
./dev.sh

# 方式二：使用命令行（适用于所有平台）
pnpm electron:dev
# 或
yarn electron:dev
# 或
npm run electron:dev
```

### 构建应用

#### 安装版本

```bash
npm run electron:build
# 或
yarn electron:build
# 或
pnpm electron:build
```

#### 绿色便携版本

```bash
# Windows：
# 方式一：使用脚本
双击运行 build-portable.bat

# macOS/Linux：
# 方式一：使用脚本
chmod +x build-portable.sh  # 首次运行前需要授予执行权限
./build-portable.sh

# 方式二：使用命令行（适用于所有平台）
pnpm build:portable
# 或
npm run build:portable
```

构建后的应用程序将在 `release` 目录下生成：

- 安装版：`Bug信息格式化工具-Setup.exe`
- 绿色版：`Bug信息格式化工具-便携版.exe`

## 部署说明

1. 确保已安装所有必要的依赖
2. 运行构建命令生成可执行文件
3. 在 `release` 目录下找到构建好的应用程序
4. 根据不同操作系统选择对应的安装包：
   - Windows:
     - 安装版：`.exe` 或 `.msi`
     - 绿色版：单文件便携版 `.exe`
   - macOS: `.dmg`
   - Linux: `.AppImage` 或 `.deb`

## 开发规范

- 遵循 TypeScript 严格模式
- 使用 ESLint 进行代码检查
- 使用 Prettier 进行代码格式化
- 遵循 React Hooks 规范
- 组件采用函数式编程
- 使用 TailwindCSS 进行样式管理

## 贡献指南

1. Fork 本仓库
2. 创建你的特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交你的改动 (`git commit -m 'feat: Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启一个 Pull Request

## 许可证

[MIT](LICENSE)
