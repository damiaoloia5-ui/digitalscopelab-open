/**
 * Post-build sitemap generator（对齐 main 仓同款）：
 * 从 dist/ 已预渲染的 HTML 文件推导 URL（单一事实源，无路由清单重复），
 * 覆盖 zh 与 /en 双语树；排除 404。
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const distDir = path.join(root, "dist");
const siteUrl = process.env.VITE_SITE_URL ?? "https://open.digitalscopelab.com";

async function collectHtmlFiles(dir, base = "") {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...(await collectHtmlFiles(path.join(dir, entry.name), rel)));
    } else if (entry.name.endsWith(".html")) {
      files.push(rel);
    }
  }
  return files;
}

async function main() {
  const files = (await collectHtmlFiles(distDir)).filter(
    (file) => !file.endsWith("404.html"),
  );

  const urls = files
    .map((file) => {
      const withoutExt = file.replace(/\.html$/, "");
      if (withoutExt.endsWith("/index") || withoutExt === "index") {
        const dir = withoutExt.replace(/\/?index$/, "");
        return dir ? `/${dir}` : "";
      }
      return `/${withoutExt}`;
    })
    .sort();

  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${siteUrl}${url}</loc>
    <lastmod>${today}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;

  await writeFile(path.join(distDir, "sitemap.xml"), xml);
  console.log(`✓ sitemap.xml (${urls.length} urls: ${urls.join(", ") || "/"})`);

  await readFile(path.join(distDir, "index.html"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
