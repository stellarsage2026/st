# 星创学社 Web 平台文档包

本目录用于给后续开发者和 AI 直接读取，包含四部分：

| 文件 | 用途 |
| --- | --- |
| [development-standards.md](./development-standards.md) | 前端、后端、接口、数据、测试、Git、部署的开发规范 |
| [editing-software-policy.md](./editing-software-policy.md) | 剪辑、图片、音频、三维等编辑软件的使用规范、授权与素材政策 |
| [design-spec.md](./design-spec.md) | 官网、动态站、详情页、登录弹窗、创作者中心的视觉与交互规范 |
| [api-reference.md](./api-reference.md) | 学社服务器接口说明、鉴权、数据结构与调用示例 |
| [openapi.yaml](./openapi.yaml) | 机器可读的 OpenAPI 3.0 摘要，便于 AI 生成客户端或接口代码 |
| [interface-config.md](./interface-config.md) | 服务器接入、config.js、.env、接口升版与回滚规范 |
| [ai-context.md](./ai-context.md) | 给后续 AI 的项目上下文、目录、约束和常用任务提示 |

## 使用原则

1. 先读 `ai-context.md`，再读对应领域的文件。
2. 接口地址不要写死在文档或前端里；部署时由配置注入。
3. 所有涉及成员肖像、作品版权、未成年人信息的内容，先按 `editing-software-policy.md` 处理。
4. 页面结构与视觉以 `design-spec.md` 为准，不要自行发明另一套导航。
5. 接口字段以服务器实际返回为准；文档与实现冲突时，以服务器代码和真实响应为准，并同步更新文档。

## 适用项目

- 官网：`/`
- 动态站（网页平台）：`/news/`
- 动态详情：`/news/post.html`
- 创作者中心：`/creator/`
- 下载页：`/download/`
- 政策目录：`/policies/`
- 静态数据：`/data/members.json`、`/data/maps.json`
