# System Architecture

> Quick Clip 浏览器扩展架构说明。决策理由见 `docs/decisions/`。

---

## 高层架构

```
用户点击工具栏图标
        ↓
   Popup UI (src/popup/)
        ↓
   Storage Layer (src/storage/)
        ↓
   chrome.storage.local
        ↓
   Background SW (src/background/) — 安装事件等
```

---

## 模块说明

| 模块 | 路径 | 职责 |
|------|------|------|
| Popup UI | `src/popup/` | 备忘列表与编辑器界面 |
| Storage | `src/storage/notes.ts` | 备忘 CRUD 与 chrome.storage 封装 |
| Types | `src/types/` | Note、NotesState 等共享类型 |
| Background | `src/background/` | Service Worker，处理安装等生命周期 |
| Manifest | `src/manifest.json` | 扩展权限与入口配置 |

---

## 数据流

### 编辑备忘

```
用户在 textarea 输入
  ↓
400ms 防抖
  ↓
updateNoteContent() 更新内存对象
  ↓
chrome.storage.local.set()
  ↓
刷新侧边栏列表（标题、时间）
```

---

## 外部依赖

| 依赖 | 用途 |
|------|------|
| @crxjs/vite-plugin | MV3 扩展打包 |
| vite | 构建工具 |
| @types/chrome | Chrome Extension API 类型 |

---

## 安全边界

- 仅申请 `storage` 权限，不访问网页内容
- 数据仅存本地，不上传服务器
- 无 `.env` 或密钥文件
