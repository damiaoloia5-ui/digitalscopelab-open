/**
 * 词典（zh 为键序事实源；en 必须逐键对应——locales.spec.ts 强制）。
 */
const zh = {
  siteTagline: "自研小工具与实验项目的开源发布台",
  navProjects: "项目",
  navAbout: "下载帮助",
  navEcosystem: "生态",
  langSwitch: "English",
  heroTitle: "我写的小东西，都在这里",
  heroSub:
    "浏览源码 · 校验哈希 · 下载即用。每个发行包都附 sha256，装得明白，用得放心。",
  searchPlaceholder: "搜索项目名 / 标签…",
  filterAll: "全部",
  emptyTitle: "即将发布第一批项目",
  emptyBody: "开源台正在建设中——项目将由管理后台陆续上架，敬请期待。",
  downloadsLabel: "次下载",
  versionLabel: "最新版本",
  updatedLabel: "更新于",
  platformsLabel: "平台",
  licenseLabel: "协议",
  sourceSection: "源码",
  releasesSection: "版本与下载",
  noSource: "该项目暂未公开源码文件。",
  noReleases: "暂无发行版本。",
  download: "下载",
  copySha: "复制 sha256",
  copied: "已复制",
  changelogLabel: "更新说明",
  stableChannel: "稳定版",
  betaChannel: "测试版",
  backToProjects: "← 返回项目列表",
  enNotProvided: "该项目暂未提供英文介绍，以下为中文原文。",
  aboutTitle: "下载与校验说明",
  footerNote: "只发布我自己写的东西——每个发行包都附 sha256 校验值。",
  notFound: "页面不存在",
  notFoundHint: "这个地址没有对应的内容。",
  goHome: "回到首页",
} as const;

export type MessageKey = keyof typeof zh;
export default zh;
