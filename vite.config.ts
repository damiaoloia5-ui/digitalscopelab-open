import { fileURLToPath, URL } from "node:url";

import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vitest/config";

/**
 * DigitalScope Open（开源台，ADR-030）：
 * - vite-ssg 纯静态双语站（架构对齐 main 仓）；
 * - dev/本地评审：/dl/* 代理到本机 api-server（下载同源相对路径，生产由
 *   nginx 70-open.conf 的 /dl/ 反代承接——零代码分支）。
 */
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    port: 5177,
    proxy: {
      "/dl": {
        target: "http://127.0.0.1:3000",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/dl/, "/api/v1/open/dl"),
      },
    },
  },
  test: {
    environment: "happy-dom",
    include: ["src/**/*.spec.ts"],
  },
});
