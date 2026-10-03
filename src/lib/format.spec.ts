import { describe, expect, it } from "vitest";

import { formatBytes, hueOf, relativeDate, shortSha } from "./format";

describe("formatBytes", () => {
  it("分档人性化", () => {
    expect(formatBytes(0)).toBe("0 B");
    expect(formatBytes(2048)).toBe("2 KB");
    expect(formatBytes(5 * 1024 * 1024)).toBe("5.0 MB");
    expect(formatBytes(1.5 * 1024 * 1024 * 1024)).toBe("1.50 GB");
  });

  it("非法输入给占位符", () => {
    expect(formatBytes(Number.NaN)).toBe("—");
  });
});

describe("relativeDate", () => {
  const now = new Date("2026-10-03T12:00:00Z");

  it("今天/昨天/天/周", () => {
    expect(relativeDate("2026-10-03T10:00:00Z", "zh", now)).toBe("今天");
    expect(relativeDate("2026-10-02T10:00:00Z", "zh", now)).toBe("昨天");
    expect(relativeDate("2026-09-28T10:00:00Z", "zh", now)).toBe("5 天前");
    expect(relativeDate("2026-09-28T10:00:00Z", "en", now)).toBe("5 days ago");
  });

  it("远期回退日期格式", () => {
    expect(relativeDate("2026-01-01T00:00:00Z", "zh", now)).toBe("2026-01-01");
  });
});

describe("hueOf", () => {
  it("同名同色（稳定），范围 0-360", () => {
    expect(hueOf("demo")).toBe(hueOf("demo"));
    expect(hueOf("A")).toBeGreaterThanOrEqual(0);
    expect(hueOf("A")).toBeLessThan(360);
  });
});

describe("shortSha", () => {
  it("取前 12 位", () => {
    expect(shortSha("a".repeat(64))).toBe("a".repeat(12));
  });
});
