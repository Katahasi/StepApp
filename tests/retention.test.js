// 長期記憶のための出題ルール(1日1回の成績・苦手特訓は練習)を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const WEAK_SESSION = `activeSessionOverride = { slot: "weak", queue: [], index: 0, log: [], reviewCount: 0, newCount: 0, backlog: 0 };`;

async function setup() {
  const a = await loadApp();
  a.addUser("u");
  a.ev(`activeVocabularyBook = "target1900"; activeVocabularyRange = "all"; activeSessionOverride = null;`);
  return a;
}

test("復習日が来た単語は、苦手特訓で正解しても、同じ日に何度やっても level が1回しか上がらない", async () => {
  const a = await setup();
  a.ev(`userData.target1900.words[1] = { level: 1, weak: 6, correct: 1, wrong: 3,
    due: todayString(), last: addDays(todayString(), -1) };`);
  a.ev(WEAK_SESSION);
  a.ev(`applyResult(1, true)`);
  const first = a.ev(`({ ...userData.target1900.words[1] })`);
  assert.equal(first.level, 2);
  assert.equal(first.weak, 5);
  for (let i = 0; i < 6; i++) a.ev(`applyResult(1, true)`);
  const after = a.ev(`({ ...userData.target1900.words[1] })`);
  assert.equal(after.level, 2, "同じ日の繰り返しで level が上がっています");
  assert.equal(after.weak, 5, "同じ日の繰り返しで苦手度が下がっています");
  assert.equal(after.due, first.due, "復習日が動いています");
  assert.equal(after.practice, 6);
});

test("復習日が来ていない単語は、苦手特訓で正解しても記録が変わらない", async () => {
  const a = await setup();
  a.ev(`userData.target1900.words[2] = { level: 2, weak: 5, correct: 3, wrong: 2,
    due: addDays(todayString(), 3), last: addDays(todayString(), -2) };`);
  const before = a.ev(`({ ...userData.target1900.words[2] })`);
  a.ev(WEAK_SESSION);
  const r = a.ev(`applyResult(2, true)`);
  const after = a.ev(`({ ...userData.target1900.words[2] })`);
  assert.equal(r.practice, true);
  assert.equal(after.level, before.level);
  assert.equal(after.weak, before.weak);
  assert.equal(after.due, before.due);
  assert.equal(after.correct, before.correct);
  assert.equal(after.practice, 1);
});

test("復習日が来ていない単語を特訓で間違えると、level が下がり翌日に復習が来る", async () => {
  const a = await setup();
  a.ev(`userData.target1900.words[3] = { level: 3, weak: 4, correct: 4, wrong: 1,
    due: addDays(todayString(), 10), last: addDays(todayString(), -2) };`);
  a.ev(WEAK_SESSION);
  const r = a.ev(`applyResult(3, false)`);
  const s = a.ev(`({ ...userData.target1900.words[3], tomorrow: addDays(todayString(), 1) })`);
  assert.equal(r.practice, false);
  assert.equal(s.level, 1);
  assert.equal(s.weak, 6);
  assert.equal(s.due, s.tomorrow);
});

test("同じ日の2回目以降の間違いは、苦手度が +1 だけ上がり、復習は翌日に引き戻される", async () => {
  const a = await setup();
  a.ev(`userData.target1900.words[4] = { level: 2, weak: 2, correct: 2, wrong: 0,
    due: todayString(), last: addDays(todayString(), -4) };`);
  a.ev(`applyResult(4, true)`);                 // 成績として認める(復習日は先へ)
  const afterOk = a.ev(`({ ...userData.target1900.words[4] })`);
  a.ev(WEAK_SESSION);
  a.ev(`applyResult(4, false)`);                // 同じ日の間違い
  const s = a.ev(`({ ...userData.target1900.words[4], tomorrow: addDays(todayString(), 1) })`);
  assert.equal(s.weak, afterOk.weak + 1);
  assert.equal(s.level, afterOk.level, "同じ日の間違いで level まで下がっています");
  assert.equal(s.due, s.tomorrow);
});

test("1日に何度やっても定着には進めず、定着まで10日以上かかる", async () => {
  const a = await setup();
  const days = a.ev(`(function () {
    let guard = 0;
    userData.dayOffset = 0;
    while (guard++ < 30) {
      for (let i = 0; i < 5; i++) applyResult(9, true);   // 同じ日に5回
      const s = userData.target1900.words[9];
      if (s.level >= MASTERED_LEVEL) return userData.dayOffset;
      userData.dayOffset += Math.max(1, diffDays(todayString(), s.due));
    }
    return -1;
  })()`);
  assert.ok(days >= 10, "定着までの日数が短すぎます: " + days);
});

test("古文の記録を読み込み直しても、credit と practice が消えない", async () => {
  const a = await setup();
  const w = a.ev(`normalizeKobunData({ words: { 1: { level: 1, weak: 0, correct: 1, wrong: 0,
    due: "2026-12-03", last: "2026-12-03", credit: "2026-12-03", practice: 2 } } }, 0).words[1]`);
  assert.equal(w.credit, "2026-12-03");
  assert.equal(w.practice, 2);
});

test("画面から: 古文の苦手特訓で、復習日前の単語に正解しても level・復習日は動かず『練習』と表示される", async () => {
  const a = await loadApp();
  a.addUser("特訓");
  const rec = (n) => `userData.kobun315.words[${n}] = { level: 2, weak: 5, correct: 3, wrong: 2,
    due: addDays(todayString(), 5), last: addDays(todayString(), -2) };`;
  a.ev([1, 2, 3].map(rec).join("\n"));
  a.openKobunFromTop();
  const before = a.ev(`JSON.stringify(userData.kobun315.words)`);
  a.click("start-weak-training-button");
  assert.deepEqual(a.shownScreens(), ["quiz-screen"]);
  for (let i = 0; i < 3; i++) {
    a.answerCurrent(true);
    assert.match(a.$("quiz-feedback-weak").textContent, /練習/);
    a.click("quiz-next-button");
  }
  assert.deepEqual(a.shownScreens(), ["set-result-screen"]);
  const after = JSON.parse(a.ev(`JSON.stringify(userData.kobun315.words)`));
  for (const id of ["1", "2", "3"]) {
    const b = JSON.parse(before)[id];
    assert.equal(after[id].level, b.level);
    assert.equal(after[id].weak, b.weak);
    assert.equal(after[id].due, b.due);
    assert.equal(after[id].practice, 1);
  }
  assert.deepEqual(a.errors, []);
});