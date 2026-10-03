<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import {
  ecosystemBlogUrl,
  ecosystemHomeUrl,
  ecosystemToolsUrl,
} from "@/config/eco-urls";
import { localeOf, t } from "@/locales";

const route = useRoute();
const locale = computed(() => localeOf(route.path));
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <p class="footer__note">
        {{ t(locale, "footerNote") }}
        <a :href="ecosystemHomeUrl()" target="_blank" rel="noopener noreferrer"
          >Main</a
        >
        ·
        <a :href="ecosystemToolsUrl()" target="_blank" rel="noopener noreferrer"
          >Tools</a
        >
        ·
        <a
          :href="ecosystemBlogUrl(locale)"
          target="_blank"
          rel="noopener noreferrer"
          >Blog</a
        >
      </p>
      <p class="footer__copy">© DigitalScopeLab · open.digitalscopelab.com</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 1px solid var(--line);
  background: var(--surface);
}

.footer__inner {
  width: min(1080px, 100% - 48px);
  margin: 0 auto;
  padding: 26px 0 34px;
  display: grid;
  gap: 6px;
}

.footer__note {
  margin: 0;
  font-size: 12.5px;
  color: var(--ink-3);
}

.footer__note a {
  color: var(--ink-2);
  text-decoration: none;
  border-bottom: 1px dashed var(--line-strong);
}

.footer__note a:hover {
  color: var(--accent);
}

.footer__copy {
  margin: 0;
  font-size: 11.5px;
  color: var(--ink-3);
  opacity: 0.75;
}
</style>
