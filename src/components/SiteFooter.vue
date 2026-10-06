<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import {
  ecoFooterGroups,
  ecoFooterHref,
  ecoFooterLabel,
} from "@/config/eco-footer";
import { localeOf, t } from "@/locales";

const route = useRoute();
const locale = computed(() => localeOf(route.path));
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <!-- W1.1/Task B：统一生态 Footer（契约镜像四分组；跨站跳转统一新标签） -->
      <nav
        class="footer__eco"
        :aria-label="locale === 'en' ? 'Ecosystem' : '生态'"
      >
        <span
          v-for="group in ecoFooterGroups"
          :key="group.id"
          class="footer__eco-group"
        >
          <span class="footer__eco-label">{{
            ecoFooterLabel(group, locale)
          }}</span>
          <a
            v-for="link in group.links"
            :key="link.id"
            :href="ecoFooterHref(link.url)"
            target="_blank"
            rel="noopener noreferrer"
            >{{ ecoFooterLabel(link, locale) }}</a
          >
        </span>
      </nav>
      <p class="footer__note">{{ t(locale, "footerNote") }}</p>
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
  gap: 8px;
}

/* W1.1/Task B：生态分组行（行内换行） */
.footer__eco {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 22px;
  font-size: 13px;
  padding-bottom: 10px;
  border-bottom: 1px solid var(--line);
}

.footer__eco-group {
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}

.footer__eco-label {
  font-size: 12px;
  color: var(--ink-3);
  opacity: 0.8;
}

.footer__eco a {
  color: var(--ink-2);
  text-decoration: none;
}

.footer__eco a:hover {
  color: var(--accent);
}

.footer__note {
  margin: 0;
  font-size: 12.5px;
  color: var(--ink-3);
}

.footer__copy {
  margin: 0;
  font-size: 11.5px;
  color: var(--ink-3);
  opacity: 0.75;
}
</style>
