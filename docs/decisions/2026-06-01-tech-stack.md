# ADR 2026-06-01 — 技术栈选型

**状态**: Accepted

## 背景

初始化 Quick Clip 浏览器备忘录扩展，需确定构建工具与运行时架构。

## 决策

采用 **TypeScript + Vite + @crxjs/vite-plugin + Manifest V3**：

- TypeScript 提供类型安全
- Vite 提供快速开发与 HMR
- @crxjs/vite-plugin 简化 MV3 扩展打包
- chrome.storage.local 存储备忘数据（无需后端）

## 备选方案

- **Plasmo**: 开箱即用但抽象层较重，对简单 popup 扩展过度
- **Webpack + web-ext**: 成熟但配置复杂、开发体验较慢
- **纯 vanilla JS**: 无类型检查，不利于长期维护

## 后果

- 构建产物在 `dist/` 目录，需手动加载到浏览器
- 图标与静态资源放在 `public/`
- 后续若需 React/Vue，可在 popup 层逐步引入
