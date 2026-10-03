import { computed } from "vue";
import { useRoute } from "vue-router";

import en from "./en";
import zh from "./zh";
import type { Locale } from "@/types";

/**
 * 路由树式双语（对齐 main 仓约定）：
 * zh 无前缀（默认），en 挂 /en 前缀；词典 t() + 语言路径互跳。
 */

export const dictionaries: Record<Locale, Record<string, string>> = { zh, en };

export function localeOf(path: string): Locale {
  return path === "/en" || path.startsWith("/en/") ? "en" : "zh";
}

/** 对侧语言的同位路径（语言切换器目标） */
export function alternatePath(path: string): string {
  const isEn = path === "/en" || path.startsWith("/en/");
  if (isEn) {
    const rest = path.slice(3);
    return rest.length === 0 ? "/" : rest;
  }
  return path === "/" ? "/en" : `/en${path}`;
}

export function t(locale: Locale, key: keyof typeof zh): string {
  return dictionaries[locale][key] ?? zh[key];
}

/** 组合式封装（组件内响应当前路由语言） */
export function useLocale() {
  const route = useRoute();
  const locale = computed<Locale>(() => localeOf(route.path));
  const translate = (key: keyof typeof zh) => t(locale.value, key);
  return { locale, t: translate, alternatePath };
}
