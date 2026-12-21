# DigitalScopeLab Open

> **开源项目发布中心**
> 项目介绍 · 源码浏览 · 多版本发布 · 完整性校验 —— 一个纯粹的静态化开源作品门户。

[![Vue](https://img.shields.io/badge/Vue-3.5-42b883)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff)](https://vite.dev/)
[![Vite SSG](https://img.shields.io/badge/Vite_SSG-28-646cff)](https://github.com/antfu/vite-ssg)
[![License](https://img.shields.io/badge/License-Private%20Source-red)](#项目状态)

## 项目简介

**DigitalScopeLab Open** 是 DigitalScopeLab 的开源项目发布与分发中心，线上地址 `open.digitalscopelab.com`。它面向希望了解、使用和下载开源作品的开发者，提供：

- **项目介绍**：每个开源项目的定位、特性、使用说明与文档入口
- **源码浏览**：清晰的源码结构与关键实现导读
- **多版本发布**：按版本查看、选择与下载发布包，并附带 SHA-256 校验值
- **中英双语**：中文为根路径，英文为 `/en` 镜像，覆盖全部页面

站点基于 **Vue 3 + TypeScript + Vite + vite-ssg** 构建，是一个**纯静态、零运行时请求**的双语站点：所有内容在构建期通过 `vite-ssg` 的 `initialState` 序列化注入，浏览器端无需再请求后端接口，访问快、可缓存、易部署。

## 核心特性

- **纯静态双语站点**：中文根路径 + `/en` 英文镜像，全站页面构建期预渲染
- **构建期数据注入**：内容通过 `vite-ssg` 的 `initialState` 序列化，客户端零运行时请求
- **三种内容源**：
  - `local`（默认）：本地内容文件，开箱即用
  - `cms`：构建期请求统一 API 的 `/api/v1/cms/open/published`，携带 `X-CMS-Token`
  - `revision`：锁定到指定快照（固定 SHA-256），保证构建可复现
- **同源下载**：下载链接统一为相对路径 `/dl/<slug>/<version>/<filename>`
  - 开发环境代理到统一 API（`api:3000`）
  - 生产环境由 Nginx 反向代理（示例配置 `70-open.conf`）直接提供发布包
- **安全的内容渲染**：`markdown-it` + `shiki` 代码高亮，输出可控的 HTML
- **SEO 与订阅**：自动生成 sitemap，页面级 meta 与社交分享信息
- **完整验证**：Prettier + ESLint + vue-tsc + Vitest + 构建的 `verify` 链路

## 技术栈

| 领域 | 选型 |
|---|---|
| 框架 | Vue 3（Composition API） |
| 语言 | TypeScript 5.9 |
| 构建 | Vite 8 |
| 渲染 | vite-ssg 28（构建期静态生成） |
| 路由 | Vue Router 4 |
| Markdown | markdown-it |
| 代码高亮 | shiki |
| 头部 / SEO | @unhead/vue |
| 图标 | lucide-vue-next |
| 字体 | @fontsource-variable（自托管） |
| 测试 | Vitest |
| 包管理 | pnpm / npm |

## 仓库结构

```text
.
├── scripts/
│   └── generate-sitemap.mjs
├── src/
│   ├── components/            # 页面组件
│   ├── content/               # 内容加载与内容源适配
│   ├── locales/               # 双语字典
│   ├── pages/                 # 页面与路由
│   └── styles/                # 全局样式
├── .env.example
├── package.json
└── vite.config.ts
```

## 快速开始

> 环境要求：Node.js ≥ 20。

```bash
# 安装依赖
pnpm install

# 准备环境变量
cp .env.example .env
# 按需配置内容源（local / cms / revision）、X-CMS-Token、API 地址等

# 本地开发（端口 5177）
pnpm dev

# 单元测试
pnpm test

# 代码规范检查
pnpm lint

# 类型检查
pnpm typecheck

# 完整验证链（格式 + Lint + 类型 + 测试 + 构建）
pnpm verify

# 生产构建
pnpm build

# 预览构建产物
pnpm preview
```

### 常用脚本一览

| 脚本 | 作用 |
|---|---|
| `pnpm dev` | 启动本地开发服务器（5177） |
| `pnpm build` | 类型检查 + SSG 构建 + sitemap 生成 |
| `pnpm preview` | 预览构建产物 |
| `pnpm lint` / `lint:fix` | ESLint 检查 / 自动修复 |
| `pnpm format` | Prettier 格式化 |
| `pnpm typecheck` | vue-tsc 类型检查 |
| `pnpm test` / `test:watch` | 运行 / 监听测试 |
| `pnpm verify` | 完整验证 |

## 内容源与构建

| 内容源 | 说明 |
|---|---|
| `local` | 默认模式，直接读取仓库内内容文件 |
| `cms` | 构建期向统一 API 拉取已发布的 Open 模块内容 |
| `revision` | 固定到指定版本快照，哈希校验后构建 |

发布包通过统一后端 [`digitalscopelab-api`](https://github.com/damiaoloia5-ui/digitalscopelab-api) 的 Open 模块维护；管理侧操作由 [`digitalscopelab-admin`](https://github.com/damiaoloia5-ui/digitalscopelab-admin) 统一提供。

## DigitalScopeLab 生态

| 仓库 | 角色 |
|---|---|
| [digitalscopelab-main](https://github.com/damiaoloia5-ui/digitalscopelab-main) | 品牌官网 |
| [digitalscopelab-admin](https://github.com/damiaoloia5-ui/digitalscopelab-admin) | 管理后台 |
| [digitalscopelab-api](https://github.com/damiaoloia5-ui/digitalscopelab-api) | 统一后端 |
| [digitalscopelab-diagram](https://github.com/damiaoloia5-ui/digitalscopelab-diagram) | 在线绘图 |
| [digitalscopelab-blog](https://github.com/damiaoloia5-ui/digitalscopelab-blog) | 博客系统 |
| [digitalscopelab-intelligence](https://github.com/damiaoloia5-ui/digitalscopelab-intelligence) | 情报平台 |
| [digitalscopelab-open](https://github.com/damiaoloia5-ui/digitalscopelab-open) | 开源中心（本仓库） |
| [digitalscopelab-tools](https://github.com/damiaoloia5-ui/digitalscopelab-tools) | 开发者工具箱 |
| [digitalscopelab-yanxi](https://github.com/damiaoloia5-ui/digitalscopelab-yanxi) | 研析考研平台 |
| [ambient-translate](https://github.com/damiaoloia5-ui/ambient-translate) | 语境翻译 |
| [InkRealm](https://github.com/damiaoloia5-ui/InkRealm) | 墨境小说创作台 |

## 项目状态

- 当前版本：`v0.13.0`
- 维护状态：持续迭代中
- 许可证：未提供开源许可证文件，保留所有权利。

## 贡献与反馈

欢迎通过 Issue 提交建议或反馈；PR 请确保 `pnpm verify` 全部通过。

---

© DigitalScopeLab. All rights reserved.
