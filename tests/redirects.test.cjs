const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const messages = require("../src/content/messages.json");

function loadRedirects() {
  const loaded = { exports: {} };
  const code = ts.transpileModule(
    fs.readFileSync("src/lib/redirects.ts", "utf8"),
    { compilerOptions: { module: ts.ModuleKind.CommonJS } },
  ).outputText;
  vm.runInNewContext(code, {
    module: loaded,
    exports: loaded.exports,
  });
  return loaded.exports;
}

test("legacy urls resolve to the final feelens path in one decision", () => {
  const { canonicalLocation, finalPathname, liveLangs } = loadRedirects();
  assert.deepEqual([...liveLangs], Object.keys(messages));
  const cases = [
    ["/de/review", "/en/exchanges/backpack"],
    ["/ja/referral", "/ja/referrals/backpack"],
    ["/zh-tw/fees", "/zh-cn/fees"],
    ["/zh-tw/faq", "/zh-cn/faq"],
    ["/de/faq", "/en/faq"],
    ["/de/fees", "/en/fees"],
    ["/ja/fees", "/ja/fees"],
    ["/en/faq", "/en/faq"],
    ["/en/fees", "/en/fees"],
    ["/faq", "/en/faq"],
    ["/fees", "/en/fees"],
    ["/fees/", "/en/fees"],
    ["/review", "/en/exchanges/backpack"],
    ["/compare", "/en/compare"],
    ["/updates", "/en/updates"],
    ["/referral", "/en/referrals/backpack"],
    ["/safety", "/en/risk-disclosure"],
    ["/tutorial", "/en/exchanges/backpack"],
    ["/vs-binance", "/en/compare/backpack-vs-binance"],
    ["/exchanges/backpack", "/en/exchanges/backpack"],
    ["/referrals/okx", "/en/referrals/okx"],
    ["/compare/backpack-vs-binance", "/en/compare/backpack-vs-binance"],
    ["/about", "/en/about"],
    ["/en/traders", "/en/traders"],
    ["/en/blog", "/en/blog"],
    ["/en/vs-okx", "/en/vs-okx"],
    ["/en/vs-bybit", "/en/vs-bybit"],
    ["/ads.txt", "/ads.txt"],
    ["/llms.txt", "/llms.txt"],
    ["/de", "/en"],
    ["/de/", "/en"],
    ["/en", "/en"],
    ["/en/", "/en"],
    ["/", "/en"],
    ["/it/exchanges/okx", "/en/exchanges/okx"],
    ["/fr/vs-binance", "/fr/compare/backpack-vs-binance"],
    ["/zh-cn/exchanges/backpack", "/zh-cn/exchanges/backpack"],
    ["/en/review/", "/en/exchanges/backpack"],
  ];
  for (const [input, output] of cases)
    assert.equal(finalPathname(input), output, input);
  assert.equal(
    canonicalLocation("www.backpackref.com", "/de/review", "?utm_source=gsc"),
    "https://www.feelens.net/en/exchanges/backpack?utm_source=gsc",
  );
  assert.equal(
    canonicalLocation("backpackref.com", "/en", ""),
    "https://www.feelens.net/en",
  );
  assert.equal(
    canonicalLocation(
      "www.backpackref.com",
      "/zh-cn/exchanges/backpack",
      "?utm_source=seo",
    ),
    "https://www.feelens.net/zh-cn/exchanges/backpack?utm_source=seo",
  );
  assert.equal(canonicalLocation("www.feelens.net", "/en", ""), null);
  assert.equal(finalPathname("/go/backpack"), "/go/backpack");
  assert.equal(canonicalLocation("www.feelens.net", "/go/binance", ""), null);
  assert.equal(
    canonicalLocation("feelens.net", "/go/okx", "?x=1"),
    "https://www.feelens.net/go/okx?x=1",
  );
  assert.equal(
    canonicalLocation("www.feelens.net", "/zh-cn/exchanges/backpack", "?a=1"),
    null,
  );
  assert.equal(
    canonicalLocation("www.feelens.net", "/ja/referral", ""),
    "https://www.feelens.net/ja/referrals/backpack",
  );
  assert.equal(canonicalLocation("www.feelens.net", "/en/faq", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/en/fees", ""), null);
  assert.equal(
    canonicalLocation("www.feelens.net", "/faq", ""),
    "https://www.feelens.net/en/faq",
  );
  assert.equal(
    canonicalLocation("www.backpackref.com", "/fees", "?utm_source=gsc"),
    "https://www.feelens.net/en/fees?utm_source=gsc",
  );
  assert.equal(
    canonicalLocation("backpackref.com", "/review", ""),
    "https://www.feelens.net/en/exchanges/backpack",
  );
  assert.equal(canonicalLocation("www.feelens.net", "/ads.txt", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/llms.txt", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/en/traders", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/en/blog", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/en/vs-okx", ""), null);
  assert.equal(canonicalLocation("www.feelens.net", "/en/vs-bybit", ""), null);
  assert.equal(
    canonicalLocation("WWW.Backpackref.com:443", "/de", ""),
    "https://www.feelens.net/en",
  );
});
