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
 * - "cms"：GET /api/v1/cms/open/published；失败中止构建，保留上一发布版本。
 * - "revision"：读取执行端领取的固定快照并核验 SHA-256。
 */

let snapshot: Promise<readonly OpenProjectView[]> | undefined;
export function loadBuildProjects(): Promise<readonly OpenProjectView[]> {
  snapshot ??= loadOnce();
  return snapshot;
}

async function loadOnce(): Promise<readonly OpenProjectView[]> {
  if (
    !["local", "cms", "revision"].includes(
      process.env.OPEN_CONTENT_SOURCE || "local",
    )
  )
    throw new Error("OPEN_CONTENT_SOURCE 无效");
  if (process.env.OPEN_CONTENT_SOURCE === "revision") {
    const path = process.env.OPEN_CONTENT_FILE;
    const expected = process.env.OPEN_CONTENT_REVISION;
    if (!path || !expected || !/^[a-f0-9]{64}$/.test(expected))
      throw new Error("缺少受控内容修订");
    const { readFile } = await import("node:fs/promises");
    const { createHash } = await import("node:crypto");
    const raw = await readFile(path, "utf8");
    if (createHash("sha256").update(raw).digest("hex") !== expected)
      throw new Error("内容修订 hash 不匹配");
    const content = JSON.parse(raw) as { projects?: OpenProjectView[] };
    if (!Array.isArray(content.projects))
      throw new Error("内容修订缺少 projects");
    return content.projects;
  }
  if (process.env.OPEN_CONTENT_SOURCE !== "cms") {
    return localProjects;
  }
  return loadCmsProjects();
}
