/** 展示格式化（纯函数，SSG 与客户端一致） */

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return "—";
  if (bytes >= 1024 * 1024 * 1024)
    return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${bytes} B`;
}

export function formatDate(value: string): string {
  return value.slice(0, 10);
}

/** "更新于 X 天前 / X 周前 / YYYY-MM-DD" */
export function relativeDate(
  value: string,
  locale: "zh" | "en",
  now = new Date(),
): string {
  const then = new Date(value).getTime();
  if (!Number.isFinite(then)) return value;
  const days = Math.max(0, Math.floor((now.getTime() - then) / 86_400_000));
  if (days === 0) return locale === "zh" ? "今天" : "today";
  if (days === 1) return locale === "zh" ? "昨天" : "yesterday";
  if (days < 30) return locale === "zh" ? `${days} 天前` : `${days} days ago`;
  if (days < 90) {
    const weeks = Math.floor(days / 7);
    return locale === "zh" ? `${weeks} 周前` : `${weeks} weeks ago`;
  }
  return formatDate(value);
}

/** 名字 → 稳定色相（自动字母头像的强调色；0-360） */
export function hueOf(name: string): number {
  let hash = 0;
  for (let index = 0; index < name.length; index += 1) {
    hash = (hash * 31 + name.charCodeAt(index)) % 100_003;
  }
  return hash % 360;
}

export function shortSha(sha: string): string {
  return sha.slice(0, 12);
}
