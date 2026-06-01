# Quick Clip — AI Development Rules

> 适用于所有 AI 编程助手。开始开发前请先阅读本文件。

---

## 1. 必读顺序

```
1. ROADMAP.md       ← 当前阶段与目标
2. MEMORY.md        ← 进度与已知问题
3. docs/decisions/  ← 关键决策记录
```

---

## 2. 项目概述

Quick Clip 是一款轻量浏览器备忘录扩展，通过 popup 面板快速记录备忘，数据保存在本地。

**技术栈**: TypeScript + Vite + @crxjs/vite-plugin + Manifest V3 + chrome.storage.local

**目标用户**: 需要随时快速记事的浏览器用户

---

## 3. 关键规则

1. 遵循 Manifest V3 规范，不使用已废弃 API
2. 最小化依赖 — 确认无内置替代方案后再引入新包
3. 保持 popup 轻量，避免引入重型 UI 框架
4. 完成工作后同步更新 `MEMORY.md`

---

## 4. 代码规范

**TypeScript**:
- 不使用 `any`，用 `unknown` + 类型守卫
- 导出函数需有 JSDoc
- async 函数需处理错误

**扩展开发**:
- 权限遵循最小化原则，仅申请 `storage`
- UI 需支持系统浅色/深色主题
- 存储逻辑集中在 `src/storage/`

---

## 5. 常见任务

### 新增功能
1. 在 `ROADMAP.md` 确认当前 Phase
2. 实现功能并更新 `MEMORY.md`
3. 运行 `npm run build` 验证构建

### 修复 Bug
1. 复现并定位根因
2. 修复后手动在浏览器中验证

---

## 6. 文档索引

| 问题 | 查看 |
|------|------|
| 当前进度 | `MEMORY.md` |
| 阶段目标 | `ROADMAP.md` |
| 架构说明 | `docs/ARCHITECTURE.md` |
| 发布分发 | `docs/DEPLOY.md` |
| Zip 打包 Skill | `.cursor/skills/extension-zip-distribute/SKILL.md` |
| 技术决策 | `docs/decisions/` |
