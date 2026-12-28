// 単語帳ホームの表示(今日の学習の文言・見積もり・プログレスバー・期限)を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function setup() {
  const a = await loadApp();
  a.addUser("u");
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
  a.setSlot("pm");
  return a;
}

function startMode(a, deadlineDays) {
  a.click("custom-range-toggle");
  const [from, to] = a.$("custom-range-rows").children[0].children;
  from.value = "1";
  to.value = "100";
  a.$("custom-deadline-input").value =
    deadlineDays === null ? "" : a.ev("addDays(todayString(), " + deadlineDays + ")");
  a.click("custom-range-start");
}

test("ホームを開くと、例外なく「今日の学習」の文言と見積もりが出る", async () => {
  const a = await setup();
  assert.deepEqual(a.errors, []);
  assert.equal(a.$("today-summary").textContent, "0 / 20 問 完了");
  assert.match(a.$("today-detail").textContent, /夕方の新単語: 20 問/);
  assert.match(a.$("session-overview").textContent, /今日の進み具合/);
  assert.match(a.$("mastery-estimate").textContent, /^全1900語: 最短であと \d+ 日/);
  a.finish();
});

test("1セット終えると、今日のプログレスバーが進む", async () => {
  const a = await setup();
  assert.equal(a.$("today-progress-bar").style.width, "0%");
  a.click("start-quiz-button");
  for (let i = 0; i < 5; i++) {
    a.answerCurrent(true);
    a.click("quiz-next-button");
  }
  a.click("set-home-button");
  assert.equal(a.$("today-progress-bar").style.width, "25%");
  assert.deepEqual(a.errors, []);
  a.finish();
});

for (const [name, days] of [["期限あり", 60], ["期限なし", null]]) {
  test("テスト特化モード(" + name + ")でも、何日で終わるかが出る", async () => {
    const a = await setup();
    startMode(a, days);
    assert.match(a.$("mastery-estimate").textContent, /^選んだ範囲の100語: 最短であと \d+ 日/);
    assert.deepEqual(a.errors, []);
    a.finish();
  });
}

test("期限が短すぎると、そう表示される", async () => {
  const a = await setup();
  startMode(a, 5);
  assert.match(a.$("deadline-summary").textContent, /期限が短すぎます/);
  a.finish();
});

test("期限に間に合うときは、見積もりの日数も期限内になる", async () => {
  const a = await setup();
  startMode(a, 22);
  assert.match(a.$("deadline-summary").textContent, /間に合います/);
  const days = Number(a.$("mastery-estimate").textContent.match(/あと (\d+) 日/)[1]);
  assert.ok(days <= 22, "見積もりが期限を超えています: " + days);
  a.finish();
});

test("数式: 符号より累乗を先に計算する", async () => {
  const a = await loadApp();
  const parse = (s) => a.ev("parsePhysicsExpression(" + JSON.stringify(s) + ")");
  assert.equal(parse("-2^2"), -4);
  assert.equal(parse("(-2)^2"), 4);
  assert.equal(parse("2^-1"), 0.5);
  assert.equal(parse("2^3^2"), 512);
  assert.equal(parse("√4^2"), 4);
  a.finish();
});

test("日付を戻すと、成績を認めた日(credit)も一緒に戻る", async () => {
  const a = await loadApp();
  a.addUser("u");
  a.ev(`userData.dayOffset = 1; applyResult(1, true); stepBackOneDay();`);
  assert.equal(a.ev("userData.target1900.words[1].credit === todayString()"), true);
  a.ev(`userData.dayOffset = 2; applyResult(2, true); rewindTestDate(userData, formatDate(new Date()));`);
  assert.equal(a.ev("userData.target1900.words[2].credit === todayString()"), true);
  a.finish();
});
