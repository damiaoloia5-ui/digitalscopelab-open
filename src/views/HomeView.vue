<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";

import EmptyState from "@/components/EmptyState.vue";
import ProjectCard from "@/components/ProjectCard.vue";
import { useOpenHead } from "@/head";
import { localeOf, t } from "@/locales";
import { useProjects } from "@/services/provider";
import { siteConfig } from "@/config/site";

const route = useRoute();
const locale = computed(() => localeOf(route.path));

useOpenHead({});

const projects = useProjects();

const search = ref("");

/** 全部标签（出现频次降序，取前 10） */
const allTags = computed(() => {
  const counts = new Map<string, number>();
  for (const project of projects) {
    for (const tag of project.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([tag]) => tag);
});

const activeTag = ref<string | null>(null);

const filtered = computed(() => {
  const keyword = search.value.trim().toLowerCase();
  return projects.filter((project) => {
    if (activeTag.value !== null && !project.tags.includes(activeTag.value))
      return false;
    if (keyword.length === 0) return true;
    return (
      project.name.toLowerCase().includes(keyword) ||
      project.slug.includes(keyword) ||
      project.tags.some((tag) => tag.toLowerCase().includes(keyword))
    );
  });
});

const featured = computed(() =>
  filtered.value.filter((project) => project.featured),
);
const rest = computed(() =>
  filtered.value.filter((project) => !project.featured),
);
</script>

<template>
  <div class="home">
    <section class="home__hero">
      <p class="home__hero-kicker">{{ siteConfig.name }}</p>
      <h1 class="home__hero-title">{{ t(locale, "heroTitle") }}</h1>
      <p class="home__hero-sub">{{ t(locale, "heroSub") }}</p>

      <div class="home__controls">
        <input
          v-model="search"
          class="home__search"
          type="search"
          :placeholder="t(locale, 'searchPlaceholder')"
          :aria-label="t(locale, 'searchPlaceholder')"
        />
      </div>

      <div
        v-if="allTags.length > 0"
        class="home__tags"
        role="group"
        aria-label="tags"
      >
        <button
          class="home__tag"
          :class="{ 'home__tag--active': activeTag === null }"
          type="button"
          @click="activeTag = null"
        >
          {{ t(locale, "filterAll") }}
        </button>
        <button
          v-for="tag in allTags"
          :key="tag"
          class="home__tag"
          :class="{ 'home__tag--active': activeTag === tag }"
          type="button"
          @click="activeTag = activeTag === tag ? null : tag"
        >
          #{{ tag }}
        </button>
      </div>
    </section>

    <EmptyState
      v-if="projects.length === 0"
      :title="t(locale, 'emptyTitle')"
      :body="t(locale, 'emptyBody')"
    />

    <template v-else>
      <div v-if="featured.length > 0" class="home__grid">
        <ProjectCard
          v-for="project in featured"
          :key="project.slug"
          :project="project"
          :locale="locale"
        />
      </div>
      <div
        v-if="rest.length > 0"
        class="home__grid"
        :class="{ 'home__grid--after': featured.length > 0 }"
      >
        <ProjectCard
          v-for="project in rest"
          :key="project.slug"
          :project="project"
          :locale="locale"
        />
      </div>
      <p v-if="filtered.length === 0" class="home__no-match">
        {{ locale === "en" ? "No project matches." : "没有匹配的项目。" }}
      </p>
    </template>
  </div>
</template>

<style scoped>
.home {
  display: grid;
  gap: 28px;
}

.home__hero {
  display: grid;
  gap: 14px;
  text-align: center;
  padding: 26px 0 6px;
}

.home__hero-kicker {
  margin: 0;
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--accent);
}

.home__hero-title {
  margin: 0;
  font-size: clamp(28px, 5vw, 42px);
  font-weight: 750;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.home__hero-sub {
  margin: 0 auto;
  max-width: 560px;
  font-size: 15px;
  line-height: 1.75;
  color: var(--ink-2);
}

.home__controls {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

.home__search {
  width: min(420px, 100%);
  padding: 11px 18px;
  border: 1px solid var(--line-strong);
  border-radius: 999px;
  background: var(--surface);
  font-size: 14px;
  color: var(--ink);
  transition:
    border-color 0.18s ease,
    box-shadow 0.18s ease;
}

.home__search:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent) 16%, transparent);
}

.home__tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.home__tag {
  padding: 5px 14px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  font-size: 12.5px;
  color: var(--ink-2);
  cursor: pointer;
  transition: all 0.18s ease;
}

.home__tag:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.home__tag--active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
  color: var(--accent);
  font-weight: 550;
}

.home__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.home__grid--after {
  margin-top: 4px;
}

.home__no-match {
  margin: 0;
  text-align: center;
  color: var(--ink-3);
  font-size: 13.5px;
  padding: 30px 0;
}
</style>
