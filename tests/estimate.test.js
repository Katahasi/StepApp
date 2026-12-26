// 「全部定着するまで最短で何日か」の見積もりを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function setup() {
  const a = await loadApp();
  a.addUser("u");
  a.ev(`activeVocabularyBook = "target1900"; activeVocabularyRange = "custom"; userData.testSlot = "am";`);
  return a;
}
const setRange = (a, n) => a.ev(`userData.target1900.ranges = [[1, ${n}]];`);
const estimate = (a, amAvailable = true) => a.ev(`(() => {
  const t = userData.target1900, plan = t.customPlan, today = todayString();
  return estimateMasteryDays({
    records: t.words, ids: activeBookWords().map((w) => w.id), today,
    sessions: plan && plan.date === today ? plan.sessions : null,
    amAvailable: ${amAvailable}
  });
})()`);

// 本物の出題と記録の関数で、毎日全問正解したときに全部定着するまでの日数
const playThrough = (a) => a.ev(`(() => {
  const ids = activeBookWords().map((w) => w.id);
  for (let day = 0; day < 1000; day++) {
    for (const slot of ["am", "pm"]) {
      activeSlot = slot;
      const s = ensureSession(slot);
      while (s.index < s.queue.length) { applyResult(s.queue[s.index], true); s.index++; }
    }
    if (ids.every((id) => (userData.target1900.words[id] || {}).level >= MASTERED_LEVEL)) return day;
    userData.dayOffset++;
  }
})()`);

test("新しい1語は、0・1・6・19日目に正解して定着する", async () => {
  const a = await setup();
  setRange(a, 1);
  assert.equal(estimate(a), 19);
  a.finish();
});

for (const n of [5, 100, 400]) {
  test(n + "語: 見積もりは、実際に毎日全問正解して進めた日数と一致する", async () => {
    const a = await setup();
    setRange(a, n);
    const expected = estimate(a);
    assert.equal(playThrough(a), expected);
    a.finish();
  });
}

test("途中の状態(今日の出題の一部だけ解いた・苦手あり)からでも一致する", async () => {
  const a = await setup();
  setRange(a, 120);
  a.ev(`for (let i = 1; i <= 40; i++) applyResult(i, i % 3 !== 0);
        userData.dayOffset = 2;
        activeSlot = "pm";
        const s = ensureSession("pm");
        for (let i = 0; i < 7; i++) { applyResult(s.queue[s.index], false); s.index++; }`);
  const expected = estimate(a);
  assert.equal(playThrough(a), expected);
  a.finish();
});

test("見積もりは、保存されている記録と今日の出題を変えない", async () => {
  const a = await setup();
  setRange(a, 50);
  a.ev(`for (let i = 1; i <= 10; i++) applyResult(i, true); ensureSession("pm");`);
  const before = a.ev("JSON.stringify(userData)");
  estimate(a);
  assert.equal(a.ev("JSON.stringify(userData)"), before);
  a.finish();
});

test("午前の時間が過ぎていると、今日の午前の出題は数えない", async () => {
  const a = await setup();
  assert.equal(a.ev(`isMorningStillAvailable(null, 11)`), true);
  assert.equal(a.ev(`isMorningStillAvailable(null, 12)`), false);
  assert.equal(a.ev(`isMorningStillAvailable("am", 20)`), true);
  assert.equal(a.ev(`isMorningStillAvailable("pm", 7)`), false);
  setRange(a, 200);
  assert.ok(estimate(a, false) >= estimate(a, true));
  a.finish();
});

test("全部定着していれば0日、範囲外の記録は影響しない", async () => {
  const a = await setup();
  setRange(a, 3);
  a.ev(`for (let i = 1; i <= 3; i++) userData.target1900.words[i] =
          { level: 4, weak: 0, correct: 4, wrong: 0, due: "2999-01-01", last: "2000-01-01" };
        userData.target1900.words[500] = { level: 0, weak: 9, correct: 0, wrong: 5, due: "2000-01-01", last: "2000-01-01" };`);
  assert.equal(estimate(a), 0);
  a.ev("renderTargetHome()");
  assert.equal(a.$("mastery-estimate").textContent, "選んだ範囲の3語: すべて定着しています");
  a.finish();
});

test("復習の順番: 苦手度 → 復習日の古さ → 段階の低さ", async () => {
  const a = await setup();
  const order = a.ev(`dueOrder([1, 2, 3, 4], {
    1: { weak: 0, due: "2026-01-02", level: 1 },
    2: { weak: 0, due: "2026-01-01", level: 2 },
    3: { weak: 0, due: "2026-01-01", level: 1 },
    4: { weak: 5, due: "2026-01-03", level: 3 }
  }).join()`);
  assert.equal(order, "4,3,2,1");
  a.finish();
});

test("画面: 全範囲・テスト特化・古文で表示が切り替わる", async () => {
  const a = await loadApp();
  a.addUser("u");
  const text = () => a.$("mastery-estimate").textContent;
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
  a.setSlot("pm");
  assert.match(text(), /^全1900語: 最短であと \d+ 日\(\d{4}-\d{2}-\d{2}\)$/);
  const [from, to] = a.$("custom-range-rows").children[0].children;
  from.value = "1"; to.value = "1";
  a.click("custom-range-start");
  assert.match(text(), /^選んだ範囲の1語: 最短であと 19 日/);
  a.click("target-back-button"); a.click("vocabulary-back-button");
  a.openKobunTestRange();
  assert.match(text(), /^選んだ範囲の66語: 最短であと \d+ 日/);
  assert.deepEqual(a.errors, []);
  a.finish();
});
