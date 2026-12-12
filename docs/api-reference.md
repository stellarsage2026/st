# 星创学社服务器接口说明

版本：v1.0  
协议：HTTPS  
Base URL：部署时注入，例如 `https://<API_HOST>`；代码和文档中不要写死具体服务器地址。

## 1. 通用约定

### 请求头

```http
Accept: application/json
Content-Type: application/json
X-Client-Mode: native
Authorization: Bearer <sessionToken>
```

- 公开接口不需要 `Authorization`
- 登录、点赞、收藏、评论、投稿、消息等需要 `Authorization`
- 文件上传使用 `multipart/form-data`，不要手动设置 `Content-Type`
- 所有时间使用 ISO 8601 UTC 字符串，例如 `2026-12-06T02:16:53.375Z`

### 成功响应

```json
{ "ok": true }
```

列表接口通常返回：

```json
{
  "posts": [],
  "page": 1,
  "limit": 20,
  "total": 0,
  "hasMore": false
}
```

### 错误响应

```json
{
  "error": {
    "code": "AUTH_REQUIRED",
    "message": "请先登录。"
  }
}
```

常见状态码：

| 状态码 | 含义 |
| --- | --- |
| 400 | 参数错误 |
| 401 | 未登录或 token 失效 |
| 403 | 无权限 |
| 404 | 资源不存在 |
| 409 | 冲突或重复操作 |
| 429 | 请求过于频繁 |
| 500 | 服务器错误 |

## 2. 认证

### 2.1 密码登录

```http
POST /api/auth/login
Content-Type: application/json

{
  "identifier": "2409970184@qq.com",
  "password": "********"
}
```

响应：

```json
{
  "sessionToken": "sess_xxx",
  "user": {
    "id": "u_xingchuang",
    "handle": "xingchuang",
    "nickname": "星小蓝",
    "role": "admin",
    "level": 6,
    "levelName": "LV6"
  }
}
```

### 2.2 邮箱验证码

发送：

```http
POST /api/auth/email/send
{ "email": "user@example.com" }
```

登录/自动注册：

```http
POST /api/auth/email/login
{ "email": "user@example.com", "code": "123456" }
```

### 2.3 扫码登录

创建二维码：

```http
POST /api/auth/qr/create
```

响应包含：

```json
{
  "ticket": "qr_xxx",
  "code": "123456",
  "expiresAt": "2026-12-06T02:20:00.000Z",
  "qrText": "xingchuang://login?ticket=qr_xxx",
  "imageUrl": "/api/auth/qr/image?ticket=qr_xxx"
}
```

轮询：

```http
POST /api/auth/qr/poll
{ "ticket": "qr_xxx" }
```

- `status=pending`：等待确认
- `status=approved`：返回 `sessionToken`，前端写入本地并刷新
- 过期或已使用：410

### 2.4 当前用户

```http
GET /api/auth/me
```

### 2.5 修改密码

```http
POST /api/auth/password
{ "currentPassword": "old", "newPassword": "new" }
```

### 2.6 邮箱设置密码

```http
POST /api/auth/password/email/send
```

登录后调用，发送验证码到当前账号邮箱。

```http
POST /api/auth/password/email
{ "code": "123456", "newPassword": "new" }
```

## 3. 首页与动态

### 首页聚合

```http
GET /api/home
```

返回：

```json
{
  "user": {},
  "daily": {},
  "featured": [],
  "latest": [],
  "events": [],
  "wall": [],
  "notes": [],
  "channels": [],
  "academy": [],
  "stats": {},
  "appVersion": "1.1.0",
  "edition": "..."
}
```

### 动态列表

```http
GET /api/posts?page=1&limit=20&channel=daily&q=关键词
```

### 动态详情

```http
GET /api/posts/:id
```

响应：

```json
{ "post": {} }
```

### 发布动态

```http
POST /api/posts
Authorization: Bearer <token>

{
  "title": "标题",
  "body": "正文",
  "kind": "post",
  "channelSlug": "daily",
  "mediaId": "md_xxx",
  "tags": ["校园", "手绘"],
  "linkUrl": "https://example.com"
}
```

`kind`：

- `post`：普通动态
- `article`：长文，必须标题
- `video`：视频，需要创作者权限和视频附件

### 互动

```http
POST /api/posts/:id/like
POST /api/posts/:id/favorite
POST /api/posts/:id/coin
POST /api/posts/:id/share
```

### 评论

```http
GET  /api/posts/:id/comments?page=1&limit=20
POST /api/posts/:id/comments
{ "body": "评论内容", "parentId": null }
```

### 弹幕

```http
GET  /api/posts/:id/danmaku
POST /api/posts/:id/danmaku
{ "text": "弹幕", "time": 12.5, "color": "#FFFFFF" }
```

### 播放进度

```http
GET  /api/posts/:id/progress
POST /api/posts/:id/progress
{ "position": 120.5 }
```

## 4. 频道与圈子

```http
GET  /api/channels
GET  /api/circles
POST /api/circles
GET  /api/circles/:id
POST /api/circles/:id/join
POST /api/circles/:id/attach
{ "postId": "pst_xxx" }
```

圈子返回：

```json
{
  "circle": {
    "id": "cir_xxx",
    "name": "Bot专区",
    "description": "...",
    "members": 50,
    "posts": 108,
    "joined": false
  },
  "posts": []
}
```

## 5. 用户与关注

```http
GET  /api/users/:handle
POST /api/users/:handle/follow
GET  /api/me/mutual
```

用户对象：

```json
{
  "id": "u_x",
  "handle": "x",
  "nickname": "昵称",
  "avatar": "/api/media/md_xxx",
  "level": 2,
  "levelName": "LV2",
  "role": "member",
  "bio": "",
  "stats": {
    "posts": 0,
    "followers": 0,
    "likes": 0
  },
  "following": false
}
```

## 6. 搜索

```http
GET /api/search?q=关键词&type=all&time=all
GET /api/search/suggest?q=关键词
```

`type`：`all`、`post`、`user`、`circle`、`music`  
`time`：`all`、`day`、`week`、`month`、`year`

## 7. 消息与群聊

```http
GET  /api/notifications
POST /api/notifications/read
GET  /api/chats
POST /api/chats
GET  /api/chats/:id
GET  /api/chats/:id/messages?limit=50
POST /api/chats/:id/messages
{ "body": "消息内容" }
POST /api/chats/:id/read
```

- 群聊详情、成员管理需要登录
- 消息体不要放真实手机号、住址等敏感信息

## 8. 媒体

### 上传

```http
POST /api/media
Content-Type: multipart/form-data

file=<binary>
```

响应：

```json
{
  "media": {
    "id": "md_xxx",
    "kind": "image",
    "mime": "image/png",
    "url": "/api/media/md_xxx",
    "thumbUrl": "/api/media/md_xxx",
    "size": 123456
  }
}
```

### 读取

```http
GET /api/media/:id
GET /api/media/:id?variant=thumb
```

- 图片默认公开缩略图
- 视频通过 `Range` 请求流式播放
- 上传大小受 `MAX_UPLOAD_GB` / `ADMIN_MAX_UPLOAD_GB` 限制

## 9. 音乐

```http
GET /api/music?limit=500
```

返回：

```json
{
  "tracks": [
    {
      "id": "md_xxx",
      "title": "曲名",
      "artist": "作者",
      "url": "/api/media/md_xxx",
      "cover": ""
    }
  ]
}
```

## 10. 生日会

```http
GET  /api/birthday/submissions
POST /api/birthday/submissions
GET  /api/birthday/config
```

投稿字段：

```json
{
  "title": "作品名",
  "body": "祝福/说明",
  "studentName": "昵称",
  "className": "班级",
  "mediaId": "md_xxx",
  "mediaKind": "video"
}
```

## 11. 公告、留言与活动

```http
GET  /api/news
GET  /api/wall?limit=30
POST /api/wall
{ "body": "留言" }
GET  /api/events
GET  /api/notes
GET  /api/academy
```

## 12. 举报

```http
POST /api/reports
{
  "targetType": "post",
  "targetId": "pst_xxx",
  "reason": "说明"
}
```

## 13. 审核与管理

管理接口需要管理员或审核员身份，普通前端不要调用。

```http
POST /api/admin/elevate
GET  /api/admin/summary
GET  /api/admin/review
POST /api/admin/posts/:id/action
GET  /api/admin/users
POST /api/admin/users/:id/action
GET  /api/admin/reports
POST /api/admin/reports/:id/resolve
GET  /api/admin/review-tasks
POST /api/admin/review-tasks/:id
GET  /api/admin/birthday
POST /api/admin/birthday/:id
```

## 14. 前端接入建议

1. 统一封装 `api(path, options)`：
   - 自动加 `X-Client-Mode: native`
   - 有 token 时加 `Authorization`
   - 非 2xx 抛错，读取 `error.message`
2. 登录成功后保存 `sessionToken` 到本地，并立即刷新当前页。
3. 所有图片地址使用 `?variant=thumb`，避免直接拉原图。
4. 视频使用 `<video controls preload="metadata">`，由服务器返回 `Range`。
5. 不要在页面中显示 API 地址；通过部署配置注入。
6. 用户输入统一转义，避免 XSS。
7. 失败时显示可读提示，不要静默失败。

## 15. 安全要求

- 不把 `BOT_API_KEY`、`MOD_API_KEY`、SMTP 密码、SESSION_SECRET 写入前端
- 不在 URL 中传 token
- 不在日志中记录密码和完整 token
- 上传文件校验类型和大小
- 生产环境只允许 HTTPS
- 管理接口必须校验角色，不依赖前端隐藏
