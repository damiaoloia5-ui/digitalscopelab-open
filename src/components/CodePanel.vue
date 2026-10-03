<script setup lang="ts">
import { onMounted, ref, watch } from "vue";

import type { OpenSourceFileView } from "@/types";

/**
 * 代码面板（渐进增强，ADR-030 §6）：
 * - 首屏/SSG/降级：纯文本 <pre>（SEO 拿到源码文本，无 JS 也可读）；
 * - 挂载后：Shiki 高亮替换（确定性输出，同版本同主题两侧一致）；
 * - 切换文件时重新高亮（watch——onMounted 只跑一次，复查修复）；
 * - 未知语言回退 plaintext。
 */
const props = defineProps<{ file: OpenSourceFileView }>();

const html = ref<string | null>(null);

const SHIKI_LANGS = [
  "typescript",
  "javascript",
  "python",
  "java",
  "go",
  "rust",
  "c",
  "cpp",
  "csharp",
  "shellscript",
  "powershell",
  "sql",
  "json",
  "yaml",
  "markdown",
  "html",
  "css",
] as const;

function resolveLang(language: string): string {
  const normalized = language.toLowerCase();
  if ((SHIKI_LANGS as readonly string[]).includes(normalized))
    return normalized;
  if (normalized === "bash" || normalized === "sh" || normalized === "shell")
    return "shellscript";
  if (normalized === "js") return "javascript";
  if (normalized === "ts") return "typescript";
  if (normalized === "py") return "python";
  return "plaintext";
}

/** 高亮器单例（懒加载；语言按需装载并缓存） */
let highlighterPromise: Promise<import("shiki").Highlighter> | null = null;

async function ensureHighlighter(
  lang: string,
): Promise<import("shiki").Highlighter> {
  highlighterPromise ??= import("shiki").then(({ createHighlighter }) =>
    createHighlighter({
      themes: ["github-dark-default"],
      langs: [lang],
    }),
  );
  const highlighter = await highlighterPromise;
  if (!highlighter.getLoadedLanguages().includes(lang)) {
    await highlighter.loadLanguage(
      lang as Parameters<typeof highlighter.loadLanguage>[0],
    );
  }
  return highlighter;
}

async function highlight(): Promise<void> {
  html.value = null;
  try {
    const lang = resolveLang(props.file.language);
    const highlighter = await ensureHighlighter(lang);
    html.value = highlighter.codeToHtml(props.file.content, {
      lang,
      theme: "github-dark-default",
    });
  } catch {
    /* 高亮失败保持纯文本——内容始终可读 */
  }
}

onMounted(() => void highlight());
watch(
  () => props.file.path,
  () => void highlight(),
);
</script>

<template>
  <figure class="code">
    <figcaption class="code__caption">
      <span class="code__path">{{ file.path }}</span>
      <span class="code__lang">{{ file.language }}</span>
    </figcaption>
    <!-- v-html 内容为 Shiki 本地生成（无用户可控 HTML 注入面：markdown 管线 html:false，此处为高亮 span） -->
    <!-- eslint-disable-next-line vue/no-v-html -->
    <div v-if="html !== null" class="code__body" v-html="html" />
    <pre v-else class="code__plain"><code>{{ file.content }}</code></pre>
  </figure>
</template>

<style scoped>
.code {
  margin: 0;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid #262b36;
  background: #0d1117;
}

.code__caption {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 14px;
  background: #161b22;
  border-bottom: 1px solid #262b36;
}

.code__path {
  font-family: var(--mono);
  font-size: 12px;
  color: #c9d1d9;
}

.code__lang {
  font-size: 10.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #8b949e;
}

.code__body :deep(pre) {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 12.5px;
  line-height: 1.65;
}

.code__body :deep(code) {
  font-family: inherit;
  background: transparent;
  padding: 0;
}

.code__plain {
  margin: 0;
  padding: 16px 18px;
  overflow-x: auto;
  color: #c9d1d9;
}

.code__plain code {
  font-family: var(--mono);
  font-size: 12.5px;
  line-height: 1.65;
  white-space: pre;
}
</style>
