import type { OpenProjectView } from "@/types";
import { localProjects } from "@/content/projects";

import { loadCmsProjects } from "./providers/cms";

/**
 * 构建期内容装载（仅 Node 上下文执行；ADR-030 决策 D8）。
 *
 * 产物经 vite-ssg initialState 序列化进页面、客户端注入同一份——
 * 纯静态零运行时请求，且构建/水合两侧内容必然一致（无闪烁/无漂移）。
 *
 * 数据源（OPEN_CONTENT_SOURCE）：
 * - "local"（默认）：本地空内容源（诚实空态）；
 * - "cms"：GET /api/v1/cms/open/published；CMS 不可用时回退本地——
 *   静态站永远可构建、已发布版本持续在线。
 */

export async function loadBuildProjects(): Promise<readonly OpenProjectView[]> {
  if (process.env.OPEN_CONTENT_SOURCE !== "cms") {
    return localProjects;
  }
  try {
    return await loadCmsProjects();
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(
      `[open-build-content] 回退本地内容源：${error instanceof Error ? error.message : String(error)}`,
    );
    return localProjects;
  }
}
