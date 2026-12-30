# Kuloud 个人作品集

使用 Next.js 静态导出、React 19、Tailwind CSS 4、shadcn/ui 和 Motion。字体随站点分发。

在 web-app 目录下使用 Node.js 24 和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build
```

## 维护内容

只编辑 [content/portfolio.ts](content/portfolio.ts) 中的公开信息。首页、JSON-LD、Markdown 和 JSON 均引用这份数据。请勿在这里保存内部备注或密钥。

- `profile` 提供公开个人资料和联系方式。
- `projects` 按首页顺序排列。id 是公开的唯一锚点，architecture 包含架构决策。只填写可公开的案例内容，不写私有仓库信息。
- `review` 标明资料是否已经复核。确认个人资料及作品信息后再更新 status 和 note。部署时间不能代表内容复核时间。

## AI Agent 入口

| 路径           | 用途                               |
| -------------- | ---------------------------------- |
| /llms.txt      | 资源索引，包含完整 URL             |
| /llms-full.txt | 公开资料和精选项目的 Markdown 全文 |
| /profile.json  | 公开资料、联系方式和复核状态       |
| /projects.json | 项目列表、标签、架构决策和页面锚点 |
| /openapi.json  | 两个 JSON 接口的 OpenAPI 3.1 定义  |

项目接口 v2 使用 id 和站内 url 标识案例，移除了 repo 和 repository 字段。

所有入口均为静态文件，支持匿名 GET。调用方可在本地按 tags 筛选项目。没有服务端搜索、写入或自动联系功能。

```sh
curl -fsSL https://kuloud.github.io/projects.json | jq '.projects[] | select(.tags | index("Go"))'
```

推送到 main 后，GitHub Actions 运行 lint 和构建。构建会执行 `scripts/check-portfolio.mjs` 校验导出文件，通过后才部署 out 目录。如调整 JSON 字段，同步维护 `lib/openapi.ts` 和校验脚本。

- 在 `components/sculpture.tsx` 调整 WebGL 2 粒子。系统开启减少动态效果时使用静态帧，不支持 WebGL 2 时显示 CSS 图形。
