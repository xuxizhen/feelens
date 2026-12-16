export const siteUrl = "https://www.feelens.net";
export const liveLangs = [
  "en",
  "zh-cn",
  "fr",
  "pt",
  "ko",
  "ja",
  "ru",
  "fa",
] as const;
const liveLangSet = new Set<string>(liveLangs);
const legacyHostList = [
  "backpackref.com",
  "www.backpackref.com",
  "backpack-referral.vercel.app",
  "feelens.net",
];
const legacyHosts = new Set<string>(legacyHostList);
const legacyLocales: Record<string, string> = {
  "zh-tw": "zh-cn",
  it: "en",
  de: "en",
};
/** Retired article slugs. faq and fees are live pages and are not listed. */
const legacySlugs: Record<string, string> = {
  review: "exchanges/backpack",
  referral: "referrals/backpack",
  tutorial: "exchanges/backpack",
  safety: "risk-disclosure",
  "vs-binance": "compare/backpack-vs-binance",
};
/** Current sections that 404 when the locale prefix is missing. */
const bareSectionList = [
  "faq",
  "fees",
  "compare",
  "updates",
  "exchanges",
  "referrals",
  "about",
  "contact",
  "affiliate-disclosure",
  "editorial-policy",
  "privacy",
  "terms",
  "risk-disclosure",
];
const bareSections = new Set<string>(bareSectionList);
const bareExchangeList = ["backpack", "okx", "binance"];
const bareExchanges = new Set<string>(bareExchangeList);
const barePairList = [
  "backpack-vs-okx",
  "backpack-vs-binance",
  "okx-vs-binance",
];
const barePairs = new Set<string>(barePairList);
function isLiveLang(lang: string) {
  return liveLangSet.has(lang);
}
/** Unprefixed paths that match a real English page. Unknown paths stay put. */
function bareDestination(parts: string[]) {
  if (parts.length === 1) {
    if (legacySlugs[parts[0]]) return `/en/${legacySlugs[parts[0]]}`;
    if (bareSections.has(parts[0])) return `/en/${parts[0]}`;
  }
  if (
    parts.length === 2 &&
    (parts[0] === "exchanges" || parts[0] === "referrals") &&
    bareExchanges.has(parts[1])
  )
    return `/en/${parts[0]}/${parts[1]}`;
  if (parts.length === 2 && parts[0] === "compare" && barePairs.has(parts[1]))
    return `/en/${parts[0]}/${parts[1]}`;
  return null;
}
export function finalPathname(pathname: string) {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname || "/";
  if (normalized === "/") return "/en";
  const parts = normalized.split("/").filter(Boolean);
  const [head, ...rest] = parts;
  const lang = legacyLocales[head] ?? (isLiveLang(head) ? head : null);
  if (!lang) return bareDestination(parts) ?? normalized;
  if (rest.length === 1 && legacySlugs[rest[0]])
    return `/${lang}/${legacySlugs[rest[0]]}`;
  return `/${lang}${rest.length ? `/${rest.join("/")}` : ""}`;
}
export function canonicalLocation(
  hostHeader: string | null,
  pathname: string,
  search = "",
) {
  const host = (hostHeader ?? "")
    .split(",")[0]
    .trim()
    .replace(/:\d+$/, "")
    .replace(/\.$/, "")
    .toLowerCase();
  const destinationPath = finalPathname(pathname);
  if (pathname === destinationPath && !legacyHosts.has(host)) return null;
  return `${siteUrl}${destinationPath}${search}`;
}
function hostPattern(host: string) {
  return `${host.replace(/\./g, "\\.")}\\.?`;
}
/**
 * Static 301s for the CDN. Literal paths come before catch-alls so a legacy
 * slug and its trailing slash resolve in one hop. Host rules are last and
 * only match a host that is not already www.feelens.net.
 */
export function redirectRules() {
  const rules: {
    source: string;
    destination: string;
    statusCode: 301;
    has?: { type: "host"; value: string }[];
  }[] = [];
  const add = (source: string, pathname: string) => {
    rules.push({
      source,
      destination: `${siteUrl}${pathname}`,
      statusCode: 301,
    });
  };
  add("/", "/en");
  for (const [from, to] of Object.entries(legacyLocales)) {
    for (const [slug, dest] of Object.entries(legacySlugs))
      add(`/${from}/${slug}`, `/${to}/${dest}`);
  }
  for (const lang of liveLangs) {
    for (const [slug, dest] of Object.entries(legacySlugs))
      add(`/${lang}/${slug}`, `/${lang}/${dest}`);
  }
  for (const [slug, dest] of Object.entries(legacySlugs))
    add(`/${slug}`, `/en/${dest}`);
  for (const section of bareSectionList) add(`/${section}`, `/en/${section}`);
  for (const section of ["exchanges", "referrals"] as const) {
    for (const id of bareExchangeList)
      add(`/${section}/${id}`, `/en/${section}/${id}`);
  }
  for (const pair of barePairList) add(`/compare/${pair}`, `/en/compare/${pair}`);
  for (const [from, to] of Object.entries(legacyLocales)) {
    add(`/${from}`, `/${to}`);
    rules.push({
      source: `/${from}/:path*`,
      destination: `${siteUrl}/${to}/:path*`,
      statusCode: 301,
    });
  }
  rules.push({
    source: "/:path+/",
    destination: `${siteUrl}/:path*`,
    statusCode: 301,
  });
  for (const host of legacyHostList) {
    rules.push({
      source: "/:path*",
      destination: `${siteUrl}/:path*`,
      statusCode: 301,
      has: [{ type: "host", value: hostPattern(host) }],
    });
  }
  return rules;
}
