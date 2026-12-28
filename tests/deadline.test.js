// テスト特化モードの「ボタンで開く」「期限(何月何日までに終える)」を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const json = (a, code) => JSON.parse(a.ev("JSON.stringify(" + code + ")"));

function openTarget(a) {
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
}

// テスト特化モードの入力欄を埋める(deadlineDays: 今日から何日後を期限にするか / null なら期限なし)
function fillMode(a, pairs, deadlineDays) {
  a.click("custom-range-toggle");
  const rows = a.$("custom-range-rows");
  while (rows.children.length < pairs.length) a.click("custom-range-add");
  [...rows.children].forEach((row, i) => {
    const pair = pairs[i] || ["", ""];
    row.children[0].value = String(pair[0]);
    row.children[1].value = String(pair[1]);
  });
  a.$("custom-deadline-input").value =
    deadlineDays === null ? "" : a.ev("addDays(todayString(), " + deadlineDays + ")");
}

function startMode(a, pairs, deadlineDays) {
  fillMode(a, pairs, deadlineDays);
  a.click("custom-range-start");
}

// ============================================================
// 関数単体
// ============================================================

test("minMasteryDays: 新しい1語が定着するまで、最短で19日", async () => {
  const a = await loadApp();
  assert.equal(a.ev("minMasteryDays()"), 19);
  a.finish();
});

test("deadlinePlan: 期限までに新単語を始められる日数と、毎日のペースを返す", async () => {
  const a = await loadApp();
  assert.deepEqual(json(a, 'deadlinePlan("2026-01-01", "2026-02-01", 100)'), { daysLeft: 31, introDays: 13, perDay: 8 });
  assert.deepEqual(json(a, 'deadlinePlan("2026-01-01", "2026-01-11", 100)'), { daysLeft: 10, introDays: -8, perDay: null });
  a.finish();
});

test("composeSession: 期限に間に合わせるには新単語を増やし、1日30問までにする", async () => {
  const a = await loadApp();
  const newCount = (total, deadline) => a.ev(`(() => {
    const ids = Array.from({ length: ${total} }, (_, i) => i + 1);
    return composeSession({}, ids, "pm", "2026-01-01", ${JSON.stringify(deadline)}).newCount;
  })()`);
  assert.equal(newCount(300, null), 20, "期限なしは、ふだんの20問");
  assert.equal(newCount(300, "2026-02-01"), 24, "期限に間に合わせるため、24問に増える");
  assert.equal(newCount(300, "2026-01-11"), 30, "間に合わないときは、上限の30問");
  assert.equal(newCount(2000, "2026-02-01"), 30, "必要な数が多くても、上限の30問");
  assert.equal(newCount(300, "2025-12-01"), 20, "過ぎた期限は無視する");
  assert.equal(newCount(10, "2026-02-01"), 10, "残りが少ないときは、増やさない");
  a.finish();
});

test("estimateMasteryDays: 期限つきだと、期限に間に合うペースで進める", async () => {
  const a = await loadApp();
  const est = (deadline) => {
    const days = a.ev(`estimateMasteryDays({
      records: {}, ids: Array.from({ length: 100 }, (_, i) => i + 1),
      today: "2026-01-01", deadline: ${JSON.stringify(deadline)}
    })`);
    assert.notEqual(days, null);
    return days;
  };
  assert.ok(est(null) > 22, "期限なしのふだんのペースでは、22日に間に合わない");
  assert.ok(est("2026-01-23") <= 22, "22日後の期限なら、間に合うペースになる");
  assert.ok(est("2026-01-22") > 21, "21日後の期限は、1日30問でも間に合わない");
  a.finish();
});

// ============================================================
// 実際に毎日全問正解で進めた日数と、見積もりが一致するか
// ============================================================

async function setupPlay(deadlineDays) {
  const a = await loadApp();
  a.addUser("u");
  const deadline = deadlineDays === null ? "null" : "addDays(todayString(), " + deadlineDays + ")";
  a.ev(`activeVocabularyBook = "target1900"; activeVocabularyRange = "custom"; userData.testSlot = "am";
        userData.target1900.ranges = [[1, 100]];
        userData.target1900.deadline = ${deadline};`);
  return a;
}

const estimateNow = (a) => a.ev(`(() => {
  const t = userData.target1900, plan = t.customPlan, today = todayString();
  return estimateMasteryDays({
    records: t.words, ids: activeBookWords().map((w) => w.id), today,
    sessions: plan && plan.date === today ? plan.sessions : null,
    amAvailable: true, deadline: activeDeadline()
  });
})()`);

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

for (const days of [22, 21]) {
  test("期限が" + days + "日後でも、見積もりは実際に毎日全問正解して進めた日数と一致する", async () => {
    const a = await setupPlay(days);
    const expected = estimateNow(a);
    assert.equal(playThrough(a), expected);
    a.finish();
  });
}

// ============================================================
// 画面
// ============================================================

test("テスト特化モードは、「学習を始める」の隣のボタンを押すと出て、定着までの日数は同じパネルにある", async () => {
  const a = await loadApp();
  a.addUser("t1");
  openTarget(a);
  assert.equal(a.$("custom-range-panel").hidden, true, "最初は閉じています");
  assert.ok(a.$("start-quiz-button").parentElement === a.$("custom-range-toggle").parentElement, "同じ並びにあるはずです");
  assert.ok(a.$("start-quiz-button").closest(".panel").contains(a.$("mastery-estimate")));
  assert.ok(a.$("tab-today").contains(a.$("custom-range-panel")));

  a.click("custom-range-toggle");
  assert.equal(a.$("custom-range-panel").hidden, false);
  a.click("custom-range-toggle");
  assert.equal(a.$("custom-range-panel").hidden, true);
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("古文のテスト範囲では、テスト特化モードのボタンを出さない", async () => {
  const a = await loadApp();
  a.addUser("t2");
  a.openKobunTestRange();
  assert.equal(a.$("custom-range-toggle").hidden, true);
  a.finish();
});

test("期限つきで始める: 設定が保存され、新単語が増え、間に合うと表示される", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  a.setSlot("pm");
  startMode(a, [[1, 100]], 22);

  const deadline = a.ev("addDays(todayString(), 22)");
  assert.equal(a.stored("u").target1900.deadline, deadline);
  assert.equal(a.$("custom-range-panel").hidden, true, "始めたらパネルは閉じます");
  assert.match(a.$("custom-range-toggle").textContent, /ON/);
  assert.match(a.$("deadline-summary").textContent, /^期限 \d{4}-\d{2}-\d{2}\(あと 22 日\): 間に合います/);
  assert.equal(a.ev('ensureSession("pm").queue.length'), 25, "期限に間に合わせるため、20問より増えます");
  assert.match(a.$("today-detail").textContent, /期限に間に合わせる/);
  assert.match(a.$("mastery-estimate").textContent, /^選んだ範囲の100語: 最短であと \d+ 日/);

  // 開き直しても期限が残る
  const b = await loadApp({ storage: a.dumpStorage() });
  assert.equal(b.ev("userData.target1900.deadline"), deadline);
  assert.deepEqual([...a.errors, ...b.errors], []);
  a.finish();
  b.finish();
});

test("期限なしで始めると、ふだんのペース(20問)で、期限の表示は空になる", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  a.setSlot("pm");
  startMode(a, [[1, 100]], null);
  assert.equal(a.stored("u").target1900.deadline, null);
  assert.equal(a.$("deadline-summary").textContent, "");
  assert.equal(a.ev('ensureSession("pm").queue.length'), 20);
  a.finish();
});

test("間に合わない期限は、そのことが表示される", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  a.setSlot("pm");
  startMode(a, [[1, 100]], 21);
  assert.match(a.$("deadline-summary").textContent, /間に合いません/);
  assert.equal(a.ev('ensureSession("pm").queue.length'), 30, "間に合わなくても、1日30問までは進めます");
  a.finish();
});

test("今日以前の期限は受け付けず、モードも始まらない", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  fillMode(a, [[1, 100]], 0);
  a.click("custom-range-start");
  assert.match(a.$("custom-range-message").textContent, /明日以降/);
  assert.equal(a.ev("activeVocabularyRange"), "all");
  assert.equal(a.$("custom-range-panel").hidden, false, "エラーのときはパネルを開いたままにします");
  a.finish();
});

test("期限を空欄にして始め直すと、期限が消える", async () => {
  const a = await loadApp();
  a.addUser("u");
  openTarget(a);
  startMode(a, [[1, 100]], 22);
  assert.ok(a.stored("u").target1900.deadline);

  a.click("custom-range-toggle");
  assert.equal(a.$("custom-deadline-input").value, a.stored("u").target1900.deadline, "前回の期限が入力欄に入っています");
  a.$("custom-deadline-input").value = "";
  a.click("custom-range-start");
  assert.equal(a.stored("u").target1900.deadline, null);
  assert.equal(a.$("deadline-summary").textContent, "");
  a.finish();
});

test("古文の記録を読み込み直しても、期限が消えない", async () => {
  const a = await loadApp();
  a.addUser("u");
  a.ev('userData.kobun315.deadline = "2030-01-01"; saveUserData();');
  const b = await loadApp({ storage: a.dumpStorage() });
  assert.equal(b.ev("userData.kobun315.deadline"), "2030-01-01");
  a.finish();
  b.finish();
});
