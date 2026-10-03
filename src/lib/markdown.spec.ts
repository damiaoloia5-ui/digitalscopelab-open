import { describe, expect, it } from "vitest";

import { markdownExcerpt, renderMarkdown } from "./markdown";

/** Markdown 管线安全与排版契约（ADR-030 §9：html:false = 主消毒层） */
describe("renderMarkdown", () => {
  it("原始 HTML 被转义（<script> 不存活）", () => {
    const html = renderMarkdown("hi <script>alert(1)</script>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });

  it("onerror 内联事件属性被转义", () => {
    const html = renderMarkdown("<img src=x onerror=alert(1)>");
    expect(html).not.toContain("<img");
    expect(html).toContain("&lt;img");
  });

  it("javascript: 链接以纯文本呈现（html:false 下不产生 <a>）", () => {
    const html = renderMarkdown('<a href="javascript:alert(1)">x</a>');
    // 整段被转义为可见文本：不产生任何活标签/属性
    expect(html).not.toContain("<a ");
    expect(html).toContain("&lt;a href=");
    // 自动链接仅对合法 URL 生效，javascript: 不会被 linkify 成 href
    const auto = renderMarkdown("https://example.com");
    expect(auto).toContain('href="https://example.com"');
  });

  it("标题/代码块/列表正常渲染", () => {
    const html = renderMarkdown("# Title\n\n`code`\n\n- item");
    expect(html).toContain("<h1>Title</h1>");
    expect(html).toContain("<code>code</code>");
    expect(html).toContain("<li>item</li>");
  });

  it("自动链接加 noopener 外链属性", () => {
    const html = renderMarkdown("see https://example.com/docs");
    expect(html).toContain('rel="noopener noreferrer"');
    expect(html).toContain('target="_blank"');
  });

  it("输出确定性（两次渲染逐字一致——水合无漂移的前提）", () => {
    const source = "## A\n\npara **bold**\n\n```js\nconst a = 1\n```";
    expect(renderMarkdown(source)).toBe(renderMarkdown(source));
  });
});

describe("markdownExcerpt", () => {
  it("剥除标签并截断", () => {
    const text = markdownExcerpt("# Head\n\n" + "word ".repeat(40), 30);
    expect(text).not.toContain("<");
    expect(text.length).toBeLessThanOrEqual(31);
    expect(text.endsWith("…")).toBe(true);
  });
});
