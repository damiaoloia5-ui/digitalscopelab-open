<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { Download, ExternalLink, FileCode2 } from "lucide-vue-next";

import CodePanel from "@/components/CodePanel.vue";
import CopyShaButton from "@/components/CopyShaButton.vue";
import PlatformBadge from "@/components/PlatformBadge.vue";
import { useOpenHead } from "@/head";
import { downloadUrl } from "@/lib/download";
import { formatBytes, formatDate, hueOf, relativeDate } from "@/lib/format";
import { renderMarkdown } from "@/lib/markdown";
import { localeOf, t } from "@/locales";
import { findProject, useProjects } from "@/services/provider";
import type { OpenReleaseView } from "@/types";

const route = useRoute();
const locale = computed(() => localeOf(route.path));

const projects = useProjects();
const project = computed(() =>
  findProject(projects, String(route.params.slug ?? "")),
);

useOpenHead({
  title: () => project.value?.name,
  description: () =>
    project.value !== null
      ? localePreferring(project.value.tagline.zhCN, project.value.tagline.enUS)
      : undefined,
});

/** 内容级 locale 独立：当前语言优先，缺失回退原文（GitHub README 同款语义） */
function localePreferring(zhCN: string, enUS: string): string {
  if (locale.value === "en") return enUS.length > 0 ? enUS : zhCN;
  return zhCN.length > 0 ? zhCN : enUS;
}

const descriptionHtml = computed(() => {
  if (project.value === null) return "";
  return renderMarkdown(
    localePreferring(
      project.value.description.zhCN,
      project.value.description.enUS,
    ),
  );
});

const usingZhFallback = computed(() => {
  if (project.value === null) return false;
  return locale.value === "en" && project.value.description.enUS.length === 0;
});

const changelogHtmlOf = (release: OpenReleaseView): string => {
  const text = localePreferring(
    release.changelog?.zhCN ?? "",
    release.changelog?.enUS ?? "",
  );
  return text.length > 0 ? renderMarkdown(text) : "";
};

/** 主下载：最新 STABLE（无则最新）版本的第一个文件 */
const primary = computed(() => {
  if (project.value === null) return null;
  const releases = project.value.releases;
  const stable =
    releases.find((release) => release.channel === "STABLE") ?? releases[0];
  if (stable === undefined) return null;
  const artifact = stable.artifacts[0];
  if (artifact === undefined) return null;
  return { release: stable, artifact };
});

const selectedPath = ref<string | null>(null);
const selectedFile = computed(() => {
  if (project.value === null) return null;
  const files = project.value.sourceFiles;
  if (files.length === 0) return null;
  return (
    files.find((file) => file.path === selectedPath.value) ?? files[0] ?? null
  );
});

function selectFile(path: string): void {
  selectedPath.value = path;
}

const backPath = computed(() => (locale.value === "en" ? "/en" : "/"));
</script>

<template>
  <div v-if="project !== null" class="project">
    <RouterLink class="project__back" :to="backPath">{{
      t(locale, "backToProjects")
    }}</RouterLink>

    <!-- Hero -->
    <header class="project__hero">
      <span
        class="project__avatar"
        :style="{
          background: `linear-gradient(135deg, hsl(${hueOf(project.name)} 72% 52%), hsl(${(hueOf(project.name) + 40) % 360} 72% 44%))`,
        }"
        aria-hidden="true"
      >
        {{ project.name.slice(0, 1).toUpperCase() }}
      </span>
      <div class="project__heading">
        <h1 class="project__name">{{ project.name }}</h1>
        <p class="project__tagline">
          {{ localePreferring(project.tagline.zhCN, project.tagline.enUS) }}
        </p>
        <div class="project__badges">
          <span
            v-if="primary !== null"
            class="project__badge project__badge--version"
          >
            v{{ primary.release.version }}
          </span>
          <PlatformBadge
            v-for="platform in project.platforms"
            :key="platform"
            :platform="platform"
          />
          <span class="project__badge">{{ project.license }}</span>
          <span class="project__badge project__badge--muted">
            {{ project.totalDownloads }} {{ t(locale, "downloadsLabel") }}
          </span>
          <span class="project__badge project__badge--muted">
            {{ t(locale, "updatedLabel") }}
            {{ relativeDate(project.updatedAt, locale) }}
          </span>
        </div>
      </div>

      <div class="project__cta">
        <a
          v-if="primary !== null"
          class="project__download"
          :href="
            downloadUrl(
              project.slug,
              primary.release.version,
              primary.artifact.filename,
            )
          "
        >
          <Download :size="15" />
          {{ t(locale, "download") }} · {{ primary.artifact.filename }}
          <small>{{ formatBytes(primary.artifact.size) }}</small>
        </a>
        <a
          v-if="project.repoUrl !== null"
          class="project__repo"
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <ExternalLink :size="14" />
          Repository
        </a>
      </div>
    </header>

    <!-- 介绍 -->
    <section class="project__section">
      <!-- eslint-disable-next-line vue/no-v-html -- markdown-it html:false 转义原始 HTML，安全边界见 lib/markdown.ts -->
      <div class="markdown" v-html="descriptionHtml" />
      <p v-if="usingZhFallback" class="project__fallback-note">
        {{ t(locale, "enNotProvided") }}
      </p>
    </section>

    <!-- 源码 -->
    <section v-if="project.sourceFiles.length > 0" class="project__section">
      <h2 class="project__section-title">
        <FileCode2 :size="16" /> {{ t(locale, "sourceSection") }}
      </h2>
      <div class="project__source">
        <nav class="project__files" aria-label="source files">
          <button
            v-for="file in project.sourceFiles"
            :key="file.path"
            class="project__file"
            :class="{
              'project__file--active': selectedFile?.path === file.path,
            }"
            type="button"
            @click="selectFile(file.path)"
          >
            {{ file.path }}
          </button>
        </nav>
        <div class="project__code">
          <CodePanel v-if="selectedFile !== null" :file="selectedFile" />
        </div>
      </div>
    </section>

    <!-- 版本与下载 -->
    <section class="project__section">
      <h2 class="project__section-title">{{ t(locale, "releasesSection") }}</h2>
      <p v-if="project.releases.length === 0" class="project__muted">
        {{ t(locale, "noReleases") }}
      </p>

      <article
        v-for="release in project.releases"
        :key="release.version"
        class="release"
      >
        <header class="release__head">
          <span class="release__version">v{{ release.version }}</span>
          <span
            class="release__channel"
            :class="release.channel === 'BETA' ? 'release__channel--beta' : ''"
          >
            {{
              release.channel === "BETA"
                ? t(locale, "betaChannel")
                : t(locale, "stableChannel")
            }}
          </span>
          <span class="release__date">
            {{
              release.publishedAt !== null
                ? formatDate(release.publishedAt)
                : ""
            }}
          </span>
        </header>

        <div
          v-if="changelogHtmlOf(release)"
          class="release__changelog markdown"
        >
          <p class="release__changelog-label">
            {{ t(locale, "changelogLabel") }}
          </p>
          <!-- eslint-disable-next-line vue/no-v-html -- changelog 走与介绍相同的 html:false 管线 -->
          <div v-html="changelogHtmlOf(release)" />
        </div>

        <ul class="release__artifacts">
          <li
            v-for="artifact in release.artifacts"
            :key="artifact.filename"
            class="artifact"
          >
            <div class="artifact__main">
              <span class="artifact__name">{{ artifact.filename }}</span>
              <span class="artifact__meta">
                {{ formatBytes(artifact.size) }}
                <template v-if="artifact.platform !== null">
                  · {{ artifact.platform }}</template
                >
              </span>
              <span class="artifact__sha">
                sha256&nbsp;{{ artifact.sha256 }}
              </span>
            </div>
            <div class="artifact__actions">
              <CopyShaButton :value="artifact.sha256" :locale="locale" />
              <a
                class="artifact__download"
                :href="
                  downloadUrl(project.slug, release.version, artifact.filename)
                "
              >
                <Download :size="13" />
                {{ t(locale, "download") }}
              </a>
            </div>
          </li>
        </ul>
      </article>
    </section>
  </div>

  <div v-else class="project__missing">
    <h1 class="project__missing-title">404</h1>
    <p class="project__muted">{{ t(locale, "notFoundHint") }}</p>
    <RouterLink class="project__back" :to="backPath">{{
      t(locale, "goHome")
    }}</RouterLink>
  </div>
</template>

<style scoped>
.project {
  display: grid;
  gap: 30px;
}

.project__back {
  justify-self: start;
  font-size: 13px;
  color: var(--ink-3);
  text-decoration: none;
  transition: color 0.18s ease;
}

.project__back:hover {
  color: var(--accent);
}

.project__hero {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 20px;
  padding: 26px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background:
    radial-gradient(
      600px 200px at 10% 0%,
      color-mix(in srgb, var(--accent) 7%, transparent),
      transparent
    ),
    var(--surface);
}

.project__avatar {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 18px;
  color: #fff;
  font-size: 28px;
  font-weight: 750;
  text-shadow: 0 2px 6px rgb(0 0 0 / 28%);
  box-shadow: 0 8px 24px color-mix(in srgb, var(--accent) 30%, transparent);
}

.project__heading {
  min-width: 0;
}

.project__name {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.project__tagline {
  margin: 0 0 12px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--ink-2);
}

.project__badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.project__badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 999px;
  border: 1px solid var(--line);
  font-size: 11.5px;
  color: var(--ink-2);
  background: var(--surface-2);
}

.project__badge--version {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--line));
  color: var(--accent);
  font-weight: 650;
}

.project__badge--muted {
  color: var(--ink-3);
}

.project__cta {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.project__download {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 12px 22px;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  color: #fff;
  font-size: 14.5px;
  font-weight: 600;
  text-decoration: none;
  box-shadow: 0 6px 22px color-mix(in srgb, var(--accent) 38%, transparent);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.project__download:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 30px color-mix(in srgb, var(--accent) 48%, transparent);
}

.project__download small {
  font-weight: 400;
  opacity: 0.85;
  font-size: 12px;
}

.project__repo {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 10px 18px;
  border-radius: 12px;
  border: 1px solid var(--line-strong);
  color: var(--ink-2);
  font-size: 13.5px;
  text-decoration: none;
  transition: all 0.18s ease;
}

.project__repo:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.project__section {
  display: grid;
  gap: 16px;
}

.project__section-title {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 650;
  letter-spacing: -0.01em;
}

.project__source {
  display: grid;
  grid-template-columns: 230px 1fr;
  gap: 14px;
  align-items: start;
}

.project__files {
  display: grid;
  gap: 2px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  padding: 8px;
  max-height: 520px;
  overflow-y: auto;
}

.project__file {
  text-align: left;
  padding: 7px 10px;
  border: none;
  border-radius: 8px;
  background: transparent;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--ink-2);
  cursor: pointer;
  transition: all 0.15s ease;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.project__file:hover {
  background: var(--surface-2);
  color: var(--ink);
}

.project__file--active {
  background: color-mix(in srgb, var(--accent) 12%, var(--surface));
  color: var(--accent);
  font-weight: 550;
}

.project__fallback-note {
  margin: 8px 0 0;
  padding: 8px 12px;
  border-radius: 8px;
  border: 1px dashed var(--line-strong);
  font-size: 12.5px;
  color: var(--ink-3);
}

.project__muted {
  margin: 0;
  color: var(--ink-3);
  font-size: 13.5px;
}

.release {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  padding: 18px;
  display: grid;
  gap: 12px;
}

.release__head {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

.release__version {
  font-family: var(--mono);
  font-size: 15px;
  font-weight: 700;
}

.release__channel {
  padding: 1px 10px;
  border-radius: 999px;
  font-size: 11px;
  border: 1px solid color-mix(in srgb, #1f7a4d 45%, var(--line));
  color: #1f7a4d;
  background: #eef9f2;
}

.release__channel--beta {
  border-color: color-mix(in srgb, #b8860b 45%, var(--line));
  color: #9a6b00;
  background: #fdf6e7;
}

.release__date {
  margin-left: auto;
  font-size: 12px;
  color: var(--ink-3);
  font-variant-numeric: tabular-nums;
}

.release__changelog-label {
  margin: 0 0 6px;
  font-size: 11px;
  font-weight: 650;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--ink-3);
}

.release__artifacts {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 8px;
}

.artifact {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
  padding: 11px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface-2);
  transition: border-color 0.18s ease;
}

.artifact:hover {
  border-color: color-mix(in srgb, var(--accent) 40%, var(--line));
}

.artifact__main {
  display: grid;
  gap: 3px;
  min-width: 0;
}

.artifact__name {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 550;
  word-break: break-all;
}

.artifact__meta {
  font-size: 12px;
  color: var(--ink-3);
}

.artifact__sha {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-3);
  word-break: break-all;
}

.artifact__actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.artifact__download {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 16px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.18s ease;
}

.artifact__download:hover {
  filter: brightness(1.08);
}

.project__missing {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 80px 0;
}

.project__missing-title {
  margin: 0;
  font-size: 44px;
  font-weight: 750;
  color: var(--ink-3);
}

@media (max-width: 860px) {
  .project__source {
    grid-template-columns: 1fr;
  }

  .project__files {
    max-height: 200px;
  }
}
</style>
