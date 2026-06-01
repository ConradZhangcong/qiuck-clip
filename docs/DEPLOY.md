# 发布与分发

Quick Clip 的分发方式说明。当前项目采用 **方式一：Zip 小范围分享** 作为默认发布流程。

| 方式 | 适用场景 | 文档 |
|------|----------|------|
| **方式一** Zip 小范围分享 | 朋友、同事、内测 | 本文 |
| 方式二 应用商店上架 | 公开给任意用户 | 待补充 |
| 方式三 企业策略推送 | 组织内统一部署 | 待补充 |

AI 助手执行方式一时，读取 Skill：`.cursor/skills/extension-zip-distribute/SKILL.md`

---

## 方式一：Zip 小范围分享

适合人数少、对方愿意开启「开发者模式」的场景。

### 发布者流程

```bash
# 1. 确保 package.json 与 src/manifest.json 版本号一致
# 2. 构建并打包
npm run package
```

产物：`releases/quick-clip-v{version}.zip`

**zip 结构要求**：解压后根目录直接是 `manifest.json`，不能多包一层 `dist/`。

验证：

```bash
unzip -l releases/quick-clip-v*.zip | head -15
```

### 发给用户的安装说明

将 zip 文件发给对方，附上对应浏览器的步骤。

#### Chrome / Edge

1. 解压 zip 到本地文件夹（例如 `~/Downloads/quick-clip`）
2. 打开扩展管理页：
   - Chrome：`chrome://extensions`
   - Edge：`edge://extensions`
3. 开启右上角 **开发者模式**
4. 点击 **加载已解压的扩展程序**（Chrome）或 **加载扩展**（Edge）
5. 选择解压后的文件夹（内含 `manifest.json` 的那一层）

#### Firefox

1. 解压 zip
2. 地址栏输入 `about:debugging#/runtime/this-firefox`
3. 点击 **临时载入附加组件**
4. 选择解压目录中的 `manifest.json`

### 更新版本

1. 修改 `package.json` 和 `src/manifest.json` 中的 `version`
2. 重新运行 `npm run package`
3. 发送新 zip 给用户

用户侧更新：

- **Chrome / Edge**：在 `chrome://extensions` 找到 Quick Clip，点击 **重新加载**；或删除旧版后重新「加载已解压的扩展程序」
- **Firefox**：重启浏览器后需重新「临时载入」

### 局限

| 限制 | 说明 |
|------|------|
| 开发者模式 | Chrome 用户必须手动开启，无法像商店扩展一样一键安装 |
| 更新不便 | 每次发版用户需重新加载或重装 |
| Firefox 临时载入 | 浏览器重启后扩展失效，需再次载入 |
| 不适合大规模 | 公开推广应使用 Chrome Web Store 等方式 |

### 发布前检查

- [ ] `npm run build` 无报错
- [ ] 版本号已在 `package.json` 与 `src/manifest.json` 同步
- [ ] 本地 `dist/` 加载扩展功能正常
- [ ] zip 根目录含 `manifest.json`
- [ ] 已准备给用户的安装说明（见上文）

---

## 决策记录

选择方式一作为当前默认分发策略的原因见 [docs/decisions/2026-06-01-distribution-method.md](decisions/2026-06-01-distribution-method.md)。
