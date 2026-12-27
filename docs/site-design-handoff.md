# 星创学社官网 / 动态站 设计交付数据

> 用途：交给其他 AI 继续设计/开发其他页面时作为唯一上下文。
> 更新时间：2026-12-27。前端在 GitHub Pages（仓库 `stellarsage2026/st`），后端 API 在服务器 `https://api.stsge.cn`。

## 1. 总体约束（必须遵守）

1. **前端 GitHub，后端服务器**：静态页面全部在 GitHub 仓库；API 保持在 `https://api.stsge.cn`。不要关闭、不要重启服务器/后端。
2. **Logo**：`stsg/logo-xingchuangxueshe-2.webp` 本身已经带「星创学社」文字，导航栏里**只放 Logo 图片，后面不要再写社团名称**。
3. **应用/下载页已删除**：`app/`、`download/` 已下线，404 正常；不要再加入口、不要上传安装包。
4. **错误页数字**：`404 / 405 / 维护页` 的大数字用**空心描边**（透明填充、`-webkit-text-stroke: 2.5px #3778e5` 官网主蓝），禁止渐变、高光、文字阴影、发光、金属质感。
5. **风格**：浅蓝白 + 液态玻璃（Liquid Glass）+ 苹果连续曲率；简洁、校园感、不要企业化、不要过度装饰。
6. **卡片/面板**：`corner-shape: superellipse(...)` 连续圆角；`backdrop-filter: blur(22px) saturate(175%)`，白色高光边、内阴影、柔和外阴影。
7. **动效**：苹果曲线 `cubic-bezier(.22,1,.36,1)`，弹簧 `cubic-bezier(.34,1.56,.64,1)`；页面/卡片入场、悬停轻抬、按压回弹、弹窗 Spring；尊重 `prefers-reduced-motion`。
8. **背景**：官网与动态站统一常驻新背景 `stsg/home-sky-20261227b.jpg`（云海天台插画，1920×1079 WebP）。动态站固定铺满 + 浅色遮罩；官网首屏使用该图。
9. **每一条动态**：点击卡片/「查看详情」统一进入动态详情页（SPA 路由 `#/post/<id>`，标题为作品标题，新标签页打开）。旧 `/post.html?uid=` 自动跳转到该页。
10. **纯文字动态不生成封面**（首页、动态流、个人主页、搜索、详情页推荐侧栏均不生成渐变/文字占位封面；仅图片/视频有封面）。
11. **不显示浏览量/播放量/主页访客**；只显示点赞、收藏、评论、推荐等互动数据。
11. **不抢带宽**：不使用 Service Worker 预热/预取；`preconnect`、`dns-prefetch`、图片 `preload` 已移除。SW 只缓存访问者实际打开的页面与公开数据。
12. **登录态**：`localStorage.xc_token`，30 天有效；接口网络失败/502 不清 token，仅明确 401 才退出。登录环境选择「个人常驻设备」；「公共设备」为一次性会话（最多 4 小时）。
13. **管理账号**：`2409970184@qq.com`（昵称 星创学社STSG，管理员，密码 `stsg@2026`）。原 `admin@stsge.cn`（星创学社）已删除，不要恢复。
14. **不要用旧文件整份覆盖 `maps.json`**；数据以服务器/后台为准，修改前备份。

## 2. 设计 Tokens

| 项目 | 值 |
|---|---|
| 主蓝 | `#3778e5` / `#2f7cf6` |
| 浅蓝高光 | `#5b9eff` / `#7fb7ec`（错误数字） |
| 深蓝 | `#1b5a93` / `#1d5da9` |
| 深色底 | `#0f1420` |
| 页面底 | `#eaf1f8` + 背景图 |
| 正文 | `#12233a` / `#1b2e43` |
| 次要文字 | `#65788a` / `#8999aa` |
| 玻璃 | `rgba(255,255,255,.64~.78)`，边框 `rgba(255,255,255,.72)` |
| 玻璃阴影 | `0 12px 40px rgba(18,48,84,.12), inset 0 1px 0 rgba(255,255,255,.85)` |
| 圆角 | 卡片 18–22px；胶囊 999px；按钮 12–13px |
| 中文正文 | `"Noto Sans SC","PingFang SC","Microsoft YaHei"` |
| 标题/文化字 | `"Noto Serif SC","Songti SC",serif` |
| 等宽/标签 | `"JetBrains Mono","SF Mono",ui-monospace,Consolas` |
| 缓动 | apple `cubic-bezier(.22,1,.36,1)`；spring `cubic-bezier(.34,1.56,.64,1)` |

### 资源

- Logo：`/stsg/logo-xingchuangxueshe-2.webp`（215×80，带字）
- 图标：`/favicon.ico`、`/favicon-16/32/192/512.png`、`/apple-touch-icon.png`、`/site.webmanifest`
- 背景：`/stsg/home-sky-20261227b.jpg`
- 旧背景：`home-winter-3.webp`、`home-winter.jpg` 保留兼容，不再引用
- 马善政字体：`/birthday/fonts/MaShanZheng-subset.woff2`（208KB）
- 媒体静态缩略图：`/media/<mediaId>.webp`；清单 `/media/manifest.js`（`window.__MEDIA_THUMBS`）；未命中回退 API 原图 `?variant=thumb`
- 服务器 API 图片/视频：`https://api.stsge.cn/api/media/<id>`；视频支持 Range；视频 `12月`：`md_a9d2ef35d3d34c2887dfa826efdf1613.mp4`

## 3. 全局导航 / 页尾

### 官网首页（`/`）
- 导航五项：**主站 / 学社作品 / 学社信息 / 加入我们 / 学社动态**（带数字索引切换全屏 section）；`#join` 跳加入板块；移动端汉堡菜单。
- 顶部 Logo 图片 + 五项；页尾为单行紧凑条：左侧 `© 2026 星创学社 STSG`，右侧 `B站 / 抖音 / 投稿箱 / 网站导航 / 学社政策 / 登录`。
- 背景：首屏 `home-sky-20261227b.jpg`；首屏大标题 `LET'S CREATE OUR OWN WORLD`（英文活译），中文口号「让我们创造自己的世界」在标题/`<title>`。
- 首页含生日会邀请函弹窗（`#bdayInvite`，1.3s 出现，`?noinvite=1` 跳过，`sessionStorage xc_invite_2602`），圆角连续曲率，点击进入 `/birthday/2602/`。

### 动态站（`/news/`）
- 顶部导航：**首页 / 动态 / 活动 / 消息 / 我的**（`#/home #/feed #/birthday #/messages #/me`）。
- 居中搜索胶囊（首页可见，placeholder「搜索作品、同学、月度生日会…」）；提交跳 `#/search/<q>`。
- 右侧区（从收藏图标开始全部居右）：收藏（星标，`#/me`）、历史（时钟）、草稿（文件）、投稿按钮（粉色渐变 `#ff7eb6→#ff5c9b`）、登录/用户信息（头像 + 昵称最多 7 字 + `UID`）。
- 移动端导航：首页/动态/活动/消息/我的/音乐站/官网。
- 页尾单行：左版权，右 B站/抖音/投稿箱/官网/网站导航/学社政策。
- 液态玻璃顶栏 + 透明横幅模式（首页）；后台页面用白色玻璃顶栏。

## 4. 页面与布局

### 4.1 官网首页 `/`（`index.html`）
结构顺序：固定导航 → 全屏 section（主站 → 学社作品 → 学社信息 → 加入我们 → 学社动态）。
- **学社动态板块**（按手图）：
  - 顶部「04 / NEWSROOM · 学社动态」+ 全部动态链接
  - 大卡：左侧当前动态封面（无封面 → **不显示封面区域**；封面加载失败也自动隐藏）、右侧标题/摘要/查看详情
  - 底部 `‹ 1 2 3 4 5 ›` 数字轮播 + 箭头 +「动态轮播」；数据 `/api/news`（失败回退 `data/news.json` 本地）
  - 背景跟随当前动态封面；无封面时为网格底
  - 「查看详情」→ `https://stsge.cn/news/#/post/<id>`（新标签）
- 数据：`data/maps.json`（7 条作品）、`data/members.json`（10 位成员，含官方档案 `XC-260912-1000`）、`data/site-info.json`（siteName/contactEmail/announcement/footerText）、`/api/news`、`/api/site-content`。
- 下载应用区块已删除；`/download/`、`/app/` 为 404。

### 4.2 动态站首页 `/news/`（`#/home`，B 站布局参考）
- 全宽横幅（`home-sky-20261227b.jpg`，188px）上浮透明导航 + 居中搜索 + 右侧操作；横幅左下大字「星创学社 / STELLARSAGE · 让我们创造自己的世界」。
- 分类区（玻璃卡）：左侧圆形图标「动态 / 热门」；中间两行胶囊：校园、摄影、绘画、音乐站、生日会、留言墙、图墙、学社作品、工作·计划、投稿箱、绿网守护、官网；右侧小链接：专栏/活动/论坛/校园网/全景/图库；「换一换」。
- 主区：左 **推荐板**（Top1–Top5 五条推荐，`1 2 3 4 5` 切换的是 Top 名次，不是 5 批页面；4:3 封面、TopN/推荐角标、标题最多 25 字、#标签、作者、推荐人数）；右 **推荐内容 3×2 卡片网格**（6 张，标题、作者、点赞；纯文字动态不显示封面）。
- 「换一换」位于右侧推荐内容标题旁，只刷新右侧 6 张卡片（右侧来自热门内容池，与左侧 Top5 分离）；分类标签固定不动。
- 配色：白 / 天蓝 / 少量黑，**不使用粉色**；主按钮、选中态、图标统一天蓝 `#2f7cf6`。
- 数据：`/api/daily-recommendations`（每日最多 10 条，含喵bot；失败用 `/api/home` 兜底）；分页为 5 页循环。
- 背景：固定 `home-sky-20261227b.jpg` + 浅色遮罩；玻璃卡片；页尾单行。
- 无浏览量/播放量。

### 4.3 动态详情 `/news/#/post/:id`（手稿）
- 新标签打开；`document.title = 标题 + ' · 星创学社'`；旧 `/post.html?uid=<id>`、`/news/post.html` 自动 redirect 到 `/news/#/post/<id>`。
- 横屏两栏：
  - **左**：频道 eyebrow、标题、日期/作者/徽章、标签、封面或视频（视频原生播放）、富文本正文、评论区（评论数、评论列表、回复/点赞/举报）。
  - **右**（可收起）：学社活动广告位 → 作者相关合集（同作者其他动态，无则不显示）→ 目录（按正文 `#/##/###` 生成，无标题则整卡隐藏）→ 推荐动态。
  - **底部固定互动栏**（`position: fixed; bottom:10px`，宽 `min(1180px,100vw-24px)`；滚到页脚时 JS 自动抬到页脚上方）：作者头像/昵称（≤7字）/UID、关注按钮、评论输入「发送评论或表态…」+ 发送箭头、点赞、投币、收藏、推荐、分享（复制链接）；保留 `#like #coin #fav #recBtn #copyLink #newComment #sendComment #follow` 供交互脚本绑定。
- 交互：点赞可长按推荐；未登录操作弹登录；评论/关注/投币/收藏/推荐走 API。
- 数据：`/api/posts/:id`、`/api/posts/:id/comments?limit=50`、`/api/daily-recommendations`、`/api/posts?sort=hot&limit=8`。

### 4.4 个人主页 `/news/#/me` / `#/user/:handle`（手稿）
- 左栏（270px，玻璃卡）：
  - 编辑资料（`编辑个人资料` 弹窗）字段：头像上传、昵称、性别、生日、所在地、学校、班级/年级、个性签名、简介、兴趣标签（≤5）、主页背景（云海天台/晴空/晨曦/冰蓝/深海预设 + 上传自定义背景图）、B站主页、抖音主页。昵称/简介/头像写入学社账号；背景与扩展资料因后端接口限制先保存在本机 `localStorage`（`xc_profile_extra_<handle>`），资料卡展示状态、所在地、学校、班级、标签、社交链接。
  - 顶部背景图（默认 `home-sky-20261227b.jpg`，可用 `u.background/u.cover` 覆盖），右上角齿轮 → `#/me/account`（个性化/隐私）
  - 背景底部：头像 + 昵称（最多 7 字）+ 蓝色/黄色认证勾+「官方号/创作者」
  - 粉丝 / 关注 / 作品 数字、通行号+等级、简介、发布作品/编辑资料（自己）或 +关注（他人）
  - 竖向导航（带图标）：我的作品、我的点赞、我的收藏、我的推荐、历史记录、创作中心、账号管理；他人主页精简为 作品 / TA 的推荐
  - 底部快捷：工作·计划、投稿箱、绿网守护、官网
- 右栏：标题（我的发布 / TA 的作品 / 对应栏目）+ 子标签「我的发布 / 投稿 / 动态」（仅自己作品页）；3 列作品网格（手机 2/1 列）。
- 作品卡：新标签打开详情；标题=作品标题；长按点赞=推荐。
- 数据：`/api/auth/me`、`/api/users/:handle`、`/api/posts?author=:handle&limit=30`、`/api/me/{likes,favorites,recommendations,history}`、`/api/users/:handle/recommendations`、`/api/questionnaire`、`/api/questionnaire/questions`、`/api/auth/{sessions,login-activity,environment,password,password/email/send,password/email,security-code/send,delete,delete/cancel,sessions/revoke-others}`。

### 4.4b 创作者中心 `/news/#/creator`
- 独立创作者工作台（个人主页「创作中心」自动跳转）：
  - 总览：已发布/获赞/收藏/投币/评论/被推荐统计、最近作品、创作待办（待审核、本机草稿、认证状态、关注者）、热门作品、快速开始。
  - 作品管理：按全部/已发布/待审核/未通过筛选，查看/删除作品，发布入口。
  - 数据分析：互动总量、篇均数据、作品互动排行、内容分布（不统计浏览量/播放量）。
  - 认证与权益：创作者/官方号身份、15 题认证问卷状态、审核备注、认证权益与流程；调用 `/api/questionnaire`。
  - 创作工具：发布作品、编辑资料、账号安全、工作·计划、投稿箱、认证中心、本机草稿箱继续编辑/删除。
- 数据接口：`/api/auth/me`、`/api/posts?author=<handle>&limit=100`、`/api/questionnaire`、`/api/users/<handle>`、`DELETE /api/posts/:id`。

### 4.5 创作页 `/news/#/compose`
- 字段：类型（动态/文章/视频·B站）、频道、标题（长文必填）、标签（≤5，逗号分隔）、正文 markdown 编辑器（H1/H2/H3、B、I、引用、列表、链接、插入图片、代码、分隔线；实时预览；草稿自动保存）。
- 封面必选：预设 5 个背景（蓝图/极光/暖霞/林间/星河）+ 纯白黑字 + 纯黑字；可上传自定义封面（不强制）；无自定义时用标题文字生成 2 层封面（文字+背景），不强制上传。
- 数据：`POST /api/posts`、`POST /api/media`；草稿 localStorage `xc_drafts_v2`。

### 4.6 登录窗口
- 两栏：左侧二维码（客户端扫码；二维码/6位码）；右侧 tabs「密码登录 / 邮箱验证码 / 扫码状态」；密码：账号/邮箱 + 密码；邮箱：邮箱 + 6 位验证码 + 发送；未注册邮箱自动创建账号；底部勾选「我已阅读并同意 学社政策与隐私说明」，未勾选不能登录。
- 登录后按环境弹「确认登录环境」：班级电脑 / 个人常驻设备 / 公共设备（一次性，最长 4 小时）；个人设备可保持 30 天。
- 微信/QQ 等其它站登录：强制弹窗同意同步星创社账号库，否则拒绝（设计约定；其它站需接 OAuth/账号同步）。

### 4.7 其他页面
| 路径 | 说明 |
|---|---|
| `/join1/`、`/join2/` | 同校/线上加入页；只放 Logo（无附加字）；聚焦「号召加入」、自愿、不企业化、插图得当 |
| `/inbox/` | 投稿箱（非公开动态、不走违规词审核、直达管理平台；需登录） |
| `/greennet/` | 绿网关怀页：搜索极端/不良词展示不同温暖文案、热线 12356/120/110、B站推荐 6 条 |
| `/birthday/` | 生日会：24h 投稿、每月 5 日换代、历史生日会、班级墙、视频/图片/音乐/文字、AI+人工 |
| `/birthday/2602/` | 2602 班特殊页：加载页→祝福/烟花→28 图→12 月视频（D 盘或本地 MP4 选择）→元旦/生日特效；全屏；B 站解析已取消 |
| `/jianchen/` | 建宸校园网：动态独立、同步生日会、需勾选协议；登录用户与动态站互通 |
| `/jc/` | 校园全景（Three.js + 6 张 `pano-01..06.webp` 3072×1536 + jpg 回退）；入口同步 |
| `/xcz/` | 校园相关设计页 |
| `/nav/` | 网站导航（18 站点） |
| `/gallery/`、`/weekly/` | 图库、周刊 |
| `/status/`（状态数字页索引）、`/400.html`、`/401.html`、`/403.html`、`/408.html`、`/409.html`、`/410.html`、`/413.html`、`/418.html`、`/429.html`、`/500.html`、`/502.html`、`/504.html`、`/503/`、`/404.html`、`/405.html`、`/maintenance.html` | 自定义错误/维护页；数字空心描边、描边官网蓝 `#3778e5`，无渐变无高光无阴影；维护：每周三 12:00–15:00 |
| `/admin/` | 管理平台：官网风格（审核中心 subtabs 样式、学社成员档案管理）（云海背景 + 白色液态玻璃侧栏/顶栏/卡片、天蓝主色、无粉色，Logo 同步官网）；动态搜索/复制链接、成员/管理员管理、工作/学习计划、投稿箱、官方邮件、审核中心（生日会/音乐/问卷/举报/AI 复审）、站点内容 |
| `/policies/*`、`/privacy.html`、`/terms.html` | 隐私、未成年人保护、条款 |

## 5. 数据与接口

### 通用
- API Base：`https://api.stsge.cn`（`config.js` → `window.XC_CONFIG.API_BASE`）。
- 鉴权：`Authorization: Bearer <sessionToken>`；`X-Client-Mode: native`。
- 登录：`POST /api/auth/login {identifier,password}` / `POST /api/auth/email/send {email}` + `/api/auth/email/login {email,code}`；登录响应 `sessionToken`（存 `localStorage.xc_token`）。
- 媒体：`POST /api/media`（multipart `file`）；图片服务端自动压缩（≤1920×1080、≤3MB、缩略图 ≤500px WebP）；图片/视频 `GET /api/media/<id>?variant=thumb`、`/api/media/<id>.mp4`；用户 token 可选。
- 页面分页/限制：动态 `limit`；评论 `limit`；推荐每日 ≤10。

### 主要接口
| 模块 | 接口 |
|---|---|
| 首页/动态 | `GET /api/home`、`/api/daily-recommendations`、`/api/posts?limit&sort&author&channel&page`、`GET /api/posts/:id`、`/api/posts/:id/comments`、`POST /api/posts`、`POST /api/posts/:id/{like,favorite,coin,recommend}`、`POST /api/posts/:id/comments`、`POST /api/comments/:id/like`、`POST /api/reports` |
| 用户/关注 | `GET /api/users/:handle`、`POST /api/users/:handle/follow`、`GET /api/me/{likes,favorites,recommendations,history}` |
| 个人资料 | `PATCH /api/auth/profile {nickname,bio,avatarMediaId}`（头像上传先 `/api/media`） |
| 账号安全 | `GET /api/auth/me`、`/api/auth/sessions`、`/api/auth/login-activity`；`POST /api/auth/environment {environment}`；`POST /api/auth/password {currentPassword,newPassword}`；`POST /api/auth/password/email/send`、`POST /api/auth/password/email {code,newPassword}`；`POST /api/auth/security-code/send {purpose}`；`POST /api/auth/delete`、`POST /api/auth/delete/cancel`；`DELETE /api/auth/sessions/:id`、`POST /api/auth/sessions/revoke-others` |
| 问卷 | `GET /api/questionnaire/questions`（15 题）、`GET /api/questionnaire`、`POST /api/questionnaire {type,answers}` |
| 工作/计划 | `GET /api/work-plans`、`POST /api/work-plans`、`PATCH/DELETE /api/work-plans/:id`、`GET/POST /api/work-plans/:id/notes` |
| 投稿箱 | `POST /api/inbox {title,body,category,contact}`、`GET /api/inbox/mine`（需登录） |
| 生日会 | `GET /api/birthday/config|submissions|history`、`POST /api/birthday/submissions`、评论/互动、`/api/birthday/signup`、`/api/classes/*` |
| 校园网 | `GET /api/campus/config`、`POST /api/campus/consent`、`GET /api/campus/me` |
| 站点 | `GET /api/site-content`；`GET /api/news`、`/api/channels`、`/api/circles`、`/api/music`、`/api/notifications` |
| 管理 | `/api/admin/*`（需 admin）：`summary,posts,users,posts/:id/action,users/:id/action,users,review,reports,birthday,music,creator-applications,workbench/questionnaires,review-tasks,inbox,mails,mail/send,site-content,images` |

### 静态数据
- `data/maps.json`：数组（7 项）—— 学社作品卡片（标题、作者、封面、链接、标签、分类等，后台站点内容可编辑）。
- `data/members.json`：数组（10 项）—— 成员档案（id/name/role/avatar/background/bio/works；官方档案 `XC-260912-1000`）。
- `data/site-info.json`：`{siteName, contactEmail, announcement, footerText}`。
- `news` 本地回退：`data/news.json`（形态：`[{id,title,desc,cover,date,tag,category}]`）。
- 媒体静态映射：`media/manifest.js` → `window.__MEDIA_THUMBS = { "<mediaId>": 1 }`；`media/<id>.webp` 480px 缩略图（1175 张，~14MB）。

### 数据库（SQLite `stellar.db`，仅供后端）
`users, posts, comments, media, sessions, notifications, email_codes, reactions, post_recommends, post_history, post_review, creator_applications, questionnaires, classes, class_members, class_notices, class_accounts, events, official_mails, notes, work_plans, work_notes, inbox_messages, music, birthday_submissions, birthday_interactions, birthday_comments, birthday_signups, review_tasks, reports, wall_messages, circles, conversations, messages, xp_events, audit_logs, campus_* ...`
- 管理员：`2409970184` / `2409970184@qq.com`，role admin，昵称 星创学社STSG。
- 学社成员档案管理：管理平台「学社成员」可新增/编辑/删除官网首页「学社信息」展示的成员，保存写入 `/api/site-content`（作为 works 中 `__stsgMembers:true` 的成员载体，作品列表会自动过滤）；官网 `SS.loadMembers` 优先读取该数据，未保存过时回退 `data/members.json`。

## 6. 设计手稿要点归档
1. **个人主页手稿**：左栏背景图+头像/名字（≤7字）+粉丝关注/通行号+竖向导航；右栏我的发布/投稿/动态 + 3列网格。
2. **官网学社动态手稿**：左封面（无封面不显示）/右标题摘要详情/底部数字 `1 2 3 4 5` + 箭头「动态轮播」。
3. **动态首页手稿 + B 站参考**：横幅导航/居中搜索/分类胶囊/左 Top1 大卡 + 右 3×2 网格/分页/换一换。
4. **post 详情手稿**：左正文+评论区；右广告/合集/目录/推荐（无则隐藏）；底部固定互动栏（作者信息/关注/评论/点赞投币收藏推荐分享）。
5. **2602 生日会**：加载页→祝福烟花→照片回忆→12 月视频（本机 D 盘或手选 MP4，全屏）→元旦生日特效；B 站解析取消。

## 7. 禁止 / 避免
- 禁止错误页数字描边、渐变、高光、文字阴影、发光（用空心描边、官网蓝 `#3778e5`）。
- 禁止 Logo 后重复写「星创学社」。
- 禁止展示浏览量/播放量/访客数。
- 禁止恢复应用/下载页与安装包。
- 禁止服务器关闭/重启；后台数据改动先备份（尤其 `maps.json`）。
- 禁止抢带宽的预热/预取。
- 禁止在服务器端解析 B 站视频/大文件转存。
- 禁止用粉色/红色大面积蒙层；不要企业化文案。
