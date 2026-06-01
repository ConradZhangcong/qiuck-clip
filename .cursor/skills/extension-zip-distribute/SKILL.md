---
name: extension-zip-distribute
description: >-
  Package Quick Clip browser extension as a zip for small-scale distribution
  (friends, colleagues, beta testers). Use when the user asks to publish,
  release, share, distribute, or send the extension to others via zip, or
  mentions 方式一、小范围分享、打包发布、给别人安装.
---

# Extension Zip Distribution (方式一)

小范围分发 Quick Clip：构建 → 打 zip → 生成安装说明。

完整文档见 [docs/DEPLOY.md](../../../docs/DEPLOY.md)。

## 适用场景

- 朋友、同事、内测用户（人数少）
- 对方可开启浏览器「开发者模式」
- **不**适合大规模公开分发（应上架 Chrome Web Store，见 DEPLOY.md）

## 工作流

```
Task Progress:
- [ ] Step 1: 同步版本号
- [ ] Step 2: 构建并打包
- [ ] Step 3: 验证 zip 结构
- [ ] Step 4: 输出安装说明给用户
```

### Step 1: 同步版本号

发新版前，以下两处 `version` 必须一致：

- `package.json`
- `src/manifest.json`

### Step 2: 构建并打包

```bash
npm run package
```

产物路径：`releases/quick-clip-v{version}.zip`

若脚本不可用，手动执行：

```bash
npm run build
mkdir -p releases
cd dist && zip -r ../releases/quick-clip-v$(node -p "require('../package.json').version").zip . && cd ..
```

### Step 3: 验证 zip 结构

解压 zip 后，**根目录**必须直接包含 `manifest.json`（不能多一层 `dist/` 文件夹）。

```bash
unzip -l releases/quick-clip-v*.zip | head -20
# 应看到: manifest.json, icons/, assets/, ...
```

### Step 4: 输出安装说明

将 zip 发给用户，并附上以下说明（按浏览器选择）：

**Chrome / Edge**

1. 解压 zip 到任意文件夹
2. 打开 `chrome://extensions`（Edge：`edge://extensions`）
3. 开启右上角「开发者模式」
4. 点击「加载已解压的扩展程序」，选择解压后的文件夹

**Firefox**

1. 解压 zip
2. 打开 `about:debugging#/runtime/this-firefox`
3. 「临时载入附加组件」→ 选择解压目录中的 `manifest.json`

## 发新版

1. bump `package.json` 与 `src/manifest.json` 的 version
2. `npm run package`
3. 发送新 zip；用户需在扩展管理页点击「重新加载」，或删除旧版后重新加载

## 局限（告知用户）

- Chrome 普通用户无法像装 App 一样直接装 zip，必须开开发者模式
- Firefox 临时载入在浏览器重启后失效，需重新载入
- 每次更新需手动重新加载扩展

## 完成后

- 更新 `MEMORY.md`（记录版本号与分发对象）
- 若分发流程有变更，同步更新 `docs/DEPLOY.md`
