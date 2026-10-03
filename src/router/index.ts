import type { Locale } from "@/types";

/**
 * 路由（zh 根树 + /en 镜像树，对齐 main 仓双语结构）：
 * /            首页（项目网格）
 * /projects/:slug  项目详情
 * /about       下载帮助
 * /404         显式 404（SSG 产物供 Nginx error_page）
 */
export const routes = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/projects/:slug",
    name: "project",
    component: () => import("@/views/ProjectView.vue"),
  },
  {
    path: "/about",
    name: "about",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/en",
    name: "home-en",
    component: () => import("@/views/HomeView.vue"),
  },
  {
    path: "/en/projects/:slug",
    name: "project-en",
    component: () => import("@/views/ProjectView.vue"),
  },
  {
    path: "/en/about",
    name: "about-en",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    // 显式 404：SSG 产出 404.html 供 Nginx error_page（对齐 main 仓）
    path: "/404",
    name: "not-found-explicit",
    component: () => import("@/views/NotFoundView.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
  },
];

// 注意：不在此创建 router 实例——SSG 构建器在 Node 中导入本模块，
// createWebHistory 顶层执行会炸；实例由 vite-ssg 按 routes 自建（main 仓同款）。

/**
 * SSG 包含路由：静态页 + 按内容源生成的项目详情页（双语）。
 * 内容在构建期经 build-content 解析（OPEN_CONTENT_SOURCE）。
 */
export async function includedRoutes(): Promise<string[]> {
  const { loadBuildProjects } = await import("@/services/build-content");
  const projects = await loadBuildProjects();
  const statics = ["/", "/about", "/en", "/en/about", "/404"];
  const slugs = projects.flatMap((project) => [
    `/projects/${project.slug}`,
    `/en/projects/${project.slug}`,
  ]);
  return [...statics, ...slugs];
}

export function localeOfRoutePath(path: string): Locale {
  return path === "/en" || path.startsWith("/en/") ? "en" : "zh";
}
