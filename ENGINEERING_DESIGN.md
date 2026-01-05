# 工程设计文档（format-bug-msg）

## 1. 背景与目标
本项目是一个桌面端工具，目标是将 Bug 相关信息进行统一格式化输出，并提供图片比例换算能力。主要场景是提升研发/测试同学在记录和分享 Bug 信息时的效率与一致性。

核心目标：
- 统一 Bug 信息结构化输出格式，减少人工整理成本。
- 提供快捷复制、历史记录与回溯能力，方便复用与追踪。
- 提供图片尺寸等比换算工具，满足截图或素材尺寸调整需求。

## 2. 技术选型
- 前端：React + TypeScript + Vite
- 桌面容器：Electron
- 样式：TailwindCSS
- 本地存储：localStorage（渲染进程），Electron Store（主进程示例）

选择理由：
- React 生态完善，适合快速构建表单类交互。
- Electron 跨平台成熟，利于桌面分发与系统能力调用。
- Vite 构建快，适合迭代与调试。

## 3. 总体架构
架构分为两层：
- 渲染进程（UI + 业务逻辑）：React 组件树 + 本地状态管理。
- 主进程（应用壳）：窗口创建、打包配置、IPC 示例。

```
Electron Main (electron/main.js)
  └─ BrowserWindow
      └─ React App (src/)
          ├─ BugForm
          ├─ OutputResult
          ├─ HistoryList
          └─ AspectRatioCalculator
```

## 4. 功能模块设计

### 4.1 Bug 信息生成器
入口组件：`src/ErrorGenerator.tsx`

子模块：
- `BugForm`：采集字段（备注、API、方法、headers、入参、异常信息）。支持粘贴图片，自动转为 Base64 Markdown。
- `OutputResult`：格式化拼接输出，支持复制到剪贴板、解析 Markdown 图片并渲染预览。
- `HistoryList`：展示历史记录，支持恢复/删除/清空。

字段输出规则：
- 按固定顺序拼接，使用分隔线 `================` 分段。
- 空字段不输出，最终文本保持紧凑可读。

### 4.2 历史记录
上下文模块：`src/contexts/HistoryContext.tsx`

设计要点：
- 使用 React Context 管理历史数据。
- 持久化到 `localStorage`，保留最近 50 条。
- 支持恢复某条历史到表单。

### 4.3 图片比例换算器
组件：`src/components/AspectRatioCalculator.tsx`

设计要点：
- 输入原始宽高与目标宽或高。
- 自动按比例计算另一个尺寸。
- 支持一键清空/关闭。

## 5. 数据流与状态管理
采用本地状态 + Context 模式：
- 表单数据由 `ErrorGenerator` 维护并传给子组件。
- 历史记录由 `HistoryProvider` 提供，`OutputResult` 负责写入，`HistoryList` 负责展示与回溯。

数据流示意：
```
BugForm -> formData -> OutputResult -> copy -> addHistory -> HistoryList
HistoryList -> restore -> formData
```

## 6. 持久化策略
当前版本：
- 历史记录保存在渲染进程 `localStorage` 中。

可选扩展：
- 使用 `electron-store` 在主进程保存，以便更稳定的持久化与扩展。
- 通过 IPC 读写存储（安全性更高）。

## 7. IPC 设计（可选）
`electron/main.js` 提供了 IPC 示例：
- `save-bug`：保存数据到主进程 store
- `get-bugs`：读取数据

当前 UI 未使用该能力，若后续需要，可在渲染进程封装 IPC 请求，替换 localStorage。

## 8. 构建与发布
主要脚本（`package.json`）：
- `electron:dev`：开发模式（Vite + Electron）
- `electron:build`：正式构建（Vite + electron-builder）
- `build:portable`：Windows 便携版

产物输出：
- 默认输出到 `release/` 目录。

## 9. 安全与稳定性考虑
- 目前启用了 `nodeIntegration` 且关闭 `contextIsolation`，便于快速开发，但存在安全风险。
- 如果未来加载远程内容或启用更多系统能力，建议：
  - 启用 `contextIsolation: true`
  - 关闭 `nodeIntegration`
  - 通过 `preload` 暴露有限的 API

## 10. 风险与改进建议
风险：
- localStorage 与主进程存储不一致，容易产生“实际没入库”的误解。
- 历史记录字段结构写死，扩展性一般。
- 文案存在异常字符，影响可用性与专业度。

改进方向：
- 统一存储层（localStorage 或 Electron Store 选其一）。
- 引入模板系统，支持自定义输出格式。
- 增加批量导入/导出与历史检索能力。
- 增加截图预览与压缩优化。

## 11. 版本规划建议（可选）
- v0.2：存储统一 + 文案修正 + UI 细节优化
- v0.3：模板管理 + 导入导出 + 高级格式化
- v0.4：截图管理与历史检索能力
