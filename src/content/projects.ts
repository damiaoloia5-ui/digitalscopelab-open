import type { OpenProjectView } from "@/types";

/**
 * 本地内容源（默认开发空态，ADR-031：CMS 失败不回退到此源）。
 *
 * 刻意为空：本地构建展示诚实空态，不放任何假项目（铁律 12）。
 * 全链路内容来自 Admin → api（dsl_open）→ 构建期 OPEN_CONTENT_SOURCE=cms 拉取；
 * 开发期联调步骤见 README（api dev + 后台建项目 + 发布）。
 */
export const localProjects: readonly OpenProjectView[] = Object.freeze([]);
