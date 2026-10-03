import { describe, expect, it } from "vitest";

import en from "./en";
import zh from "./zh";
import { alternatePath, dictionaries, localeOf } from "./index";

/** 词典完备性（铁律 9：UI 框架双语完整对应） */
describe("locales", () => {
  it("zh/en 键集合完全一致", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort());
  });

  it("所有词条非空", () => {
    for (const [key, value] of Object.entries(en)) {
      expect(value.length, `en.${key}`).toBeGreaterThan(0);
    }
    for (const [key, value] of Object.entries(zh)) {
      expect(value.length, `zh.${key}`).toBeGreaterThan(0);
    }
  });

  it("词典装载数量正确", () => {
    expect(Object.keys(dictionaries)).toEqual(["zh", "en"]);
  });
});

describe("localeOf", () => {
  it("en 前缀树识别", () => {
    expect(localeOf("/")).toBe("zh");
    expect(localeOf("/projects/x")).toBe("zh");
    expect(localeOf("/en")).toBe("en");
    expect(localeOf("/en/projects/x")).toBe("en");
  });
});

describe("alternatePath", () => {
  it("语言互跳同位路径", () => {
    expect(alternatePath("/")).toBe("/en");
    expect(alternatePath("/en")).toBe("/");
    expect(alternatePath("/projects/x")).toBe("/en/projects/x");
    expect(alternatePath("/en/projects/x")).toBe("/projects/x");
    expect(alternatePath("/about")).toBe("/en/about");
  });
});
