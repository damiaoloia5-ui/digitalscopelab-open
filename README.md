# DigitalScope Open（开源台）

> 个人开源发布台：项目介绍 + 源码浏览 + 多版本发行包下载（sha256 校验）。
> `open.digitalscopelab.com` · 生态第九仓 · ADR-030 · 计划书见工作区根
> `DIGITALSCOPE_OPEN_PLAN.md`。

## 形态

Vue 3 + vite-ssg 纯静态双语站（zh 根树 + /en 镜像树；npm 管理，非 monorepo）。
内容构建期经 [vite-ssg initialState](src/main.ts) 序列化嵌入页面——
**客户端零运行时请求**，构建与水合内容必然一致。

- 内容源 `OPEN_CONTENT_SOURCE`：`local`（默认，空列表诚实空态）或 `cms`
  （构建期拉 `GET /api/v1/cms/open/published`，X-CMS-Token；失败回退 local）。
- 下载链接恒为同源相对路径 `/dl/<slug>/<version>/<filename>`：
  dev 由 Vite proxy 转发本机 api:3000；生产由 nginx `70-open.conf` 反代。

## 常用命令

```bash
npm install
npm run dev        # :5177（/dl 代理已配）
npm run test       # vitest
npm run lint       # eslint
npm run build      # vue-tsc + vite-ssg build + sitemap
npm run verify     # 全门禁
```

## 全链路本地联调（CMS 源）

1. 起 api：`apps/digitalscopelab-api` 的 `apps/api-server`（需 dsl_open 库 +
   `.env` 的 `OPEN_DATABASE_URL`）。
2. 管理后台建项目 / 版本 / 上传发行包并上架（admin 仓 `/open` 模块）。
3. 本仓 `.env`：`OPEN_CONTENT_SOURCE=cms`、`OPEN_CMS_API=http://localhost:3000`、
   `OPEN_CMS_TOKEN=dev-cms-read-token`。
4. `npm run build`（或 dev：dev 模式内容仍走 local 注入——CMS 内容只在
   SSG 构建期进入页面）。

## 部署（服务器侧，见工作区根 OPEN_DEPLOYMENT_RUNBOOK.md）

- 产物 `dist/` → `/var/www/digitalscopelab/open/`（静态，无 PM2 进程）。
- nginx：api 仓 `deploy/nginx/production/70-open.conf`（含 `/dl/` 反代与
  `/_open_dl/` internal X-Accel）。
- 重建链：Admin 变更 → api HMAC Webhook → `/api/v1/hooks/open/rebuild` →
  `OPEN_REBUILD_COMMAND` 执行本仓构建部署脚本。
