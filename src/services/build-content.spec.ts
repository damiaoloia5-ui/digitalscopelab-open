// @vitest-environment node
import { createHash } from "node:crypto";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, expect, it, vi } from "vitest";

const directories: string[] = [];
afterEach(async () => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
  await Promise.all(
    directories
      .splice(0)
      .map((dir) => rm(dir, { recursive: true, force: true })),
  );
});
it("pins one verified snapshot across all routes and rejects a changed file in a new build", async () => {
  const dir = await mkdtemp(join(tmpdir(), "dsl-open-revision-"));
  directories.push(dir);
  const file = join(dir, "content.json");
  const raw = JSON.stringify({ projects: [] });
  await writeFile(file, raw);
  vi.stubEnv("OPEN_CONTENT_SOURCE", "revision");
  vi.stubEnv("OPEN_CONTENT_FILE", file);
  vi.stubEnv(
    "OPEN_CONTENT_REVISION",
    createHash("sha256").update(raw).digest("hex"),
  );
  const { loadBuildProjects } = await import("./build-content");
  expect(await loadBuildProjects()).toEqual([]);
  await writeFile(file, "tampered");
  expect(await loadBuildProjects()).toEqual([]);
  vi.resetModules();
  await expect(
    (await import("./build-content")).loadBuildProjects(),
  ).rejects.toThrow("hash");
});
it("fails a CMS outage instead of replacing the published site with local empty content", async () => {
  vi.stubEnv("OPEN_CONTENT_SOURCE", "cms");
  vi.stubEnv("OPEN_CMS_API", "http://127.0.0.1:3000");
  vi.stubEnv("OPEN_CMS_TOKEN", "synthetic-test-token");
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue(new Response(null, { status: 503 })),
  );
  await expect(
    (await import("./build-content")).loadBuildProjects(),
  ).rejects.toThrow("503");
});
