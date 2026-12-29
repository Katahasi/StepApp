const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function setup() {
  const a = await loadApp();
  a.addUser("u");
  return a;
}
const open = (a) => {
  const pick = (list, text) => a.click([...a.document.querySelectorAll(list + " .subject")].find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="数学"]'));
  pick("#course-list", "数学A");
  pick("#learning-list", "教科書・プリント");
  pick("#list-items", "3TRIAL");
};

test("6単元×20問(基本8・応用7・発展5)で、全問が自分の答えで正解になる", async () => {
  const a = await setup();
  const sections = a.ev("WORKBOOKS[PRACTICE_ID].sections");
  assert.equal(sections.length, 6);
  for (const s of sections) {
    assert.deepEqual([0, 1, 2].map((l) => s.problems.filter((p) => p.level === l).length), [8, 7, 5], s.id);
    assert.equal(new Set(s.problems.map((p) => p.ja)).size, 20, s.id + " 問題文が重複");
    for (const p of s.problems) assert.ok(a.ev(`physicsMathIsCorrect(${JSON.stringify(p.answer)}, ${JSON.stringify(p)})`), p.id + " " + p.answer);
  }
});

test("3問連続正解でレベルが上がり、2問連続不正解で戻る", async () => {
  const a = await setup();
  const levels = a.ev(`(() => {
    const p = defaultPractice(), list = WORKBOOKS[PRACTICE_ID].sections[0].problems, out = [];
    const at = (lv) => list.filter((q) => q.level === lv);
    at(0).slice(0, 3).forEach((q) => recordPractice(p, q, true, "2026-01-01"));
    out.push(p.units.count.level);
    at(1).slice(0, 2).forEach((q) => recordPractice(p, q, false, "2026-01-01"));
    out.push(p.units.count.level);
    return out;
  })()`);
  assert.deepEqual(Array.from(levels), [1, 0]);
});

test("出題: 復習が先、苦手な単元は基本を多く、得意な単元は発展を出す", async () => {
  const a = await setup();
  const r = a.ev(`(() => {
    const p = defaultPractice(), s = WORKBOOKS[PRACTICE_ID].sections.slice(0, 2);
    p.units.prob = { level: 2, ok: 0, ng: 0 };
    const fresh = buildPracticeQueue(p, s, "2026-01-01", 8);
    recordPractice(p, s[0].problems[0], false, "2026-01-01");
    return { fresh, next: buildPracticeQueue(p, s, "2026-01-02", 8) };
  })()`);
  const fresh = Array.from(r.fresh);
  assert.equal(fresh.filter((id) => id.includes("-count-")).length, 6);
  assert.ok(fresh.filter((id) => id.includes("-prob-")).every((id) => Number(id.split("-")[2]) > 15));
  assert.equal(r.next[0], "MAP-count-1");
});

test("画面: 今日の練習を解くと進み、開き直しても残り、日付を戻しても壊れない", async () => {
  const a = await setup();
  open(a);
  a.click("practice-start");
  assert.equal(a.ev("physicsQuiz.problems.length"), 10);
  a.$("physics-answer").value = a.ev("physicsQuiz.problems[0].answer");
  a.click("physics-check-button");
  a.click("physics-quit-button");
  assert.match(a.$("practice-summary").textContent, /今日: 1 \/ 10 問/);
  const b = await loadApp({ storage: a.dumpStorage() });
  open(b);
  assert.match(b.$("practice-summary").textContent, /今日: 1 \/ 10 問/);
  b.ev("userData.dayOffset = 1; stepBackOneDay(); renderWorkbook();");
  assert.deepEqual([...a.errors, ...b.errors], []);
});
