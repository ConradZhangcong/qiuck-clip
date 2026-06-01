# ADR 2026-06-01 — 分发方式：Zip 小范围分享（方式一）

**状态**: Accepted

## 背景

Quick Clip 需要一种发布方式，让少量用户（朋友、同事、内测）能够安装使用，无需立即上架应用商店。

## 决策

采用 **方式一：Zip 小范围分享** 作为当前默认发布流程：

1. `npm run package` 构建 `dist/` 并打包为 `releases/quick-clip-v{version}.zip`
2. 将 zip 发给用户，配合「加载已解压的扩展程序」安装
3. 流程文档化于 `docs/DEPLOY.md`
4. AI 工作流 Skill 位于 `.cursor/skills/extension-zip-distribute/SKILL.md`

## 备选方案

- **Chrome Web Store 上架**：适合公开分发，需 $5 开发者账号与审核，作为后续方式二
- **仅分享 dist 文件夹**：无版本化 zip，不便传递与校验，不采用
- **企业策略推送**：仅适用于组织内部，个人项目不适用

## 后果

- `releases/` 目录存放 zip 产物（已加入 `.gitignore`）
- 发版需同步 bump `package.json` 与 `src/manifest.json` 版本号
- 大规模公开分发需另立 ADR 并补充商店上架流程
