// すべての問題にヒントがあり、「わからない」1回目でヒントが出ることを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

test("100問すべてにヒントがあり、1回目の「わからない」で表示される", async () => {
  const a = await loadApp();
  a.addUser("u");
  const problems = JSON.parse(a.ev(`JSON.stringify(WORKBOOKS["math1-units"].sections.flatMap((s) => s.problems))`));
  assert.equal(problems.length, 100);
  for (const p of problems) assert.ok(p.hint, p.id);
  a.ev(`activeWorkbookId = "math1-units";
        beginPhysics([sectionProblems(WORKBOOKS[activeWorkbookId].sections[0])[0]], "t", "section", 0);`);
  a.click("physics-giveup-button");
  assert.equal(a.$("physics-help").hidden, false);
  assert.equal(a.$("physics-help-text").textContent, problems[0].hint);
  assert.equal(a.$("physics-feedback").hidden, true);
  assert.deepEqual(a.errors, []);
  a.finish();
});
