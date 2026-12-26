// テスト特化モード(番号の範囲指定)と「日付を1日戻す」を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

function openTarget(a) {
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
}

function startRange(a, pairs) {
  const rows = a.$("custom-range-rows");
  while (rows.children.length < pairs.length) a.click("custom-range-add");
  [...rows.children].forEach((row, i) => {
    const pair = pairs[i] || ["", ""];
    row.children[0].value = String(pair[0]);
    row.children[1].value = String(pair[1]);
  });
  a.click("custom-range-start");
}

test("parseRanges: 空行は無視し、不正な入力はエラーにする", async () => {
  const a = await loadApp();
  const parse = (pairs) => JSON.parse(a.ev(`JSON.stringify(parseRanges(${JSON.stringify(pairs)}, 100))`));
  assert.deepEqual(parse([["1", "5"], ["", ""], ["100", "100"]]), { ranges: [[1, 5], [100, 100]] });
  for (const bad of [[["0", "5"]], [["5", "1"]], [["1", "101"]], [["1", ""]], [["1.5", "3"]], [["", ""]]]) {
    assert.ok(parse(bad).error, JSON.stringify(bad));
  }
  a.finish();
});

test("ターゲット1900: 指定した範囲だけが出題・集計・一覧の対象になる", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  a.setSlot("pm");
  startRange(a, [[11, 13], [101, 102]]);
  assert.equal(a.$("target-book-title").textContent, "ターゲット1900（テスト特化）");
  assert.equal(a.$("stat-learned").textContent, "0 / 5");
  assert.deepEqual(JSON.parse(a.ev('JSON.stringify(ensureSession("pm").queue)')), [11, 12, 13, 101, 102]);
  a.click("open-words-button");
  assert.equal(a.$("word-count-label").textContent, "5 語を表示中");
  assert.equal(a.$("words-back-button").textContent, "← テスト特化に戻る");
  a.click("words-back-button");
  a.click("custom-range-exit");
  assert.equal(a.$("stat-learned").textContent, "0 / 1900");
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("範囲を変えると、今日の出題が作り直される", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  a.setSlot("pm");
  startRange(a, [[1, 3]]);
  startRange(a, [[7, 8]]);
  assert.deepEqual(JSON.parse(a.ev('JSON.stringify(ensureSession("pm").queue)')), [7, 8]);
  a.finish();
});

test("不正な範囲は、メッセージを出して全範囲のままにする", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  startRange(a, [[5, 1]]);
  assert.match(a.$("custom-range-message").textContent, /開始 ≦ 終了/);
  assert.equal(a.ev("activeVocabularyRange"), "all");
  a.finish();
});

test("古文でも使え、開き直しても両方の単語帳の範囲が残る", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  startRange(a, [[1, 3]]);
  a.click("target-back-button");
  a.click("vocabulary-back-button");
  a.openKobunFromTop();
  startRange(a, [[310, 315]]);
  assert.equal(a.$("stat-learned").textContent, "0 / 6");
  const b = await loadApp({ storage: a.dumpStorage() });
  assert.deepEqual(b.stored("u").target1900.ranges, [[1, 3]]);
  assert.equal(b.ev("JSON.stringify(userData.target1900.ranges)"), "[[1,3]]");
  assert.equal(b.ev("JSON.stringify(userData.kobun315.ranges)"), "[[310,315]]");
  a.finish();
  b.finish();
});

test("日付を1日戻すボタンは1つだけで、日付と記録を戻し、古い出題計画を残さない", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  assert.equal(a.$("kobun-back-day"), null);
  assert.equal(a.$("back-day-button").disabled, true);
  a.setSlot("pm");
  startRange(a, [[1, 3]]);               // 今日の customPlan を作る
  a.click("advance-day-button");
  a.ev("applyResult(1, true); saveUserData();");
  a.ev(`userData.kobun315.testPlan = { date: "2000-01-01", sessions: {} };`);
  a.click("back-day-button");
  assert.equal(a.ev("userData.dayOffset"), 0);
  assert.equal(a.ev("userData.target1900.words[1].last === todayString()"), true);
  assert.equal(a.ev("userData.kobun315.testPlan"), null);
  // 画面の再描画で作り直された計画には、戻した後の状態が反映される
  assert.deepEqual(JSON.parse(a.ev('JSON.stringify(userData.target1900.customPlan.sessions.pm.queue)')), [2, 3]);
  assert.deepEqual(a.errors, []);
  a.finish();
});
