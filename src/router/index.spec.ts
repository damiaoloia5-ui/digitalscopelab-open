import { afterEach, describe, expect, it, vi } from "vitest";

import { includedRoutes, routes } from "./index";

/** 路由树与 SSG 包含路由 */
describe("routes", () => {
  it("zh 树与 /en 镜像树成对", () => {
    const paths = routes.map((route) => route.path);
    for (const pair of [
      ["/", "/en"],
      ["/about", "/en/about"],
      ["/projects/:slug", "/en/projects/:slug"],
    ]) {
      expect(paths).toContain(pair[0]);
      expect(paths).toContain(pair[1]);
    }
  });

  it("显式 /404 与 catch-all 存在", () => {
    const paths = routes.map((route) => route.path);
    expect(paths).toContain("/404");
    expect(paths).toContain("/:pathMatch(.*)*");
  });
});

describe("includedRoutes（local 源）", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("本地空源只产出静态页（无假项目页）", async () => {
    vi.stubEnv("OPEN_CONTENT_SOURCE", "");
    const included = await includedRoutes();
    expect(included).toEqual(["/", "/about", "/en", "/en/about", "/404"]);
  });
});

describe("loadBuildProjects", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("默认 local：返回空列表（诚实空态）", async () => {
    vi.stubEnv("OPEN_CONTENT_SOURCE", "");
    vi.resetModules();
    expect(
      await (await import("../services/build-content")).loadBuildProjects(),
    ).toEqual([]);
  });

  it("cms 源配置无效会中止构建，不回退本地空内容", async () => {
    vi.stubEnv("OPEN_CONTENT_SOURCE", "cms");
    vi.stubEnv("OPEN_CMS_API", "https://unreachable-invalid.example");
    await expect(
      (await import("../services/build-content")).loadBuildProjects(),
    ).rejects.toThrow("origin");
  });
});
