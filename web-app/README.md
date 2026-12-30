# Kuloud 个人作品集

使用 Next.js 静态导出、React 19、Tailwind CSS 4、shadcn/ui 和 Motion。字体随站点分发。

在 web-app 目录下使用 Node.js 24 和 pnpm 10。

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm lint
pnpm build
```

- 在 `app/page.tsx` 的 `projects` 数组维护作品。repo 填写 kuloud 账号下的仓库名，art 对应 `app/globals.css` 中的封面样式。
- 在 `components/sculpture.tsx` 调整 WebGL 2 粒子。系统开启减少动态效果时使用静态帧，不支持 WebGL 2 时显示 CSS 图形。
- 推送到 main 后，GitHub Actions 将 out 目录部署到 https://kuloud.github.io/。
