const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function open() {
  const a = await loadApp();
  a.addUser("u");
  const pick = (list, text) => a.click([...a.document.querySelectorAll(list + " .subject")].find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="数学"]'));
  pick("#course-list", "数学Ⅱ");
  pick("#learning-list", "練習問題");
  pick("#list-items", "今日の学習");
  return a;
}
const problems = (a) => JSON.parse(a.ev('JSON.stringify(WORKBOOKS["math2-drill"].sections.map((s) => s.problems))'));
function solve(a, correct) {
  const answer = a.ev("physicsQuiz.problems[physicsQuiz.index].answer");
  if (correct) { a.$("physics-answer").value = answer; a.click("physics-check-button"); }
  else { a.click("physics-giveup-button"); a.click("physics-giveup-button"); }
  a.click("physics-next-button");
}

test("各単元20問(8・7・5)で、IDと問題文が重複せず、答えは整数", async () => {
  const a = await open();
  const units = problems(a);
  for (const list of units) assert.deepEqual([1, 2, 3].map((l) => list.filter((p) => p.lv === l).length), [8, 7, 5]);
  const all = units.flat();
  assert.equal(new Set(all.map((p) => p.id)).size, all.length);
  assert.equal(new Set(all.map((p) => p.ja)).size, all.length);
  for (const p of all) assert.ok(Number.isInteger(Number(p.answer)), p.id);
  a.finish();
});

test("今日の10問を解くと完了し、翌日は復習が出る", async () => {
  const a = await open();
  a.click("drill-start");
  const first = a.ev("physicsQuiz.problems.map((p) => p.id).join()").split(",");
  assert.equal(first.length, 10);
  for (let i = 0; i < 10; i++) solve(a, false);
  assert.equal(a.$("drill-start").disabled, true);
  a.ev("userData.dayOffset = 1; renderWorkbook();");
  a.click("drill-start");
  const second = a.ev("physicsQuiz.problems.map((p) => p.id).join()").split(",");
  assert.deepEqual(second.sort(), first.sort());
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("正解が続くと応用に上がる", async () => {
  const a = await open();
  a.ev('getWorkbookRecord("math2-drill").drill.units = ["cubic"]; getWorkbookRecord("math2-drill").drill.plan = null; renderWorkbook();');
  a.click("drill-start");
  const n = a.ev("physicsQuiz.problems.length");
  for (let i = 0; i < n; i++) solve(a, true);
  assert.equal(a.ev('getWorkbookRecord("math2-drill").drill.level.cubic'), 2);
  a.finish();
});
