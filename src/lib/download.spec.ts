import { describe, expect, it } from "vitest";

import { downloadUrl } from "./download";

/** 下载链接契约（ADR-030）：恒为同源相对路径，生产/dev 零分支 */
describe("downloadUrl", () => {
  it("标准形态", () => {
    expect(downloadUrl("demo-tool", "1.0.0", "demo-tool-1.0.0.zip")).toBe(
      "/dl/demo-tool/1.0.0/demo-tool-1.0.0.zip",
    );
  });

  it("预发布版本号", () => {
    expect(downloadUrl("demo", "0.3.0-beta.1", "d.zip")).toBe(
      "/dl/demo/0.3.0-beta.1/d.zip",
    );
  });

  it("路径成分被编码（纵深防御——服务端正则同样拒绝）", () => {
    expect(downloadUrl("a", "1.0.0", "../evil.zip")).toBe(
      "/dl/a/1.0.0/..%2Fevil.zip",
    );
  });
});
