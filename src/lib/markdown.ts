import MarkdownIt from "markdown-it";

/**
 * Markdown 渲染管线（ADR-030 §6）：
 * - html:false —— 原始 HTML 一律转义（内容虽来自自有 CMS，仍以"不可信"处理；
 *   这是 v-html 前的主消毒层，浏览器端无二次执行面）；
 * - linkify / typographer —— 自动链接与排版优化；
 * - 确定性输出（无随机 id/插件），SSG 与客户端水合两侧一致。
 */
const md: MarkdownIt = new MarkdownIt({
  html: false,
  linkify: true,
  typographer: true,
});

/** 外链一律新窗 + noopener（站内内容只有外链） */
const defaultLinkOpen =
  md.renderer.rules.link_open ??
  ((tokens, idx, options, _env, self) =>
    self.renderToken(tokens, idx, options));

md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
  const token = tokens[idx];
  if (token !== undefined) {
    token.attrSet("target", "_blank");
    token.attrSet("rel", "noopener noreferrer");
  }
  return defaultLinkOpen(tokens, idx, options, env, self);
};

export function renderMarkdown(source: string): string {
  return md.render(source);
}

/** 纯文本摘要（卡片/列表用；剥掉全部标签） */
export function markdownExcerpt(source: string, maxLength = 120): string {
  const plain = md.render(source).replace(/<[^>]+>/g, "");
  return plain.length > maxLength ? `${plain.slice(0, maxLength)}…` : plain;
}
