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
const legacyHosts = new Set([
  "backpackref.com",
  "www.backpackref.com",
  "backpack-referral.vercel.app",
  "feelens.net",
]);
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
const bareSections = new Set([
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
]);
const bareExchanges = new Set(["backpack", "okx", "binance"]);
const barePairs = new Set([
  "backpack-vs-okx",
  "backpack-vs-binance",
  "okx-vs-binance",
]);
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
