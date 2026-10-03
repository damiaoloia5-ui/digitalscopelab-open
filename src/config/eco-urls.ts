/**
 * 生态外链（生产域名 = DOMAIN_PLAN 登记值）。
 * 本地评审：页面运行在 localhost 时映射到本地评审端口（与 main 仓 eco-local 同约定，
 * 端口表见 DEPLOYMENT_TOPOLOGY §2 / QA 拓扑）——生产访问零变化。
 */
import type { Locale } from "@/types";

const ECO_LINKS = {
  main: { url: "https://digitalscopelab.com", localPort: 3500 },
  tools: { url: "https://tools.digitalscopelab.com", localPort: 5176 },
  blog: { url: "https://blog.digitalscopelab.com", localPort: 3400 },
} as const;

function isLocal(): boolean {
  return typeof window !== "undefined"
    ? window.location.hostname === "localhost" ||
        window.location.hostname === "127.0.0.1"
    : false;
}

function ecoUrl(key: keyof typeof ECO_LINKS): string {
  const link = ECO_LINKS[key];
  if (!isLocal()) return link.url;
  return `http://localhost:${link.localPort}`;
}

export function ecosystemHomeUrl(): string {
  return ecoUrl("main");
}

export function ecosystemToolsUrl(): string {
  return ecoUrl("tools");
}

/** 语言切换时携带的回跳（生态主站按需使用） */
export function ecosystemBlogUrl(locale: Locale): string {
  return locale === "en" ? `${ecoUrl("blog")}/en` : ecoUrl("blog");
}
