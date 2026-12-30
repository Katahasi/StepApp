// tests/trial2.test.js
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

test("3TRIAL 数学Ⅱ: 463問あり、IDが重複せず、リンクがある", async () => {
  const a = await loadApp();
  const list = JSON.parse(a.ev(`JSON.stringify(TRIAL2_MENU.flatMap((m) => WORKBOOKS[m.workbook].sections.flatMap((s) => s.problems)))`));
  assert.equal(list.length, 463);
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  for (const p of list) assert.match(p.link, /^https:\/\/asumax1128\.github\.io\/math\/trial-iib-\d+\.html$/);
  a.finish();
});

test("画面: 数学Ⅱ→教科書・プリント→3TRIAL→章→苦手特訓", async () => {
  const a = await loadApp();
  a.addUser("u");
  const open = (list, text) => a.click([...a.document.querySelectorAll(list + " .subject")].find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="数学"]'));
  open("#course-list", "数学Ⅱ");
  open("#learning-list", "教科書・プリント");
  open("#list-items", "3TRIAL");
  open("#list-items", "第1章");
  open("#workbook-sections", "3次式");
  assert.equal(a.$("physics-link").hidden, false);
  a.click("physics-manual-show-answer");
  a.click("physics-quit-button");
  a.click("workbook-training-button");
  assert.equal(a.ev("physicsQuiz.problems.length"), 1);
  a.click("physics-manual-done");
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("物理: 図を指定した問題には、図のデータがある", async () => {
  const a = await loadApp();
  const missing = a.ev(`WORKBOOKS["physics-prints"].sections.flatMap((s) => s.problems).filter((p) => p.figure && !PHYSICS_FIGURES[p.figure]).map((p) => p.id).join()`);
  assert.equal(missing, "");
  a.finish();
});
