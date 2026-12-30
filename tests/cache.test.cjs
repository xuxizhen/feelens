const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

test("updates stays free of request-time search params and the proxy is gone", () => {
  const page = fs.readFileSync("src/app/[lang]/updates/page.tsx", "utf8");
  const home = fs.readFileSync("src/app/[lang]/page.tsx", "utf8");
  const config = fs.readFileSync("next.config.ts", "utf8");
  assert.doesNotMatch(page, /searchParams/);
  assert.match(page, /revalidate = 5184000/);
  assert.match(home, /revalidate = 86400/);
  assert.match(config, /redirectRules/);
  assert.equal(fs.existsSync("src/proxy.ts"), false);
  assert.match(fs.readFileSync("src/components/Updates.tsx", "utf8"), /id="update-filter"/);
});
