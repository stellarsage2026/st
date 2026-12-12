# 服务器接入与接口配置规范

版本：v1.0  
目标：以后修改服务器地址、迁移公网入口、升级接口，不需要翻遍所有页面，也不依赖某台电脑。

## 1. 两个配置层

### 前端：`config.js`

只保留一个运行配置：

```js
window.XC_CONFIG = Object.freeze({
  API_BASE: 'https://<当前公网入口>',
  API_VERSION: 'v1',
  CLIENT_NAME: 'xingchuang-web',
  CLIENT_MODE: 'native'
});
```

规则：

- 所有页面只通过 `window.XC_CONFIG.API_BASE` 取 API 根地址
- 页面里不再新增硬编码的服务器地址
- 换服务器 / 换穿透域名：只改 `config.js` 一个文件
- 不在页面上显示地址，不允许用户通过 UI 修改地址
- `config.js` 不包含密码、SMTP、AI Key、Session Secret

页面引用：

```html
<!-- 根目录页面 -->
<script src="config.js"></script>

<!-- news/、creator/、app/ 子目录 -->
<script src="../config.js"></script>
```

### 后端：`.env`

服务器本机配置：

```text
E:\星创社_Server\app\.env
```

控制：

- `PORT`
- `HOST`
- `PUBLIC_ORIGIN`，必须包含当前前端来源和公网入口
- `DATA_DIR`
- `SESSION_SECRET`
- SMTP、AI Key
- 上传大小限制

修改后端配置后必须重启后端。  
不要把填写后的 `.env` 提交 GitHub。

## 2. 修改服务器接入的标准流程

1. 部署新服务器或新隧道，确认 `GET /api/health` 返回 `ok:true`
2. 修改服务器 `.env` 的 `PUBLIC_ORIGIN`，加入新前端来源
3. 重启后端
4. 修改前端 `config.js` 的 `API_BASE`
5. 本地打开页面验证：
   - 首页动态加载
   - 登录弹窗
   - 动态详情
   - 创作者中心
   - 媒体图片/视频
6. 检查控制台无 CORS、401、502
7. 提交 GitHub
8. 旧入口保留一段时间再下线

回滚：

- 把 `config.js` 改回旧 `API_BASE`
- 重启旧后端或旧隧道
- 不需要逐页修改

## 3. 软件接口契约

### 版本

- 当前 `API_VERSION=v1`
- 新增字段可以向后兼容
- 删除字段、改字段含义、改鉴权方式必须升版本
- 升版本时在 `docs/api-reference.md` 和 `docs/openapi.yaml` 同步

### 通用请求头

```http
Accept: application/json
X-Client-Mode: native
Authorization: Bearer <sessionToken>
```

### 通用响应

```json
{ "ok": true }
```

错误：

```json
{ "error": { "code": "AUTH_REQUIRED", "message": "请先登录。" } }
```

### 不允许的改动

- 不通知就改字段名
- 把公开接口突然改成必须登录
- 在接口里返回 `.env`、token、密码
- 依赖某一台旧电脑才可用

## 4. 软件端如何改服务器

软件端只改一个常量：

```text
API_BASE = <服务器根地址>
```

不要写多个地址，不要在业务代码里拼接域名。  
如果软件端有本地设置页，只允许切换“环境”（正式/测试），不允许用户随意输入任意服务器。

## 5. 接口文件位置

- 人类阅读：`docs/api-reference.md`
- 机器读取：`docs/openapi.yaml`
- 端点速查：`AI-HANDOFF/api-endpoints.json`
- 服务器事实：`AI-HANDOFF/server-facts.json`

## 6. 验收清单

- [ ] `config.js` 是唯一前端服务器地址来源
- [ ] `.env` 不在 GitHub
- [ ] `PUBLIC_ORIGIN` 覆盖所有前端来源
- [ ] `/api/health` 正常
- [ ] 登录、动态、详情、媒体、创作者中心正常
- [ ] 没有页面显示服务器地址
- [ ] 没有写“不是网页套壳”“不是 Electron”
- [ ] 换地址只需要改 `config.js` + `.env`

## 7. 给 AI 的修改提示

```text
修改服务器接入时：
1. 只改 config.js 的 API_BASE
2. 同步服务器 .env 的 PUBLIC_ORIGIN
3. 不要逐页替换地址
4. 不要新增第二套 API 常量
5. 改完按验收清单逐项检查
```
