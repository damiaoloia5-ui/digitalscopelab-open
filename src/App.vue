<script setup lang="ts">
import SiteFooter from "@/components/SiteFooter.vue";
import SiteHeader from "@/components/SiteHeader.vue";
</script>

<template>
  <div class="app">
    <div class="app__bg" aria-hidden="true">
      <span class="app__blob app__blob--a"></span>
      <span class="app__blob app__blob--b"></span>
    </div>
    <SiteHeader />
    <main class="app__main">
      <RouterView />
    </main>
    <SiteFooter />
  </div>
</template>

<style>
/* 全局骨架在 styles/main.css；此处仅布局壳 */
.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

.app__bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
}

.app__main {
  flex: 1;
  width: min(1080px, 100% - 48px);
  margin: 0 auto;
  padding: 40px 0 72px;
}
</style>
