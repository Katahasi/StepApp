// 出題リストの作り方(午前=復習 / 夕方=新単語)と、開き直しても今日の進み具合が残ることを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const compose = (a, due, total, slot) => JSON.parse(a.ev(`(() => {
  const records = {};
  for (let i = 1; i <= ${due}; i++) records[i] = { level: 1, weak: 0, due: "2026-01-01" };
  const ids = Array.from({ length: ${total} }, (_, i) => i + 1);
  return JSON.stringify(composeSession(records, ids, "${slot}", "2026-01-01"));
})()`));

test("午前は復習だけで、最大30問", async () => {
  const a = await loadApp();
  const s = compose(a, 45, 100, "am");
  assert.deepEqual([s.reviewCount, s.newCount, s.queue.length, s.backlog], [30, 0, 30, 45]);
  a.finish();
});

test("夕方は復習待ちの数に応じて新単語を減らし、多すぎると復習にあてる", async () => {
  const a = await loadApp();
  for (const [due, newCount, reviewCount] of [[0, 20, 0], [11, 15, 0], [21, 10, 0], [41, 5, 0], [61, 0, 30]]) {
    const s = compose(a, due, 200, "pm");
    assert.deepEqual([s.newCount, s.reviewCount], [newCount, reviewCount], "復習待ち " + due);
  }
  a.finish();
});

test("新単語がなくなったら、夕方は復習になる", async () => {
  const a = await loadApp();
  const s = compose(a, 8, 8, "pm");
  assert.deepEqual([s.newCount, s.reviewCount], [0, 8]);
  a.finish();
});

for (const [name, open] of [
  ["ターゲット1900", (a) => { a.click("main-vocabulary-button"); a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]')); }],
  ["古文315", (a) => a.openKobunFromTop()],
  ["古文テスト範囲", (a) => a.openKobunTestRange()]
]) {
  test(name + ": ページを開き直しても、今日の学習の進み具合が残る", async () => {
    const a = await loadApp();
    a.addUser("u");
    open(a);
    a.setSlot("pm");
    a.click("start-quiz-button");
    for (let i = 0; i < 5; i++) { a.answerCurrent(true); a.click("quiz-next-button"); }
    a.click("set-home-button");
    const summary = a.$("today-summary").textContent;
    assert.match(summary, /^5 \/ /);

    const b = await loadApp({ storage: a.dumpStorage() });
    open(b);
    assert.equal(b.$("today-summary").textContent, summary);
    assert.deepEqual(b.errors, []);
    a.finish(); b.finish();
  });
}
