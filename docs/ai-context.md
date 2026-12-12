# 星创学社项目 AI 上下文

本文件给后续 AI 快速进入项目，先读这里，再读具体规范。

## 1. 项目是什么

星创学社是学生创作社团的社区平台，包含：

- 官网：社团介绍、作品、学社信息、加入我们、学社动态
- 动态站 / 网页平台：首页、动态、论坛圈子、消息、我的、音乐、生日会、投稿
- 创作者中心：投稿、作品状态、数据
- 下载页：网页版入口、Windows/Android 客户端与工作台
- 政策页：未成年人保护、校园规范、社区公约、隐私政策
- 静态数据：成员、作品

设计方向：Bilibili 式内容流 + 浅蓝白品牌视觉 + 通栏首页背景。

## 2. 目录

```text
/
├─ index.html              # 官网
├─ post.html               # 根目录动态详情（兼容旧链接）
├─ news/
│  ├─ index.html           # 动态站（完整网页平台 SPA）
│  ├─ login.html           # 独立登录页（备用）
│  └─ post.html            # 动态详情
├─ app/
│  ├─ index.html           # 旧入口，重定向到 /news/
│  └─ login.html
├─ creator/index.html      # 创作者中心
├─ download/index.html     # 下载页
├─ policies/               # 政策文件
├─ data/
│  ├─ members.json
│  └─ maps.json
├─ stsg/                   # 图片、安装包、封面
└─ docs/                   # 本目录
```

服务器后端不在这个静态仓库里；接口通过 `docs/api-reference.md` 描述。

## 3. 技术约束

- 静态站点部署在 GitHub Pages
- 后端是 Node.js + Express + SQLite
- 前端不引入构建工具，页面为单文件 HTML/CSS/JS
- 动态站是 hash 路由 SPA：
  - `#/home`
  - `#/feed`
  - `#/forum`
  - `#/messages`
  - `#/me`
  - `#/post/:id`
  - `#/user/:handle`
  - `#/search/:q`
  - `#/compose`
- 登录态保存在 `localStorage.xc_token`
- 创作者中心也读取 `xc_token`，实现与动态站互通
- 前端服务器地址只允许来自根目录 `config.js` 的 `window.XC_CONFIG.API_BASE`
- 页面里不要新增第二套 API 常量；换服务器只改 `config.js` 和后端 `.env` 的 `PUBLIC_ORIGIN`

## 4. 重要约束

1. 不在页面显示服务器地址，不允许用户修改服务器。
2. 不在页面写“不是网页套壳”“不是 Electron”等证明性文案。
3. Logo 只设置高度，保持比例，导航不要重复写社团名称。
4. 官网导航固定 5 项。
5. 动态站详情页导航使用动态站导航，不使用官网五栏。
6. 登录使用弹窗，不跳转；扫码/验证码登录成功后刷新。
7. 所有图片使用缩略图接口。
8. 视频要支持播放器，不要只显示“请在客户端播放”。
9. 上传前先本地截图检查，不要生成完直接推。
10. 不连续频繁提交，攒成一批再推。

## 5. 常用任务模板

### 新增一个页面

1. 读 `design-spec.md`
2. 复用现有顶部导航和卡片样式
3. 加响应式
4. 用本地 HTTP 服务打开截图
5. 检查控制台无报错
6. 再提交

### 新增一个接口

1. 读 `api-reference.md`
2. 服务器加路由和鉴权
3. 前端加 `api()` 调用
4. 处理 loading / 空状态 / 错误
5. 更新 API 文档

### 修改首页

- 首屏背景通栏、导航透明
- 下面才是 B 站式内容区
- 不要动官网五栏顺序
- 不要在导航加“网页版平台”

## 6. 禁止

- 泄露密钥、服务器地址、邮箱密码
- 把未完成功能写成已完成
- 用粉色/红色大面积蒙层
- 删除未授权的官网版块
- 直接覆盖用户软件或窗口
- 频繁推送小提交

## 7. 部署

- 静态：GitHub Pages，仓库 `stellarsage2026/st`
- 后端：Windows Server 2022，端口 3001
- 隧道：固定公网入口由部署配置注入，不写进文档
- 数据库：SQLite，数据目录 `DATA_DIR`
- 媒体：`data/uploads/media`

## 8. 给 AI 的开场提示

```text
你在维护星创学社静态站点和 Node 后端。
先读 docs/ai-context.md、docs/design-spec.md、docs/api-reference.md。
修改前先确认页面现状，修改后本地截图检查。
不要显示服务器地址，不要写“不是网页套壳”，不要频繁提交。
```
