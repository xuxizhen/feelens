const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const React = require("react");
const { renderToStaticMarkup } = require("react-dom/server");

const cache = new Map();
function resolveFile(spec) {
  const candidates = [spec, spec + ".ts", spec + ".tsx", spec + ".json"];
  return candidates.find(
    (file) => fs.existsSync(file) && fs.statSync(file).isFile(),
  );
}
function load(spec) {
  if (spec.endsWith(".module.css")) {
    return { __esModule: true, default: new Proxy({}, { get: (_, key) => key }) };
  }
  if (spec === "next/link") {
    return {
      __esModule: true,
      default: function Link({ href, children, ...rest }) {
        return React.createElement("a", { href, ...rest }, children);
      },
    };
  }
  if (spec === "next/navigation") {
    return {
      notFound() {
        throw new Error("notFound");
      },
    };
  }
  const file = spec.startsWith("@/")
    ? resolveFile(path.join("src", spec.slice(2)))
    : spec.endsWith(".ts") || spec.endsWith(".tsx")
      ? spec
      : resolveFile(spec);
  if (!file) return require(spec);
  if (file.endsWith(".json")) return require(path.resolve(file));
  if (cache.has(file)) return cache.get(file);
  const output = ts.transpileModule(fs.readFileSync(file, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      target: ts.ScriptTarget.ES2022,
    },
    fileName: file,
  }).outputText;
  const loaded = { exports: {} };
  cache.set(file, loaded.exports);
  const localRequire = (request) => {
    if (request.startsWith(".")) {
      return load(path.resolve(path.dirname(file), request));
    }
    return load(request);
  };
  const runner = new Function(
    "exports",
    "require",
    "module",
    "__filename",
    "__dirname",
    output,
  );
  const loadedModule = { exports: loaded.exports };
  runner(
    loadedModule.exports,
    localRequire,
    loadedModule,
    file,
    path.dirname(file),
  );
  cache.set(file, loadedModule.exports);
  return loadedModule.exports;
}

test("short invite redirects carry status, location and noindex", async () => {
  const { goRedirect, invites } = load("src/lib/invites.ts");
  const { GET } = load("src/app/go/[exchange]/route.ts");
  for (const [id, invite] of Object.entries(invites)) {
    const decision = goRedirect(id);
    assert.equal(decision.status, 307, id);
    const target = invite.url;
    assert.equal(decision.location, target, id);
    assert.match(decision.robots, /noindex/);
    const response = await GET(new Request("https://www.feelens.net/go/" + id), {
      params: Promise.resolve({ exchange: id }),
    });
    assert.equal(response.status, 307, id);
    assert.equal(response.headers.get("location"), target, id);
    assert.match(response.headers.get("x-robots-tag") || "", /noindex/i, id);
  }
  assert.equal(goRedirect("unknown"), null);
  const missing = await GET(new Request("https://www.feelens.net/go/nope"), {
    params: Promise.resolve({ exchange: "nope" }),
  });
  assert.equal(missing.status, 404);
  assert.match(missing.headers.get("x-robots-tag") || "", /noindex/i);
});

test("Binance registration always uses the official host and the displayed code", async () => {
  const { invites } = load("src/lib/invites.ts");
  const { GET } = load("src/app/go/[exchange]/route.ts");
  const { code, url } = invites.binance;
  assert.equal(code, "BNBBABA");
  assert.equal(url, "https://accounts.binance.com/register?ref=BNBBABA");
  assert.equal(new URL(url).searchParams.get("ref"), code);
  const response = await GET(
    new Request("https://www.feelens.net/go/binance?ref=OTHER&next=https://example.org"),
    { params: Promise.resolve({ exchange: "binance" }) },
  );
  assert.equal(response.status, 307);
  assert.equal(response.headers.get("location"), url);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("robots disallow /go and the sitemap omits those redirects", () => {
  const robots = load("src/app/robots.ts").default();
  const rules = Array.isArray(robots.rules) ? robots.rules : [robots.rules];
  assert.ok(rules.some((rule) => rule.disallow.includes("/go")));
  const entries = load("src/app/sitemap.ts").default();
  const urls = entries.map((entry) => entry.url);
  assert.ok(urls.length > 0);
  assert.ok(urls.every((url) => !url.includes("/go")));
  const news = entries.filter((entry) => entry.url.endsWith("/updates"));
  assert.equal(news.length, 8);
  assert.ok(news.every((entry) => entry.lastModified === "2026-12-14"));
  const dates = new Map(entries.map(({ url, lastModified }) => [new URL(url).pathname, lastModified]));
  for (const lang of Object.keys(require("../src/content/messages.json"))) {
    for (const slug of ["", "/compare", "/compare/okx-vs-binance", "/fees", "/referrals/binance"]) {
      assert.equal(dates.get("/" + lang + slug), "2026-12-19");
    }
    assert.equal(dates.get("/" + lang + "/terms"), "2026-10-22");
  }
});

test("english and simplified chinese homepages show all codes and all three registration links", async () => {
  const page = load("src/app/[lang]/page.tsx").default;
  for (const lang of ["en", "zh-cn"]) {
    const element = await page({ params: Promise.resolve({ lang }) });
    const html = renderToStaticMarkup(element);
    assert.doesNotMatch(html, /bsmkweb|bsappwv/);
    for (const id of ["backpack", "binance", "okx"]) {
      assert.match(html, new RegExp(`href="/go/${id}"`), lang);
      assert.match(
        html,
        new RegExp(`data-placement="home_hero"[^>]*data-exchange="${id}"|data-exchange="${id}"[^>]*data-placement="home_hero"`),
        lang,
      );
      assert.match(html, /rel="sponsored nofollow noopener"/, lang);
      assert.match(html, /target="_blank"/, lang);
    }
    for (const code of ["meme", "BNBBABA", "X45LZTTE"])
      assert.match(html, new RegExp(`>${code}<`), `${lang} ${code}`);
    assert.match(html, /affiliate-disclosure/);
    assert.ok(html.indexOf('id="calculator"') < html.indexOf('class="invite-card"'));
    assert.equal((html.match(/id="rate-/g) || []).length, 2);
    assert.ok(html.includes('id="rate-okx"') && html.includes('id="rate-binance"'));
    assert.match(html, /id="fee-difference"/);
    assert.ok(html.includes('href="#fees"') && html.includes('id="fees"'));
    assert.match(html, /0\.0200%/);
    assert.match(html, /0\.0500%/);
    assert.match(html, /https:\/\/www\.binance\.com\/en\/fee\/futureFee/);
    assert.equal((html.match(/2026-10-22/g) || []).length >= 3, true, lang);
    assert.doesNotMatch(html, /notListed|已核来源未列出/);
  }
});

test("published fee rows use the 2026-10-22 base tier for spot and futures", () => {
  const { feeSnapshots } = load("src/lib/fees.ts");
  const exchanges = require("../src/content/exchanges.json");
  const messages = require("../src/content/messages.json");
  assert.deepEqual(feeSnapshots.backpack.spot, { maker: "0.08%", taker: "0.10%" });
  assert.deepEqual(feeSnapshots.backpack.futures, { maker: "0.02%", taker: "0.05%" });
  assert.equal(feeSnapshots.backpack.checked, "2026-10-22");
  assert.equal(feeSnapshots.backpack.tier, "Tier 1");
  assert.equal(feeSnapshots.backpack.source, feeSnapshots.backpack.futuresSource);
  assert.match(exchanges.okx.costs.en, /0\.0800%/);
  assert.match(exchanges.okx.costs.en, /0\.0200%/);
  assert.match(exchanges.okx.costs["zh-cn"], /0\.0200%/);
  assert.deepEqual(feeSnapshots.okx.spot, { maker: "0.0800%", taker: "0.1000%" });
  assert.deepEqual(feeSnapshots.okx.futures, { maker: "0.0200%", taker: "0.0500%" });
  assert.equal(feeSnapshots.okx.checked, "2026-10-22");
  assert.equal(feeSnapshots.okx.source, "https://www.okx.com/fees");
  assert.match(exchanges.binance.costs.en, /0\.100%/);
  assert.match(exchanges.binance.costs.en, /0\.0200%/);
  assert.match(exchanges.binance.costs.en, /0\.075%/);
  assert.match(exchanges.binance.costs["zh-cn"], /0\.0200%/);
  assert.deepEqual(feeSnapshots.binance.spot, { maker: "0.100%", taker: "0.100%" });
  assert.deepEqual(feeSnapshots.binance.futures, { maker: "0.0200%", taker: "0.0500%" });
  assert.equal(feeSnapshots.binance.checked, "2026-10-22");
  assert.equal(feeSnapshots.binance.source, "https://www.binance.com/en/fee/trading");
  assert.equal(
    feeSnapshots.binance.futuresSource,
    "https://www.binance.com/en/fee/futureFee",
  );
  for (const lang of Object.keys(messages)) {
    assert.match(messages[lang].feeTableNote, /BNB|토큰|トークン|токен|توکن|jeton|token/i);
    assert.doesNotMatch(messages[lang].feeTableNote, /blank|空栏|空欄|branco|비어|Пустая|خالی/);
  }
});

test("the retired Binance backup code is gone and invite URLs live in one file", () => {
  const files = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name === ".next") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.push(full);
    }
  }
  walk("src");
  walk("docs");
  files.push("README.md");
  const urls = [
    "https://backpack.exchange/join/meme",
    "https://accounts.binance.com/register?ref=BNBBABA",
    "https://okx.com/join/X45LZTTE",
  ];
  for (const file of files) {
    const text = fs.readFileSync(file, "utf8");
    assert.equal(text.includes("JH5SZIO4"), false, file);
    if (path.normalize(file) === path.normalize("src/lib/invites.ts")) continue;
    if (path.normalize(file) === path.normalize("tests/go.test.cjs")) continue;
    if (path.normalize(file) === path.normalize("tests/routes.cjs")) continue;
    for (const url of urls) assert.equal(text.includes(url), false, `${file} ${url}`);
  }
});

test("referral clicks are not sent before consent or without gtag", () => {
  const store = new Map();
  const events = [];
  global.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
  };
  global.window = {};
  const { trackReferral } = load("src/components/ReferralTracker.tsx");
  trackReferral("backpack", "home_hero", "zh-cn");
  assert.equal(events.length, 0);
  window.gtag = (...args) => events.push(args);
  trackReferral("backpack", "home_hero", "zh-cn");
  assert.equal(events.length, 0);
  store.set("feelens-analytics", "granted");
  trackReferral("binance", "mobile_sticky", "en");
  assert.deepEqual(events, [
    [
      "event",
      "referral_click",
      { exchange: "binance", placement: "mobile_sticky", language: "en" },
    ],
  ]);
  delete window.gtag;
  assert.doesNotThrow(() => trackReferral("okx", "referral_page", "en"));
  delete global.localStorage;
  delete global.window;
});

test("compare pages expose /go register links for the exchanges on the page", async () => {
  const index = load("src/app/[lang]/compare/page.tsx").default;
  const indexHtml = renderToStaticMarkup(
    await index({ params: Promise.resolve({ lang: "zh-cn" }) }),
  );
  assert.doesNotMatch(indexHtml, /bsmkweb|bsappwv/);
  for (const id of ["backpack", "binance", "okx"]) {
    const links = indexHtml.match(new RegExp(`href="/go/${id}"`, "g")) || [];
    assert.equal(links.length, 1, `compare index ${id}`);
    assert.match(indexHtml, /data-placement="compare_page"/);
    assert.match(indexHtml, /rel="sponsored nofollow noopener"/);
  }
  assert.match(indexHtml, /0\.0200%/);
  assert.match(indexHtml, /0\.0500%/);
  assert.match(indexHtml, /https:\/\/www\.binance\.com\/en\/fee\/futureFee/);
  const pairPage = load("src/app/[lang]/compare/[pair]/page.tsx").default;
  const cases = {
    "backpack-vs-binance": ["backpack", "binance"],
    "backpack-vs-okx": ["backpack", "okx"],
    "okx-vs-binance": ["okx", "binance"],
  };
  for (const [pair, ids] of Object.entries(cases)) {
    const html = renderToStaticMarkup(
      await pairPage({ params: Promise.resolve({ lang: "en", pair }) }),
    );
    for (const id of ids) {
      const links = html.match(new RegExp(`href="/go/${id}"`, "g")) || [];
      assert.equal(links.length, 1, `${pair} ${id}`);
      assert.ok(html.includes(`id="rate-${id}"`), pair);
    }
    const absent = ["backpack", "binance", "okx"].filter((id) => !ids.includes(id));
    for (const id of absent) assert.equal(html.includes(`/go/${id}`), false, pair);
    assert.equal((html.match(/id="rate-/g) || []).length, 2);
    assert.equal((html.match(/class="invite-card"/g) || []).length, 2);
    assert.ok(html.indexOf('id="calculator"') < html.indexOf('class="invite-card"'));
    assert.doesNotMatch(html, /bsmkweb/);
  }
});

test("updates renders the full list and leaves ?exchange= to the browser", async () => {
  const { selectUpdates } = load("src/lib/updates.ts");
  const Updates = load("src/components/Updates.tsx").default;
  const fixture = [
    {
      id: "binance-fees",
      exchange: "binance",
      date: "2026-10-01",
      category: "fees",
      title: { en: "Binance fee note", zh: "币安费率说明" },
      summary: { en: "Binance summary", zh: "币安摘要" },
      sourceUrl: "https://www.binance.com/en/fee/trading",
    },
    {
      id: "okx-product",
      exchange: "okx",
      date: "2026-10-02",
      category: "product",
      title: { en: "OKX product note", zh: "欧易产品说明" },
      summary: { en: "OKX summary", zh: "欧易摘要" },
      sourceUrl: "https://www.okx.com/fees",
    },
    {
      id: "backpack-listing",
      exchange: "backpack",
      date: "2026-10-03",
      category: "listing",
      title: { en: "Backpack listing note", zh: "背包上新说明" },
      summary: { en: "Backpack summary", zh: "背包摘要" },
      sourceUrl: "https://learn.backpack.exchange/blog/example",
    },
  ];
  const allHtml = renderToStaticMarkup(
    Updates({
      lang: "zh-cn",
      items: selectUpdates(fixture, "all"),
    }),
  );
  assert.match(allHtml, /背包上新说明/);
  assert.match(allHtml, /欧易产品说明/);
  assert.match(allHtml, /币安费率说明/);
  assert.match(allHtml, /2026-10-03/);
  assert.ok(allHtml.indexOf("2026-10-03") < allHtml.indexOf("2026-10-01"));
  assert.match(allHtml, /rel="nofollow noopener"/);
  assert.match(allHtml, /target="_blank"/);
  assert.match(allHtml, /href="\/zh-cn\/updates\?exchange=binance"/);
  assert.match(allHtml, /data-exchange="binance"/);
  assert.match(allHtml, /data-exchange="okx"/);
  assert.match(allHtml, /data-exchange="backpack"/);
  assert.match(allHtml, /data-filter="binance"/);
  assert.match(allHtml, /id="update-filter"/);
  assert.match(allHtml, /aria-current="page"/);
  assert.match(allHtml, /updates-empty[^>]*hidden/);
  const french = renderToStaticMarkup(
    Updates({
      lang: "fr",
      items: selectUpdates(fixture, "all"),
    }),
  );
  assert.match(french, /Binance fee note/);
  assert.doesNotMatch(french, /币安费率说明/);

  const page = load("src/app/[lang]/updates/page.tsx").default;
  const live = renderToStaticMarkup(
    await page({
      params: Promise.resolve({ lang: "zh-cn" }),
    }),
  );
  assert.match(live, /Unpack Real Stocks 美股盲盒/);
  assert.match(live, /AI Search：用自然语言发现市场/);
  assert.match(live, /href="\/go\/backpack"/);
  assert.match(live, /data-placement="updates_page"/);
  assert.match(live, /"@type":"ItemList"/);
  assert.match(live, /"@type":"NewsArticle"/);
  const sameDocument = renderToStaticMarkup(
    await page({
      params: Promise.resolve({ lang: "en" }),
    }),
  );
  assert.match(sameDocument, /OKX lists AXISUSDT perpetual futures/);
  assert.match(sameDocument, /Unpack Real Stocks/);
  assert.match(sameDocument, /ItemList/);
  assert.match(sameDocument, /href="\/go\/okx"/);
  assert.match(sameDocument, /id="update-filter"/);
  assert.doesNotMatch(fs.readFileSync("src/app/[lang]/updates/page.tsx", "utf8"), /searchParams/);
});

test("comparison handles zero, equal fees, invalid inputs and rounding", () => {
  const { feeDifference } = load("src/lib/fee-comparison.ts");
  assert.equal(feeDifference("10000", ["0.08", "0.1"]), 2);
  assert.equal(feeDifference("10000", ["0.08", "0.08"]), 0);
  assert.equal(feeDifference("10000", ["0", "0.1", "0.05"]), 10);
  assert.equal(feeDifference("10000", ["0.08", ""]), null);
  assert.equal(feeDifference("10000", ["101", "0.08"]), null);
  assert.equal(feeDifference("-1", ["0.08", "0.1"]), null);
  assert.equal(feeDifference("100", ["0.007", "0.009"]), 0);
});

test("completion and copy events respect consent and contain only categories", () => {
  const { trackAction } = load("src/components/ReferralTracker.tsx");
  const events = [];
  let choice = null;
  global.window = { gtag: (...args) => events.push(args) };
  global.localStorage = { getItem: () => choice };
  try {
    for (const name of ["fee_compare_complete", "invite_copy_success"]) {
      for (choice of [null, "denied", "granted", "denied"]) {
        trackAction(name, "okx", "compare_detail", "pt");
      }
      assert.deepEqual(events.splice(0), [["event", name, {
        exchange: "okx", placement: "compare_detail", language: "pt",
      }]]);
    }
  } finally {
    delete global.localStorage;
    delete global.window;
  }
});

test("Binance shows the same code, destination and sponsored link in all eight languages", async () => {
  const page = load("src/app/[lang]/referrals/[exchange]/page.tsx").default;
  const messages = require("../src/content/messages.json");
  for (const lang of Object.keys(messages)) {
    const html = renderToStaticMarkup(
      await page({ params: Promise.resolve({ lang, exchange: "binance" }) }),
    );
    assert.match(html, />BNBBABA</);
    assert.match(html, /class="copy-button"/);
    assert.ok(html.includes(messages[lang].benefitBinance), lang);
    assert.doesNotMatch(html, /bsmkweb|bsappwv/);
    assert.ok(html.includes("https://accounts.binance.com/register?ref=BNBBABA"), lang);
    const links = html.match(/<a [^>]*href="\/go\/binance"[^>]*>/g) || [];
    assert.equal(links.length, 1, lang);
    assert.match(links[0], /rel="sponsored nofollow noopener"/);
    assert.match(links[0], /target="_blank"/);
    assert.match(links[0], /data-placement="referral_page"/);
    assert.match(links[0], /data-exchange="binance"/);
    assert.ok(links[0].includes(`data-language="${lang}"`), lang);
  }
});

test("Portuguese OKX profiles distinguish fee and invitation queries", async () => {
  const params = Promise.resolve({ lang: "pt", exchange: "okx" });
  for (const [section, title] of [["exchanges", /Taxas da OKX/], ["referrals", /Código de convite OKX X45LZTTE/]]) {
    const page = load(`src/app/[lang]/${section}/[exchange]/page.tsx`);
    const meta = await page.generateMetadata({ params });
    assert.match(meta.title, title);
    assert.equal(meta.alternates.canonical, `https://www.feelens.net/pt/${section}/okx`);
    assert.ok(meta.description.length <= 160);
    const html = renderToStaticMarkup(await page.default({ params }));
    assert.match(html, title);
  }
});

test("a cached feed only bakes in permanent badges and keeps UTC dates in all locales", (t) => {
  const Updates = load("src/components/Updates.tsx").default;
  const { langs, t: translate } = load("src/lib/i18n.ts");
  const item = {
    id: "promo", exchange: "okx", category: "promotion", date: "2026-10-20",
    title: { en: "Promo", zh: "活动" }, summary: { en: "Terms", zh: "条款" },
    sourceUrl: "https://www.okx.com/fees",
    startsAt: "2026-11-01T00:00:00Z", endsAt: "2026-11-02T00:00:00Z",
  };
  let now;
  t.mock.method(Date, "now", () => now);
  for (const lang of langs) {
    function render(at, entry = item) {
      now = at;
      return renderToStaticMarkup(Updates({ lang, items: [entry] }));
    }
    const before = render(Date.parse(item.startsAt) - 1);
    const during = render(Date.parse(item.startsAt));
    assert.equal(before, during);
    assert.doesNotMatch(during, /status-(active|upcoming)/);
    assert.ok(during.includes(item.startsAt) && during.includes(item.endsAt));
    assert.ok(render(Date.parse(item.endsAt)).includes(translate(lang, "ended")));
    assert.ok(render(0, { ...item, endsAt: undefined }).includes(translate(lang, "archive")));
  }
});

test("open campaigns cross UTC boundaries, recover after sleep and stop on unmount", (t) => {
  const { watchCampaign, campaignStatus } = load("src/lib/campaign.ts");
  const start = 40 * 86_400_000;
  const end = start + 3_600_000;
  let now = 0;
  t.mock.method(Date, "now", () => now);
  const timers = new Map();
  const previousWindow = global.window;
  const previousDocument = global.document;
  global.document = new EventTarget();
  global.window = Object.assign(new EventTarget(), {
    setTimeout(callback, delay) {
      assert.ok(delay > 0 && delay <= 2_147_483_647);
      timers.set(callback, now + delay);
      return callback;
    },
    clearTimeout(id) { timers.delete(id); },
  });
  try {
    const seen = [];
    const stop = watchCampaign(start, end, (state) => seen.push(state));
    function tick() {
      assert.equal(timers.size, 1);
      const [[callback, deadline]] = timers;
      now = deadline;
      timers.delete(callback);
      callback();
    }
    assert.equal(seen.at(-1), "upcoming");
    tick();
    assert.equal(seen.at(-1), "upcoming");
    tick();
    assert.equal(now, start);
    assert.equal(seen.at(-1), "active");
    tick();
    assert.equal(now, end);
    assert.equal(seen.at(-1), "ended");
    assert.equal(timers.size, 0);
    stop();
    now = start - 5;
    const resume = watchCampaign(start, end, (state) => seen.push(state));
    now = start + 5;
    document.dispatchEvent(new Event("visibilitychange"));
    assert.equal(seen.at(-1), "active");
    now = end + 5;
    window.dispatchEvent(new Event("pageshow"));
    assert.equal(seen.at(-1), "ended");
    assert.equal(timers.size, 0);
    resume();
    now = start - 1;
    const cancel = watchCampaign(start, end, (state) => seen.push(state));
    cancel();
    const count = seen.length;
    document.dispatchEvent(new Event("visibilitychange"));
    window.dispatchEvent(new Event("pageshow"));
    assert.equal(seen.length, count);
    assert.equal(timers.size, 0);
    assert.equal(campaignStatus({ category: "promotion", startsAt: "invalid", endsAt: "2026-01-01" }), "archive");
  } finally {
    if (previousWindow === undefined) delete global.window;
    else global.window = previousWindow;
    if (previousDocument === undefined) delete global.document;
    else global.document = previousDocument;
  }
});
