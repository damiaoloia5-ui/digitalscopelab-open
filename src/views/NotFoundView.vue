<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import { useOpenHead } from "@/head";
import { localeOf, t } from "@/locales";

const route = useRoute();
const locale = computed(() => localeOf(route.path));

useOpenHead({ title: computed(() => t(locale.value, "notFound")) });

const homePath = computed(() => (locale.value === "en" ? "/en" : "/"));
</script>

<template>
  <div class="nf">
    <p class="nf__code">404</p>
    <h1 class="nf__title">{{ t(locale, "notFound") }}</h1>
    <p class="nf__hint">{{ t(locale, "notFoundHint") }}</p>
    <RouterLink class="nf__home" :to="homePath">{{
      t(locale, "goHome")
    }}</RouterLink>
  </div>
</template>

<style scoped>
.nf {
  display: grid;
  justify-items: center;
  gap: 12px;
  padding: 110px 0;
  text-align: center;
}

.nf__code {
  margin: 0;
  font-size: 56px;
  font-weight: 750;
  letter-spacing: 0.04em;
  background: linear-gradient(135deg, var(--accent), var(--accent-2));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nf__title {
  margin: 0;
  font-size: 19px;
  font-weight: 650;
}

.nf__hint {
  margin: 0;
  font-size: 13.5px;
  color: var(--ink-3);
}

.nf__home {
  margin-top: 10px;
  padding: 10px 24px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition: filter 0.18s ease;
}

.nf__home:hover {
  filter: brightness(1.08);
}
</style>
