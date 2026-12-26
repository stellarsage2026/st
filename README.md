# 星创社 STSG

星创社（STELLAR SAGE）是一个面向校园的创作者社区：作品、论坛、圈子、群聊、音乐站、留言墙、生日会与喵bot专区。

## 下载

| 端 | 文件 |
|---|---|
| Windows 用户端 | [`stsg/xingchuang-setup.exe`](stsg/xingchuang-setup.exe) |
| Windows 工作台 | [`stsg/xingchuang-work-setup.exe`](stsg/xingchuang-work-setup.exe) |
| Android 用户端 | [`stsg/xingchuang.apk`](stsg/xingchuang.apk) |
| Android 工作台 | [`stsg/xingchuang-work.apk`](stsg/xingchuang-work.apk) |
| 操作指导 | [`stsg/guide.html`](stsg/guide.html) |

在线安装器会从 Releases 下载运行库分卷（`payload-user.7z.001…005`、`payload-admin.7z.001…005`），请把分卷上传到同一个 Release。

## 目录

```
index.html          官网（GitHub Pages）
stsg/               安装包、APK、协议、操作指导
```

## 官网

https://stsge.cn/

## 状态页与例行维护

| 文件 | 用途 |
|---|---|
| [`404.html`](404.html) | 页面不存在（HTTP 404） |
| [`405.html`](405.html) | 请求方式不被允许（HTTP 405，仅接受 GET / HEAD；`Allow: GET, HEAD, OPTIONS`） |
| [`maintenance.html`](maintenance.html) | 例行维护页（HTTP 503，`Retry-After` 指向维护结束） |

- 例行维护：**每周三 12:00–15:00（Asia/Shanghai）**，由根代理 `stsge-site-proxy.mjs` 判定，维护期间全站页面返回 503 维护页；API 保持可用，供维护页登录验证。
- 管理员放行：在维护页点「管理员入口」，用管理员账号密码登录 → 带上登录令牌请求 `POST /__maint/unlock` → 代理向 `/api/auth/me` 确认 `role === 'admin'` 后写入 `xc_maint_bypass` HttpOnly Cookie（有效期 12 小时）。凭该 Cookie 本浏览器全站放行；`POST /__maint/lock` 可结束放行。
- 运维开关（位于代理同目录，通常为 `E:\星创社_Server`）：`maint-force` 文件强制维护（便于演练/验证），`maint-off` 文件跳过维护；`.maint-secret` 为放行 Cookie 的 HMAC 密钥（首次启动自动生成，勿公开）。
- 子站「返回官网」悬浮按钮由代理在输出 HTML 时统一注入，不修改子站源文件；首页、隐私/条款、下载说明、404/405/维护页不注入；iframe 内不显示；页面已有 `id="xcBackHome"` / `data-xc-back-home` 时不重复注入。
- 首页/「下载」页不再提供星创社应用（客户端、工作台、班级壁纸）入口，应用作品只在「学社作品」中展示；`download/` 保留为网页版入口与停止服务说明。页尾邮箱入口统一为「投稿箱」`/inbox/`。

## 说明

- 安装包与分卷单文件均小于 24MB。
- 官网不在本机服务器托管，直接由 GitHub Pages 提供。
- 班级壁纸体积超过 GitHub 普通文件限制，放在 Releases。
