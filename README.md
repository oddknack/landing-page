# Oddknack Studio 官网

Oddknack 的 Astro 静态站点，包含工作室首页、Cheeky Roll 介绍，以及官网和游戏各自的隐私政策与用户协议。[官网](https://oddknack.com) · [Cheeky Roll](https://oddknack.com/cheeky-roll)

## 本地开发

使用 Node.js 24 和 pnpm 11.5.1。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm check` 检查 Astro 和 TypeScript，`pnpm build` 生成 `dist/`，`pnpm preview` 可预览构建结果。

游戏海报、截图和视频由 Cloudflare R2 上的 [素材域名](https://media.oddknack.com) 提供。素材防盗链规则允许来自 `oddknack.com` 及其子域名的 HTTPS 网页请求。本地地址可用于检查页面和构建，游戏素材需从获准的域名预览。

## CI、部署与版本

- 通过 PR 将改动合入 `main`。GitHub Actions 对 PR 和 `main` 的更新运行类型检查和静态构建。
- Cloudflare Pages 跟踪 `main`，用 `pnpm build` 构建并发布 `dist/` 到 `oddknack.com` 和 `www.oddknack.com`。
- 发布版本前，通过 PR 更新 `package.json` 中的版本号。合入后给对应的 `main` 提交打同版本的标签，例如 `v0.2.0`，然后推送该标签。GitHub Actions 校验标签和版本号，构建通过后发布 Release 并附上 `landing-page-dist.zip`。
