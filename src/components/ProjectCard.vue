<script setup lang="ts">
import { computed } from "vue";

import { hueOf, relativeDate } from "@/lib/format";
import { t } from "@/locales";
import type { Locale, OpenProjectView } from "@/types";
import PlatformBadge from "@/components/PlatformBadge.vue";

const props = defineProps<{
  project: OpenProjectView;
  locale: Locale;
}>();

/** 内容级 locale 独立：enUS 为空则回退中文原文（不假翻译） */
const tagline = computed(() => {
  const { tagline: value } = props.project;
  return props.locale === "en" && value.enUS.length > 0
    ? value.enUS
    : value.zhCN;
});

const latest = computed(() => props.project.releases[0] ?? null);
const detailPath = computed(() =>
  props.locale === "en"
    ? `/en/projects/${props.project.slug}`
    : `/projects/${props.project.slug}`,
);
</script>

<template>
  <article class="card">
    <div class="card__head">
      <span
        class="card__avatar"
        :style="{
          background: `linear-gradient(135deg, hsl(${hueOf(project.name)} 72% 52%), hsl(${(hueOf(project.name) + 40) % 360} 72% 44%))`,
        }"
        aria-hidden="true"
      >
        {{ project.name.slice(0, 1).toUpperCase() }}
      </span>
      <div class="card__title">
        <h3 class="card__name">{{ project.name }}</h3>
        <p class="card__meta">
          <span v-if="latest !== null">v{{ latest.version }}</span>
          <span class="card__dot">·</span>
          <span
            >{{ project.totalDownloads }}
            {{ t(locale, "downloadsLabel") }}</span
          >
          <span class="card__dot">·</span>
          <span
            >{{ t(locale, "updatedLabel") }}
            {{ relativeDate(project.updatedAt, locale) }}</span
          >
        </p>
      </div>
    </div>

    <p class="card__tagline">{{ tagline }}</p>

    <div class="card__foot">
      <div class="card__badges">
        <PlatformBadge
          v-for="platform in project.platforms.slice(0, 4)"
          :key="platform"
          :platform="platform"
        />
        <span
          v-for="tag in project.tags.slice(0, 2)"
          :key="tag"
          class="card__tag"
          >#{{ tag }}</span
        >
      </div>
    </div>

    <!-- 整卡可点（stretched link）：唯一交互入口，无嵌套链接 -->
    <RouterLink class="card__link" :to="detailPath">
      <span class="visually-hidden">{{ project.name }}</span>
    </RouterLink>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  transition:
    border-color 0.22s ease,
    box-shadow 0.22s ease,
    transform 0.22s ease;
}

.card::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: 15px;
  pointer-events: none;
  opacity: 0;
  box-shadow: 0 6px 30px color-mix(in srgb, var(--accent) 22%, transparent);
  transition: opacity 0.28s ease;
}

.card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--accent) 45%, var(--line));
}

.card:hover::after {
  opacity: 1;
}

.card__link {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  z-index: 1;
}

.card__head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.card__avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  text-shadow: 0 1px 2px rgb(0 0 0 / 25%);
}

.card__title {
  min-width: 0;
}

.card__name {
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.card__meta {
  margin: 3px 0 0;
  font-size: 12px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}

.card__dot {
  margin: 0 5px;
  opacity: 0.6;
}

.card__tagline {
  margin: 0;
  font-size: 13.5px;
  line-height: 1.6;
  color: var(--ink-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card__foot {
  margin-top: auto;
}

.card__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.card__tag {
  font-size: 11px;
  color: var(--ink-3);
  padding: 2px 8px;
  border-radius: 999px;
  background: var(--surface-2);
}
</style>
