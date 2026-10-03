import { afterEach, describe, expect, it, vi } from "vitest";

import { loadCmsProjects, resolveCmsEndpoint } from "./cms";

/** CMS provider 契约（SEC-HARDEN-02 origin 边界 + 空 bundle 合法性） */
afterEach(() => {
  vi.unstubAllEnvs();
});

describe("resolveCmsEndpoint", () => {
  it("允许清单内 origin 全等命中", () => {
    expect(resolveCmsEndpoint("https://api.digitalscopelab.com")).toBe(
      "https://api.digitalscopelab.com",
    );
    expect(resolveCmsEndpoint("http://127.0.0.1:3000")).toBe(
      "http://127.0.0.1:3000",
    );
    expect(resolveCmsEndpoint("http://localhost:3000/x?y=1")).toBe(
      "http://localhost:3000",
    );
  });

  it("清单外 origin 拒绝（含相似域与内网地址）", () => {
    expect(() =>
      resolveCmsEndpoint("https://api.digitalscopelab.com.evil.com"),
    ).toThrow();
    expect(() => resolveCmsEndpoint("https://evil.com")).toThrow();
    expect(() => resolveCmsEndpoint("http://127.0.0.1:3001")).toThrow();
    expect(() => resolveCmsEndpoint("http://192.168.1.5:3000")).toThrow();
    expect(() => resolveCmsEndpoint("not-a-url")).toThrow();
  });

  it("userinfo 拒绝", () => {
    expect(() =>
      resolveCmsEndpoint("https://user:pass@api.digitalscopelab.com"),
    ).toThrow();
  });
});

describe("loadCmsProjects", () => {
  it("未配置 OPEN_CMS_API → 抛错（provider 回退本地）", async () => {
    vi.stubEnv("OPEN_CMS_API", "");
    await expect(loadCmsProjects()).rejects.toThrow("OPEN_CMS_API 未配置");
  });

  it("配置 URL 但缺 token → 抛错（不发起任何请求）", async () => {
    vi.stubEnv("OPEN_CMS_API", "http://localhost:3000");
    vi.stubEnv("OPEN_CMS_TOKEN", "");
    await expect(loadCmsProjects()).rejects.toThrow("OPEN_CMS_TOKEN 未配置");
  });

  it("空 projects 是合法状态（与 main 快照语义的关键差异）", async () => {
    vi.stubEnv("OPEN_CMS_API", "http://localhost:3000");
    vi.stubEnv("OPEN_CMS_TOKEN", "t");
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => ({
        ok: true,
        status: 200,
        json: async () => ({
          data: {
            bundle: { projects: [], publishedAt: "2026-10-03T00:00:00Z" },
          },
        }),
      })),
    );
    const projects = await loadCmsProjects();
    expect(projects).toEqual([]);
  });
});
