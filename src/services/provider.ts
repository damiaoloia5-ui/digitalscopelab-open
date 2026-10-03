import { inject } from "vue";

import type { InjectionKey } from "vue";

import type { OpenProjectView } from "@/types";
import { localProjects } from "@/content/projects";

/**
 * 运行时内容访问（注入式，ADR-030）：
 * - 构建期：main.ts 的 vite-ssg setup hook 装载内容进 initialState 并 provide；
 * - 客户端：vite-ssg 自动反序列化 initialState，注入同一份（零运行时请求、
 *   水合与预渲染内容必然一致）；
 * - 无提供者（单测）：回退本地空内容源。
 */
export const OPEN_PROJECTS_KEY: InjectionKey<readonly OpenProjectView[]> =
  Symbol("open-projects");

/** 当前注入的项目集合（未注入时回退本地空源——测试/独立组件渲染） */
export function useProjects(): readonly OpenProjectView[] {
  return inject(OPEN_PROJECTS_KEY, localProjects);
}

export function findProject(
  projects: readonly OpenProjectView[],
  slug: string,
): OpenProjectView | null {
  return projects.find((project) => project.slug === slug) ?? null;
}
