const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ts = require("typescript");

const compiled = ts.transpileModule(fs.readFileSync("src/lib/fee-comparison.ts", "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
});
const api = {};
vm.runInNewContext(compiled.outputText, { exports: api });
const { decimalInput, estimateFee, feeDifference } = api;

test("worksheet accepts grouped amounts, decimal commas and Persian digits", () => {
  for (const [input, decimal] of [
    ["10,000.25", "."],
    ["10\u202f000,25", ","],
    ["10.000,25", ","],
    ["10 000.25", ","],
    ["۱۰٬۰۰۰٫۲۵", "٫"],
    ["１０，０００．２５", "."],
  ]) {
    assert.equal(decimalInput(input, "volume", decimal), "10000.25", input);
  }
  assert.equal(decimalInput("0,075 %", "rate", ","), "0.075");
  assert.equal(decimalInput("۰٫۰۸٪", "rate", "٫"), "0.08");
  assert.equal(estimateFee("10,000", "0.08"), 8);
  assert.equal(estimateFee("10,000", ".10%"), 10);
  assert.equal(feeDifference("10,000", ["0.08", ".10"]), 2);
});

test("malformed fields, negatives and overflow do not become valid estimates", () => {
  for (const amount of ["123,45.67", "1,,000", "2 00", "9,1,1", "1e4", "0xff", "", "-1", "9007199254740992"]) {
    assert.equal(estimateFee(amount, "0.1"), null, amount);
    assert.equal(feeDifference(amount, ["0", "1"]), null, amount);
  }
  for (const rate of ["", " ", ".", "1..2", "NaN", "100.000000000000001", "-1", "101", "0e3"]) {
    assert.equal(estimateFee("10000", rate), null, rate);
    assert.equal(feeDifference("10000", ["0", rate]), null, rate);
  }
  assert.equal(estimateFee("0", "0.1"), 0);
  assert.equal(estimateFee("1.23", "100.000"), 1.23);
});

test("difference uses individually rounded displayed cents, including half-cent ties", () => {
  assert.equal(estimateFee("100", "1.005"), 1.01);
  assert.equal(estimateFee("15", "0.1"), 0.02);
  assert.equal(estimateFee("15", "0.0999999999"), 0.01);
  assert.equal(feeDifference("100", ["1.005", "1.0049"]), 0.01);
  assert.equal(feeDifference("100", ["1.005", "1.012"]), 0);
  assert.equal(feeDifference("0.5", ["1", "0"]), 0.01);
});
