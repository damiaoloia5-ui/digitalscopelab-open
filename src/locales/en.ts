import type { MessageKey } from "./zh";

/**
 * English dictionary — must mirror every key of the zh dictionary
 * (locales.spec.ts enforces parity; UI shell is fully bilingual, project
 * content itself is locale-independent per the ecosystem language policy).
 */
const en: Record<MessageKey, string> = {
  siteTagline: "Release hub for my own tools and experiments",
  navProjects: "Projects",
  navAbout: "Download Help",
  navEcosystem: "Ecosystem",
  langSwitch: "中文",
  heroTitle: "Small things I built, all in one place",
  heroSub:
    "Read the source, verify the hash, download and run. Every package ships with its sha256.",
  searchPlaceholder: "Search name or tag…",
  filterAll: "All",
  emptyTitle: "First projects coming soon",
  emptyBody:
    "The hub is under construction — projects will be published here one by one.",
  downloadsLabel: "downloads",
  versionLabel: "Latest",
  updatedLabel: "Updated",
  platformsLabel: "Platforms",
  licenseLabel: "License",
  sourceSection: "Source",
  releasesSection: "Releases & Downloads",
  noSource: "No source files published for this project yet.",
  noReleases: "No releases yet.",
  download: "Download",
  copySha: "Copy sha256",
  copied: "Copied",
  changelogLabel: "Changelog",
  stableChannel: "stable",
  betaChannel: "beta",
  backToProjects: "← All projects",
  enNotProvided:
    "No English description for this project yet — showing the original Chinese text.",
  aboutTitle: "Downloading & Verifying",
  footerNote:
    "Everything here is written by one author — every release file carries a sha256 checksum.",
  notFound: "Page not found",
  notFoundHint: "Nothing lives at this address.",
  goHome: "Back to home",
};

export default en;
