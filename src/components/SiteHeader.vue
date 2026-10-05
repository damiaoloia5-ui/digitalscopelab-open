<script setup lang="ts">
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import { PackageOpen } from "lucide-vue-next";

import { siteConfig } from "@/config/site";
import { ecosystemHomeUrl } from "@/config/eco-urls";
import { localeOf } from "@/locales";

const route = useRoute();
const locale = computed(() => localeOf(route.path));

const projectsHref = computed(() => (locale.value === "en" ? "/en" : "/"));
const aboutHref = computed(() =>
  locale.value === "en" ? "/en/about" : "/about",
);
const langHref = computed(() => {
  if (locale.value === "en")
    return route.path === "/en" ? "/" : route.path.slice(3);
  return route.path === "/" ? "/en" : `/en${route.path}`;
});
const langLabel = computed(() => (locale.value === "en" ? "中文" : "English"));
</script>

<template>
  <header class="header">
    <div class="header__inner">
      <RouterLink class="header__brand" :to="projectsHref">
        <span class="header__logo" aria-hidden="true">
          <PackageOpen :size="18" :stroke-width="2" />
        </span>
        <span class="header__name">{{ siteConfig.name }}</span>
        <span class="header__name-zh">开源台</span>
      </RouterLink>

      <nav class="header__nav" aria-label="site">
        <RouterLink class="header__link" :to="projectsHref">
          {{ locale === "en" ? "Projects" : "项目" }}
        </RouterLink>
        <RouterLink class="header__link" :to="aboutHref">
          {{ locale === "en" ? "Download Help" : "下载帮助" }}
        </RouterLink>
        <a
          class="header__link header__link--eco"
          :href="ecosystemHomeUrl()"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ locale === "en" ? "Ecosystem" : "生态" }}
        </a>
        <RouterLink class="header__lang" :to="langHref">{{
          langLabel
        }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 20;
  backdrop-filter: blur(12px);
  background: color-mix(in srgb, var(--bg) 82%, transparent);
  border-bottom: 1px solid var(--line);
}

.header__inner {
  width: min(1080px, 100% - 48px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 60px;
}

.header__brand {
  display: flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  color: var(--ink);
}

.header__logo {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  color: #fff;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  box-shadow: 0 2px 10px color-mix(in srgb, var(--accent) 40%, transparent);
}

.header__name {
  font-weight: 700;
  font-size: 15px;
  letter-spacing: -0.01em;
}

.header__name-zh {
  font-size: 12px;
  color: var(--ink-3);
  border-left: 1px solid var(--line);
  padding-left: 9px;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 6px;
}

.header__link {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 13.5px;
  color: var(--ink-2);
  text-decoration: none;
  transition:
    color 0.18s ease,
    background-color 0.18s ease;
}

.header__link:hover {
  color: var(--ink);
  background: var(--surface-2);
}

.header__link.router-link-active:not(.header__link--eco) {
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
}

.header__lang {
  margin-left: 6px;
  padding: 5px 12px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--ink-2);
  text-decoration: none;
  transition: all 0.18s ease;
}

.header__lang:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* W1-C9：≤640px 头部换行收纳（320/375 实测 header__nav min-content 384px
   撑破视口 +64px）——品牌行与导航行自然换行，不做抽屉（仅三链接一语言钮）；
   语言钮触控高度顺带到 40px 档 */
@media (max-width: 640px) {
  .header__inner {
    flex-wrap: wrap;
    height: auto;
    padding-block: 10px;
    row-gap: 8px;
    width: min(1080px, 100% - 32px);
  }

  .header__nav {
    flex-wrap: wrap;
    gap: 4px;
  }

  .header__link {
    padding: 8px 10px;
    font-size: 13px;
  }

  .header__lang {
    padding: 8px 12px;
  }
}
</style>
