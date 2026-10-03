<script setup lang="ts">
import { computed } from "vue";
import { useRoute } from "vue-router";

import { useOpenHead } from "@/head";
import { localeOf, t } from "@/locales";

const route = useRoute();
const locale = computed(() => localeOf(route.path));

useOpenHead({ title: computed(() => t(locale.value, "aboutTitle")) });
</script>

<template>
  <div class="about">
    <h1 class="about__title">{{ t(locale, "aboutTitle") }}</h1>

    <section class="about__card">
      <h2 v-if="locale === 'zh'">下载与安装</h2>
      <h2 v-else>Download &amp; install</h2>
      <p v-if="locale === 'zh'">
        每个版本页面都提供安装包与压缩包两种形态（以实际上架为准），点击即可下载——
        下载地址与本站同源（open.digitalscopelab.com），不经过任何第三方分发。
      </p>
      <p v-else>
        Every release page lists its packages; clicking downloads directly —
        served from the same origin (open.digitalscopelab.com), never a
        third-party mirror.
      </p>
    </section>

    <section class="about__card">
      <h2 v-if="locale === 'zh'">Windows 提示：SmartScreen 警告</h2>
      <h2 v-else>Windows note: the SmartScreen warning</h2>
      <p v-if="locale === 'zh'">
        本站安装包未购买代码签名证书，首次运行可能被 Windows SmartScreen 拦截。
        这是未签名程序的通用提示，不代表文件有问题。继续方式：
      </p>
      <p v-else>
        Packages here are not code-signed, so Windows may show a SmartScreen
        prompt on first run — a generic notice for unsigned binaries, not an
        indication of tampering. To continue:
      </p>
      <ol v-if="locale === 'zh'">
        <li>右键下载的文件 →「属性」；</li>
        <li>勾选「解除锁定」（Unblock）→ 确定；</li>
        <li>重新运行即可。</li>
      </ol>
      <ol v-else>
        <li>Right-click the downloaded file → <em>Properties</em>;</li>
        <li>Check <em>Unblock</em> → OK;</li>
        <li>Run it again.</li>
      </ol>
    </section>

    <section class="about__card">
      <h2 v-if="locale === 'zh'">校验 sha256（推荐）</h2>
      <h2 v-else>Verify the sha256 (recommended)</h2>
      <p v-if="locale === 'zh'">
        每个文件旁都标注了 sha256
        校验值。下载后建议核对，确认传输无损、文件未变：
      </p>
      <p v-else>
        Every file lists its sha256. Verify after downloading to confirm
        integrity:
      </p>
      <pre class="about__cmd"><code># Windows（PowerShell / CMD）
certutil -hashfile &lt;文件名&gt; SHA256

# macOS / Linux
shasum -a 256 &lt;文件名&gt;</code></pre>
    </section>

    <section class="about__card">
      <h2 v-if="locale === 'zh'">关于内容</h2>
      <h2 v-else>About the content</h2>
      <p v-if="locale === 'zh'">
        本站只发布作者本人编写的项目；介绍与源码如有中英文差异，以中文原文为准（不机器翻译）。
        项目按版本归档，历史版本始终可下载。
      </p>
      <p v-else>
        Everything here is written by a single author. When Chinese and English
        descriptions differ, the Chinese original is authoritative (no machine
        translation). Releases are archived per version and stay downloadable.
      </p>
    </section>
  </div>
</template>

<style scoped>
.about {
  max-width: 760px;
  margin: 0 auto;
  display: grid;
  gap: 18px;
}

.about__title {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 750;
  letter-spacing: -0.02em;
}

.about__card {
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  padding: 20px 22px;
  display: grid;
  gap: 10px;
}

.about__card h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
}

.about__card p {
  margin: 0;
  font-size: 14px;
  line-height: 1.75;
  color: var(--ink-2);
}

.about__card ol {
  margin: 0;
  padding-left: 20px;
  font-size: 14px;
  line-height: 1.9;
  color: var(--ink-2);
}

.about__cmd {
  margin: 0;
  padding: 14px 16px;
  border-radius: 10px;
  background: #0d1117;
  border: 1px solid #262b36;
  overflow-x: auto;
}

.about__cmd code {
  font-family: var(--mono);
  font-size: 12.5px;
  line-height: 1.7;
  color: #c9d1d9;
  white-space: pre;
}
</style>
