const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const dir = "Subjects/LogicAndExpression/";
const books = vm.runInNewContext(
  read(dir + "LogicAndExpression-workbook.js") + "\n" + read(dir + "BuildUp1-nouns.js") + "\nWORKBOOKS"
);
const tokens = (s) => s.toLowerCase().trim().split(/\s+/).sort().join(" ");

test("Build Up 1 は大問ごとに 10・5・3・4・4 の計26問", () => {
  assert.equal(books["build-up-1"].sections.map((s) => s.problems.length).join(), "10,5,3,4,4");
});

test("並べ替えの全ワークブックで、ID・問題文・別解が正しい", () => {
  for (const book of Object.values(books)) {
    const problems = book.sections.flatMap((s) => s.problems);
    assert.equal(new Set(problems.map((p) => p.id)).size, problems.length);
    for (const p of problems) {
      assert.ok(p.id && p.ja && p.answer && p.hint && p.explain, p.id);
      for (const alt of p.alts || []) assert.equal(tokens(alt), tokens(p.answer), p.id);
    }
  }
});
