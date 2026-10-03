<script setup lang="ts">
import { PackageOpen } from "lucide-vue-next";

defineProps<{ title: string; body: string }>();
</script>

<template>
  <div class="empty">
    <span class="empty__icon" aria-hidden="true">
      <PackageOpen :size="26" :stroke-width="1.6" />
    </span>
    <h2 class="empty__title">{{ title }}</h2>
    <p class="empty__body">{{ body }}</p>
  </div>
</template>

<style scoped>
.empty {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 72px 24px;
  text-align: center;
  border: 1px dashed var(--line-strong);
  border-radius: 16px;
  background: color-mix(in srgb, var(--surface) 60%, transparent);
}

.empty__icon {
  display: grid;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 16px;
  color: var(--accent);
  background: color-mix(in srgb, var(--accent) 9%, var(--surface));
  margin-bottom: 6px;
}

.empty__title {
  margin: 0;
  font-size: 17px;
  font-weight: 650;
}

.empty__body {
  margin: 0;
  max-width: 420px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--ink-3);
}
</style>
