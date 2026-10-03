import type { OpenProjectView } from "@/types";

/**
 * CMS provider（ADR-030）：构建期从统一 API 拉取公开态
 * （GET /api/v1/cms/open/published，X-CMS-Token 鉴权；与 main 仓 cms provider
 * 同 SEC-HARDEN-02 origin 边界模式）。
 *
 * 与 main 的关键差异：**空 bundle 是合法状态**（尚无已上架项目 ≠ 失败），
 * 仅在 bundle 缺失/请求失败时抛错 → provider 回退本地空源。
 */

/** 允许的 CMS origin（部署契约，非猜测）：生产 api + 本机构建机固定端口 */
const CMS_ALLOWED_ORIGINS = [
  "https://api.digitalscopelab.com",
  "http://127.0.0.1:3000",
  "http://localhost:3000",
] as const;

export function resolveCmsEndpoint(
  rawUrl: string,
): (typeof CMS_ALLOWED_ORIGINS)[number] {
  let url: URL;
  try {
    url = new URL(rawUrl);
  } catch {
    throw new Error("OPEN_CMS_API 不是合法 URL");
  }
  if (url.username !== "" || url.password !== "") {
    throw new Error("OPEN_CMS_API 不允许携带 userinfo");
  }
  // 全等匹配（origin 含 scheme/host/port 规范化形式）：无前缀/包含匹配绕过面
  const canonical = CMS_ALLOWED_ORIGINS.find((origin) => origin === url.origin);
  if (canonical === undefined) {
    throw new Error(
      `OPEN_CMS_API origin 不在允许清单（${url.origin}）；允许：${CMS_ALLOWED_ORIGINS.join("、")}`,
    );
  }
  return canonical;
}

interface CmsBundle {
  projects: OpenProjectView[];
  publishedAt: string;
}

export async function loadCmsProjects(): Promise<readonly OpenProjectView[]> {
  const baseUrl = process.env.OPEN_CMS_API;
  if (baseUrl === undefined || baseUrl.length === 0) {
    throw new Error("OPEN_CMS_API 未配置");
  }
  // 先校验 origin（返回冻结常量），后取 token / 构造请求；
  // 不合规配置在任何网络请求发起之前抛错 → provider 回退本地内容源。
  const canonicalOrigin = resolveCmsEndpoint(baseUrl);
  const token = process.env.OPEN_CMS_TOKEN;
  if (token === undefined || token.length === 0) {
    throw new Error("OPEN_CMS_TOKEN 未配置");
  }

  // 请求 URL 为编译期字面量（按已校验 origin 选定）——env 值本身永不进入 fetch 参数
  let requestUrl: string;
  if (canonicalOrigin === "https://api.digitalscopelab.com") {
    requestUrl = "https://api.digitalscopelab.com/api/v1/cms/open/published";
  } else if (canonicalOrigin === "http://127.0.0.1:3000") {
    requestUrl = "http://127.0.0.1:3000/api/v1/cms/open/published";
  } else {
    requestUrl = "http://localhost:3000/api/v1/cms/open/published";
  }
  const response = await fetch(requestUrl, {
    headers: { "X-CMS-Token": token },
    signal: AbortSignal.timeout(15_000),
    // redirect:'error'：快照端点为直连 API，任何 30x 一律视为失败
    // → 回退本地内容源，杜绝经重定向把 token 带往其他 origin。
    redirect: "error",
  });
  if (!response.ok) {
    throw new Error(`CMS 公开态请求失败：HTTP ${response.status}`);
  }
  const payload = (await response.json()) as {
    data?: { bundle?: CmsBundle };
    error?: unknown;
  };
  const bundle = payload.data?.bundle;
  if (bundle === undefined || !Array.isArray(bundle.projects)) {
    throw new Error("CMS 公开态响应缺少 bundle");
  }
  // 空 projects 是合法状态（诚实空态，不回退不报错）
  return bundle.projects;
}
