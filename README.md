# Quick Clip

轻量浏览器备忘录插件 — 点击工具栏图标即可快速记录，内容自动保存到本地。

## 功能

- 多备忘管理（新建、切换、删除）
- 自动保存（输入后 400ms 防抖）
- 置顶备忘
- 标题自动从首行内容提取
- 支持浅色 / 深色系统主题

## 技术栈

- **Manifest V3** — 现代浏览器扩展标准
- **TypeScript** — 类型安全
- **Vite + @crxjs/vite-plugin** — 开发与构建

## 快速开始

```bash
# 安装依赖
npm install

# 开发模式（监听文件变化并自动构建）
npm run dev

# 生产构建
npm run build
```

## 发布给别人（小范围分享）

```bash
npm run package
```

生成 `releases/quick-clip-v{version}.zip`，将 zip 与安装说明发给用户。完整流程见 [docs/DEPLOY.md](docs/DEPLOY.md)。

## 加载到浏览器（本地开发）

### Chrome / Edge

1. 运行 `npm run build` 或 `npm run dev`
2. 打开 `chrome://extensions`
3. 开启「开发者模式」
4. 点击「加载已解压的扩展程序」，选择项目下的 `dist` 目录

### Firefox

1. 运行 `npm run build`
2. 打开 `about:debugging#/runtime/this-firefox`
3. 点击「临时载入附加组件」，选择 `dist/manifest.json`

## 项目结构

```
src/
├── manifest.json          # 扩展清单
├── background/            # Service Worker
├── popup/                 # 弹出面板 UI
├── storage/               # chrome.storage 封装
└── types/                 # 共享类型
public/icons/              # 扩展图标
```

## 开发说明

- 数据存储在 `chrome.storage.local`，键名为 `quick-clip-notes`
- 修改 `src/manifest.json` 后需重新构建
- AI 协作文档见 `AGENTS.md`、`ROADMAP.md`、`MEMORY.md`

## 许可证

MIT
