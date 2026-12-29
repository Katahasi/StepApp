const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function open() {
  const a = await loadApp();
  a.addUser("u");
  const card = (list, text) =>
    a.click([...a.document.querySelectorAll(list + " .subject")].find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="数学"]'));
  card("#course-list", "数学B");
  card("#learning-list", "教科書・プリント");
  card("#list-items", "練習ドリル");
  return Object.assign(a, { card });
}

test("各単元は基本8・応用7・発展5の20問で、答えが総当たりの計算と一致する", async () => {
  const a = await loadApp();
  const sections = JSON.parse(a.ev('JSON.stringify(WORKBOOKS["math-drill"].sections)'));
  const terms = (f) => Array.from({ length: 200 }, (_, i) => f(i));
  const sum = (l) => l.reduce((x, y) => x + y, 0);
  const calc = {
    an: ([x, d, n]) => terms((i) => x + i * d)[n - 1],
    two: ([p, x, q, y, r]) => x + ((y - x) / (q - p)) * (r - p),
    neg: ([x, d]) => terms((i) => x + i * d).findIndex((v) => v < 0) + 1,
    sn: ([x, d, n]) => sum(terms((i) => x + i * d).slice(0, n)),
    sl: ([x, l, n]) => sum(terms((i) => x + (i * (l - x)) / (n - 1)).slice(0, n)),
    max: ([x, d]) => Math.max(...terms((i) => x + i * d).map((_, i, l) => sum(l.slice(0, i + 1)))),
    gn: ([x, r, n]) => x * r ** (n - 1),
    gs: ([x, r, n]) => sum(terms((i) => x * r ** i).slice(0, n)),
    g25: ([x, r]) => x * r ** 6
  };
  for (const s of sections) {
    assert.deepEqual([0, 1, 2].map((lv) => s.problems.filter((p) => p.lv === lv).length), [8, 7, 5], s.id);
    for (const p of s.problems) {
      assert.ok(Math.abs(Number(p.answer) - calc[p.kind](p.args)) < 1e-6, p.id);
      assert.ok(a.ev(`physicsMathIsCorrect(${JSON.stringify(p.answer)}, ${JSON.stringify(p)})`), p.id);
    }
  }
  a.finish();
});

test("レベルは4回正解で上がり、3回間違えると下がる", async () => {
  const a = await loadApp();
  const run = (lv, results) => a.ev(`${JSON.stringify(results)}.reduce(drillNextState, { lv: ${lv}, hist: [] }).lv`);
  assert.equal(run(0, [true, true, true]), 0);
  assert.equal(run(0, [true, true, true, true]), 1);
  assert.equal(run(1, [false, false, false]), 0);
  assert.equal(run(0, [false, false, false]), 0);
  assert.equal(run(2, [true, true, true, true]), 2);
  a.finish();
});

test("今日の学習は設定した問題数で、解くと減り、翌日は復習が出る", async () => {
  const a = await open();
  a.card("#workbook-sections", "今日の学習");
  assert.equal(a.ev("physicsQuiz.problems.length"), 10);
  const id = a.ev("physicsQuiz.problems[0].id");
  a.$("physics-answer").value = a.ev("physicsQuiz.problems[0].answer");
  a.click("physics-check-button");
  assert.equal(a.ev("drillRemaining().length"), 9);
  a.ev("userData.dayOffset = 2");
  assert.equal(a.ev("drillRemaining()[0].id"), id);
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("対象外にした単元は出ず、間違えた問題は苦手特訓に出る", async () => {
  const a = await open();
  a.card("#workbook-sections", "等差数列の和");
  assert.ok(a.ev('drillRemaining().every((p) => p.unitId !== "wa")'));
  a.card("#workbook-sections", "今日の学習");
  a.click("physics-giveup-button");
  a.click("physics-giveup-button");
  a.click("physics-quit-button");
  a.click("workbook-training-button");
  assert.equal(a.ev("physicsQuiz.problems.length"), 1);
  assert.deepEqual(a.errors, []);
  a.finish();
});
