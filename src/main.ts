import { ViteSSG } from "vite-ssg";

import App from "./App.vue";
import { localProjects } from "./content/projects";
import { includedRoutes, routes } from "./router";
import { loadBuildProjects } from "./services/build-content";
import { OPEN_PROJECTS_KEY } from "./services/provider";
import type { OpenProjectView } from "./types";

import "./styles/main.css";

// vite-ssg v28：SSG 构建器从入口模块的具名导出读取动态路由生成器
export { includedRoutes };

/**
 * 构建期内容 → vite-ssg initialState（随页面序列化嵌入）→ 客户端注入同一份：
 * 纯静态零运行时请求；构建与水合内容必然一致（无闪烁/无漂移）。
 * Document head 由 vite-ssg 内置 @unhead/vue v2 集成管理。
 */
export const createApp = ViteSSG(App, { routes }, async (ctx) => {
  if (!ctx.isClient) {
    ctx.initialState.projects = await loadBuildProjects();
  }
  const projects =
    (ctx.initialState.projects as readonly OpenProjectView[] | undefined) ??
    localProjects;
  ctx.app.provide(OPEN_PROJECTS_KEY, projects);
});
