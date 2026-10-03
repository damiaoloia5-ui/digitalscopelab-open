import { computed, toValue } from "vue";
import type { Ref } from "vue";
import { useHead } from "@unhead/vue";
import { useRoute } from "vue-router";

import { siteConfig } from "@/config/site";
import { localeOf } from "@/locales";

const SITE_URL: string = import.meta.env.VITE_SITE_URL || siteConfig.url;

/** string / ref / getter（vue 的 toValue 统一解包） */
type MaybeGetter<T> = T | Ref<T | undefined> | (() => T | undefined);

/**
 * 全站 SEO 单一入口（对齐 main 仓 head.ts 约定）：
 * 按路由语言输出 title/description、canonical、hreflang（zh-CN/en-US/x-default）。
 * 字段支持 getter（客户端路由切换时保持响应）。
 */
export function useOpenHead(page: {
  title?: MaybeGetter<string>;
  description?: MaybeGetter<string>;
}): void {
  const route = useRoute();
  const locale = computed(() => localeOf(route.path));

  const baseTitle = computed(
    () => `${siteConfig.name} — ${siteConfig.tagline[locale.value]}`,
  );
  const title = computed(() => {
    const value = toValue(page.title);
    return value !== undefined && value.length > 0
      ? `${value} · ${siteConfig.name}`
      : baseTitle.value;
  });
  const description = computed(() => {
    const value = toValue(page.description);
    return value !== undefined && value.length > 0
      ? value
      : siteConfig.description[locale.value];
  });

  const canonical = computed(() => `${SITE_URL}${route.path}`);
  const zhPath = computed(() => {
    if (locale.value === "zh") return route.path;
    return route.path === "/en" ? "/" : route.path.slice(3);
  });
  const enPath = computed(() => {
    if (locale.value === "en") return route.path;
    return route.path === "/" ? "/en" : `/en${route.path}`;
  });

  useHead({
    title,
    htmlAttrs: {
      lang: computed(() => (locale.value === "en" ? "en-US" : "zh-CN")),
    },
    link: [
      { rel: "canonical", href: canonical },
      {
        rel: "alternate",
        hreflang: "zh-CN",
        href: computed(() => `${SITE_URL}${zhPath.value}`),
      },
      {
        rel: "alternate",
        hreflang: "en-US",
        href: computed(() => `${SITE_URL}${enPath.value}`),
      },
      {
        rel: "alternate",
        hreflang: "x-default",
        href: computed(() => `${SITE_URL}${zhPath.value}`),
      },
    ],
    meta: [
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteConfig.name },
    ],
  });
}
