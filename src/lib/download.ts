/**
 * 下载链接构造（ADR-030）：
 * 恒为同源相对路径 /dl/<slug>/<version>/<filename> ——
 * dev：Vite proxy → 127.0.0.1:3000/api/v1/open/dl；
 * 生产：nginx 70-open.conf /dl/ 反代同端点（计数 + X-Accel 吐文件）。
 * 零跨域、零环境分支。
 */
export function downloadUrl(
  slug: string,
  version: string,
  filename: string,
): string {
  return `/dl/${encodeURIComponent(slug)}/${encodeURIComponent(version)}/${encodeURIComponent(filename)}`;
}
