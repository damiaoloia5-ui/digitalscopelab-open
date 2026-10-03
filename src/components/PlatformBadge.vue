<script setup lang="ts">
import { computed } from "vue";

import { PLATFORM_ORDER } from "@/types";

const props = defineProps<{ platform: string }>();

const known = computed(() =>
  (PLATFORM_ORDER as readonly string[]).includes(props.platform),
);
const label = computed(() => props.platform.toLowerCase());
</script>

<template>
  <span class="pb" :class="{ 'pb--known': known }">{{ label }}</span>
</template>

<style scoped>
.pb {
  display: inline-flex;
  align-items: center;
  padding: 2px 9px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 550;
  letter-spacing: 0.02em;
  border: 1px solid var(--line);
  color: var(--ink-3);
  background: var(--surface-2);
}

.pb--known {
  color: color-mix(in srgb, var(--accent) 78%, var(--ink));
  border-color: color-mix(in srgb, var(--accent) 32%, var(--line));
  background: color-mix(in srgb, var(--accent) 8%, var(--surface));
}
</style>
