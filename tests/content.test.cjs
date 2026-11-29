const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");
const messages = require("../src/content/messages.json");
const exchanges = require("../src/content/exchanges.json");
const guides = require("../src/content/guides.json");
const languages = ["en", "zh-cn", "fr", "pt", "ko", "ja", "ru", "fa"];
test("all eight locales have complete UI and exchange translations", () => {
  assert.deepEqual(Object.keys(messages), languages);
  const keys = Object.keys(messages.en).sort();
  for (const lang of languages) {
    assert.deepEqual(Object.keys(messages[lang]).sort(), keys);
    assert.ok(
      Object.values(messages[lang]).every(
        (v) => typeof v === "string" && v.trim(),
      ),
    );
    for (const e of Object.values(exchanges))
      for (const field of ["products", "costs", "offer"])
        assert.ok(e[field][lang]?.trim());
  }
});
function assertLocales(node, path) {
  if (Array.isArray(node)) {
    node.forEach((item, index) => assertLocales(item, `${path}[${index}]`));
    return;
  }
  if (!node || typeof node !== "object") return;
  const keys = Object.keys(node);
  if (keys.includes("en") && keys.every((key) => languages.includes(key))) {
    assert.deepEqual(keys.sort(), [...languages].sort(), path);
    for (const lang of languages)
      assert.equal(typeof node[lang], "string", path);
    assert.ok(
      languages.every((lang) => node[lang].trim()),
      path,
    );
    return;
  }
  for (const [key, value] of Object.entries(node))
    assertLocales(value, `${path}.${key}`);
}
test("faq and fees guides are translated and are not the old fee claims", () => {
  assert.equal(guides.faq.items.length >= 8, true);
  assert.equal(guides.fees.sections.length >= 4, true);
  assertLocales(guides, "guides");
  const raw = JSON.stringify(guides);
  for (const banned of ["8.75", "industry-low", "VARA", "MiFID"])
    assert.equal(raw.includes(banned), false, banned);
  assert.ok(guides.fees.sections[2].body.en.includes("0.08%"));
  assert.ok(guides.fees.sections[2].body.en.includes("0.0800%"));
  assert.ok(guides.fees.sections[2].body.en.includes("0.100%"));
  assert.ok(guides.faq.items[3].a.en.includes("2026-10-22"));
});
test("effective fee estimate does not invent missing rates and respects zero", () => {
  const loadedModule = { exports: {} };
  const code = ts.transpileModule(
    fs.readFileSync("src/lib/fee-comparison.ts", "utf8"),
    { compilerOptions: { module: ts.ModuleKind.CommonJS } },
  ).outputText;
  vm.runInNewContext(code, { module: loadedModule, exports: loadedModule.exports, Number });
  const { estimateFee } = loadedModule.exports;
  assert.equal(estimateFee("10000", ""), null);
  assert.equal(estimateFee("10000", "0"), 0);
  assert.equal(estimateFee("10000", "0.075"), 7.5);
  assert.equal(estimateFee("10000", "0.1"), 10);
  for (const values of [
    ["-1", "1"],
    ["100", "101"],
    ["1", "-1"],
    ["Infinity", "1"],
    ["", "1"],
    ["1", "NaN"],
  ])
    assert.equal(estimateFee(...values), null);
});
test("published news retains an exchange and a calendar date", () => {
  const code = ts.transpileModule(
    fs.readFileSync("src/data/updates.ts", "utf8"),
    { compilerOptions: { module: ts.ModuleKind.CommonJS } },
  ).outputText;
  const loadedModule = { exports: {} };
  vm.runInNewContext(code, {
    module: loadedModule,
    exports: loadedModule.exports,
  });
  for (const item of loadedModule.exports.updateItems) {
    assert.ok(["backpack", "okx", "binance"].includes(item.exchange));
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
  }
});
