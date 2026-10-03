/**
 * Open 开源台前台类型（与 api 仓契约对齐，ADR-030）。
 * 构建期公开态条目由 cms/open/published 提供；本地内容源同构。
 */

export interface LocalizedText {
  zhCN: string;
  enUS: string;
}

export interface OpenArtifactView {
  filename: string;
  size: number;
  sha256: string;
  platform: string | null;
}

export interface OpenReleaseView {
  version: string;
  channel: string;
  changelog: LocalizedText | null;
  publishedAt: string | null;
  artifacts: OpenArtifactView[];
}

export interface OpenSourceFileView {
  path: string;
  language: string;
  content: string;
  order: number;
}

export interface OpenProjectView {
  slug: string;
  name: string;
  tagline: LocalizedText;
  description: LocalizedText;
  tags: string[];
  platforms: string[];
  license: string;
  repoUrl: string | null;
  featured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
  totalDownloads: number;
  releases: OpenReleaseView[];
  sourceFiles: OpenSourceFileView[];
}

export type Locale = "zh" | "en";

/** 平台徽章的稳定展示顺序 */
export const PLATFORM_ORDER = [
  "windows",
  "macos",
  "linux",
  "web",
  "cli",
  "script",
  "source",
] as const;
