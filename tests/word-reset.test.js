// 「単語ごとの学習記録リセット」と「テスト用に進めた日付を元に戻す」を確かめる。
// (単語一覧と日付ボタンは、ターゲット1900と古文単語315で共通の画面・共通の関数を使う)
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

function openTarget(a) {
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
}

// 夕方の1セット(5問)を全問正解で終えて、ホームに戻る
function learnOneSet(a) {
  a.setSlot("pm");
  a.click("start-quiz-button");
  for (let i = 0; i < 5; i++) {
    a.answerCurrent(true);
    a.click("quiz-next-button");
  }
  a.click("set-home-button");
}

const resetButtons = (a) => a.document.querySelectorAll("#word-list .word-reset-button");

// ============================================================
// 関数単体
// ============================================================

test("resetWordRecord: 指定した1語だけを未学習に戻し、記録のない語は false を返す", async () => {
  const a = await loadApp();
  const out = JSON.parse(a.ev(`(() => {
    const data = defaultUserData();
    data.target1900.words[1] = { level: 2, weak: 3, correct: 2, wrong: 1, due: "2030-01-05", last: "2030-01-01" };
    data.target1900.words[2] = { level: 1, weak: 0, correct: 1, wrong: 0, due: "2030-01-02", last: "2030-01-01" };
    const r1 = resetWordRecord(data.target1900, 1);
    const r2 = resetWordRecord(data.target1900, 1);
    const r3 = resetWordRecord(data.target1900, 999);
    return JSON.stringify({ r1, r2, r3, ids: Object.keys(data.target1900.words) });
  })()`));
  assert.deepEqual(out, { r1: true, r2: false, r3: false, ids: ["2"] });
  a.finish();
});

test("rewindTestDate: 進めた日の記録だけを今日へずらし(間隔は保つ)、日付を元に戻す", async () => {
  const a = await loadApp();
  const out = JSON.parse(a.ev(`(() => {
    const today = formatDate(new Date());
    const data = defaultUserData();
    data.dayOffset = 3;
    data.target1900.words[1] = { level: 2, weak: 0, correct: 2, wrong: 0, last: addDays(today, 3), due: addDays(today, 7) };
    data.target1900.words[2] = { level: 1, weak: 0, correct: 1, wrong: 0, last: today, due: addDays(today, 1) };
    data.kobun315.words[5] = { level: 1, weak: 2, correct: 0, wrong: 1, last: addDays(today, 2), due: addDays(today, 3) };
    const shifted = rewindTestDate(data, today);
    const w = data.target1900.words, k = data.kobun315.words;
    return JSON.stringify({
      shifted: shifted,
      dayOffset: data.dayOffset,
      w1: [diffDays(today, w[1].last), diffDays(today, w[1].due)],
      w2: [diffDays(today, w[2].last), diffDays(today, w[2].due)],
      k5: [diffDays(today, k[5].last), diffDays(today, k[5].due)]
    });
  })()`));
  assert.deepEqual(out, {
    shifted: 2,
    dayOffset: 0,
    w1: [0, 4],   // 最後の学習=今日、次の復習=4日後(元の間隔 4日 を保つ)
    w2: [0, 1],   // 進めていない日の記録は、そのまま
    k5: [0, 1]
  });
  a.finish();
});

test("rewindTestDate: 日付を進めていないときは何もしない", async () => {
  const a = await loadApp();
  const out = JSON.parse(a.ev(`(() => {
    const today = formatDate(new Date());
    const data = defaultUserData();
    data.target1900.words[1] = { level: 1, weak: 0, correct: 1, wrong: 0, last: addDays(today, 5), due: addDays(today, 6) };
    const shifted = rewindTestDate(data, today);
    return JSON.stringify({ shifted: shifted, last: diffDays(today, data.target1900.words[1].last) });
  })()`));
  assert.deepEqual(out, { shifted: 0, last: 5 });
  a.finish();
});

// ============================================================
// 画面操作
// ============================================================

test("単語一覧: 学習済みの語にだけ「リセット」があり、押すとその1語だけ未学習に戻る", async () => {
  const a = await loadApp();
  a.addUser("太郎");
  openTarget(a);
  learnOneSet(a);
  assert.equal(Object.keys(a.stored("太郎").target1900.words).length, 5);

  a.click("open-words-button");
  assert.deepEqual(a.shownScreens(), ["words-screen"]);
  assert.equal(a.document.querySelectorAll("#word-list .word-row").length, 1900);
  assert.equal(resetButtons(a).length, 5, "学習済みの5語にだけボタンがあるはずです");

  a.click(resetButtons(a)[0]);   // いちばん上(1番)の語
  assert.deepEqual(Object.keys(a.stored("太郎").target1900.words).sort(), ["2", "3", "4", "5"]);
  assert.equal(resetButtons(a).length, 4);
  assert.equal(a.$("word-count-label").textContent, "1900 語を表示中");
  assert.equal(a.document.querySelector("#word-list .word-row .tag").textContent, "未学習");
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("単語リセットの確認でキャンセルすると、記録は消えない", async () => {
  const a = await loadApp();
  a.addUser("t1");
  openTarget(a);
  learnOneSet(a);
  a.click("open-words-button");

  a.window.confirm = () => false;
  a.click(resetButtons(a)[0]);
  assert.equal(Object.keys(a.stored("t1").target1900.words).length, 5);
  assert.equal(resetButtons(a).length, 5);
  a.finish();
});

test("リセットした語は、次の夕方に新単語としてもう一度出題される", async () => {
  const a = await loadApp();
  a.addUser("t2");
  openTarget(a);
  learnOneSet(a);                       // 1〜5番を学習
  a.click("open-words-button");
  a.click(resetButtons(a)[0]);          // 1番をリセット
  a.click("words-back-button");

  a.click("advance-day-button");        // 翌日の夕方
  a.setSlot("pm");
  const queue = JSON.parse(a.ev('JSON.stringify(ensureSession("pm").queue)'));
  assert.equal(queue[0], 1, "リセットした1番が、新単語の先頭に出るはずです");
  assert.ok(!queue.includes(2), "リセットしていない2番は、新単語には出ません");
  a.finish();
});

test("日付を元に戻す: 日付と、進めた日の記録が実際の今日にそろう", async () => {
  const a = await loadApp();
  a.addUser("花子");
  openTarget(a);
  assert.equal(a.$("reset-day-button").disabled, true, "日付を進めていないときは押せません");

  learnOneSet(a);                       // 実際の今日に5語
  a.click("advance-day-button");
  assert.equal(a.$("reset-day-button").disabled, false);
  assert.match(a.$("target-date-label").textContent, /テスト: \+1日/);
  learnOneSet(a);                       // 1日進めた日に、さらに5語
  assert.equal(Object.keys(a.stored("花子").target1900.words).length, 10);

  a.click("reset-day-button");
  assert.equal(a.ev("userData.dayOffset"), 0);
  assert.equal(a.stored("花子").dayOffset, 0);
  assert.doesNotMatch(a.$("target-date-label").textContent, /テスト: \+/);
  assert.equal(a.$("reset-day-button").disabled, true);
  assert.equal(
    a.ev("Object.values(userData.target1900.words).every((s) => s.last <= formatDate(new Date()) && s.due >= s.last)"),
    true,
    "未来の日付の記録が残っています"
  );
  assert.equal(Object.keys(a.stored("花子").target1900.words).length, 10, "日付を戻しても学習済みの語は消えません");
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("日付を元に戻す確認でキャンセルすると、日付は戻らない", async () => {
  const a = await loadApp();
  a.addUser("t3");
  openTarget(a);
  a.click("advance-day-button");
  a.window.confirm = () => false;
  a.click("reset-day-button");
  assert.equal(a.ev("userData.dayOffset"), 1);
  a.finish();
});

test("日付を1日戻す: 日付が1日戻り、その日の記録も1日前にずれる", async () => {
  const a = await loadApp();
  a.addUser("t4");
  openTarget(a);
  assert.equal(a.$("back-day-button").disabled, true, "日付を進めていないときは押せません");

  learnOneSet(a);                       // 実際の今日に5語
  a.click("advance-day-button");
  learnOneSet(a);                       // 1日進めた日に5語
  a.click("advance-day-button");        // +2日
  a.click("back-day-button");           // +1日に戻る
  assert.equal(a.ev("userData.dayOffset"), 1);
  a.click("back-day-button");           // +0日に戻る
  assert.equal(a.ev("userData.dayOffset"), 0);
  assert.equal(a.stored("t4").dayOffset, 0);
  assert.equal(a.$("back-day-button").disabled, true);
  assert.equal(Object.keys(a.stored("t4").target1900.words).length, 10);
  assert.equal(
    a.ev("Object.values(userData.target1900.words).every((s) => s.last <= formatDate(new Date()))"),
    true
  );
  assert.deepEqual(a.errors, []);
  a.finish();
});