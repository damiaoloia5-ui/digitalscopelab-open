/**
 * 站点常量（SEO 单一来源；域名 = DOMAIN_PLAN 登记值）。
 */
export const siteConfig = {
  name: "DigitalScope Open",
  nameZh: "开源台",
  url: "https://open.digitalscopelab.com",
  tagline: {
    zh: "自研小工具与实验项目的开源发布台",
    en: "Release hub for my own tools and experiments",
  },
  description: {
    zh: "浏览源码、校验哈希、下载即用——只发布我自己写的小项目，每个包都有 sha256 校验值。",
    en: "Read the source, verify the hash, download and run — small projects written by one author, every package shipped with its sha256.",
  },
} as const;
