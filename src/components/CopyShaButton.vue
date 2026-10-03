<script setup lang="ts">
import { computed, ref } from "vue";

import { Copy, Check } from "lucide-vue-next";

import { t } from "@/locales";
import type { Locale } from "@/types";

const props = defineProps<{ value: string; locale: Locale }>();

const copied = ref(false);

async function copy(): Promise<void> {
  try {
    await navigator.clipboard.writeText(props.value);
    copied.value = true;
    window.setTimeout(() => {
      copied.value = false;
    }, 1600);
  } catch {
    /* 剪贴板不可用（非安全上下文）——静默降级，用户可手动选择文本 */
  }
}

const title = computed(() => t(props.locale, "copySha"));
</script>

<template>
  <button class="sha" type="button" :title="title" @click.prevent.stop="copy">
    <Check v-if="copied" :size="13" />
    <Copy v-else :size="13" />
    <span class="sha__text">{{ copied ? t(locale, "copied") : title }}</span>
  </button>
</template>

<style scoped>
.sha {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--surface);
  color: var(--ink-3);
  font-size: 11.5px;
  cursor: pointer;
  transition: all 0.18s ease;
}

.sha:hover {
  border-color: var(--accent);
  color: var(--accent);
}
</style>
