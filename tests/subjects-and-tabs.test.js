// 「副教科」(家庭科・保健)のメニューと、単語帳ホームのタブ表示を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

function openTarget(a) {
  a.click("main-vocabulary-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
}

// 夕方の1セット(5問)を全問正解で終えて、ホームに戻る(今日の学習タブから始める)
function learnOneSet(a) {
  a.click(a.document.querySelector('#target-tabs .tab[data-tab="today"]'));
  a.setSlot("pm");
  a.click("start-quiz-button");
  for (let i = 0; i < 5; i++) {
    a.answerCurrent(true);
    a.click("quiz-next-button");
  }
  a.click("set-home-button");
}

const tab = (a, name) => a.document.querySelector('#target-tabs .tab[data-tab="' + name + '"]');
const openTabs = (a) => ["today", "status", "test"].filter((k) => !a.$("tab-" + k).hidden);

// ============================================================
// 副教科
// ============================================================

test("教科の「その他」は「副教科」になり、家庭科と保健を選べる", async () => {
  const a = await loadApp();
  a.addUser("t0");

  const subjects = [...a.document.querySelectorAll(".subject[data-subject]")].map((b) => b.dataset.subject);
  assert.ok(subjects.includes("副教科"), "副教科がありません");
  assert.ok(!subjects.includes("その他"), "「その他」が残っています");

  a.click(a.document.querySelector('.subject[data-subject="副教科"]'));
  assert.deepEqual(a.shownScreens(), ["course-screen"]);
  assert.equal(a.$("course-title").textContent, "副教科の科目を選択");

  const cards = () => [...a.document.querySelectorAll("#course-list .subject")];
  assert.equal(cards().length, 2);
  assert.ok(cards().some((b) => b.textContent.includes("家庭科")));
  assert.ok(cards().some((b) => b.textContent.includes("保健")));

  a.click(cards().find((b) => b.textContent.includes("家庭科")));
  assert.match(a.window.__alerts[a.window.__alerts.length - 1], /副教科・家庭科/);
  a.click(cards().find((b) => b.textContent.includes("保健")));
  assert.match(a.window.__alerts[a.window.__alerts.length - 1], /副教科・保健/);
  assert.deepEqual(a.errors, []);
  a.finish();
});

// ============================================================
// 単語帳ホームのタブ
// ============================================================

test("単語帳を開くと「今日の学習」タブが開き、各ボタンは決まったタブの中にある", async () => {
  const a = await loadApp();
  a.addUser("t1");
  openTarget(a);

  assert.deepEqual(
    [...a.document.querySelectorAll("#target-tabs .tab")].map((b) => b.textContent),
    ["今日の学習", "単語の学習状況", "テスト用"]
  );
  assert.deepEqual(openTabs(a), ["today"]);
  assert.equal(tab(a, "today").getAttribute("aria-selected"), "true");
  assert.equal(tab(a, "status").getAttribute("aria-selected"), "false");

  assert.ok(a.$("tab-today").contains(a.$("start-quiz-button")));
  assert.ok(a.$("tab-status").contains(a.$("stat-learned")));
  assert.ok(a.$("tab-status").contains(a.$("open-words-button")));
  assert.ok(a.$("tab-status").contains(a.$("start-weak-training-button")));
  assert.ok(a.$("tab-test").contains(a.$("advance-day-button")));
  assert.ok(a.$("tab-test").contains(a.$("reset-day-button")));
  assert.ok(a.$("tab-test").contains(a.$("toggle-slot-button")));
  a.finish();
});

test("タブを押すと、そのタブの内容だけが表示される", async () => {
  const a = await loadApp();
  a.addUser("t2");
  openTarget(a);

  a.click(tab(a, "status"));
  assert.deepEqual(openTabs(a), ["status"]);
  assert.ok(tab(a, "status").classList.contains("active"));
  assert.ok(!tab(a, "today").classList.contains("active"));
  assert.equal(tab(a, "status").getAttribute("aria-selected"), "true");

  a.click(tab(a, "test"));
  assert.deepEqual(openTabs(a), ["test"]);

  a.click(tab(a, "today"));
  assert.deepEqual(openTabs(a), ["today"]);
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("単語一覧から戻ると「単語の学習状況」タブ、学習を終えて戻ると「今日の学習」タブに戻る", async () => {
  const a = await loadApp();
  a.addUser("t3");
  openTarget(a);

  a.click(tab(a, "status"));
  a.click("open-words-button");
  assert.deepEqual(a.shownScreens(), ["words-screen"]);
  a.click("words-back-button");
  assert.deepEqual(a.shownScreens(), ["target-screen"]);
  assert.deepEqual(openTabs(a), ["status"]);

  learnOneSet(a);
  assert.deepEqual(a.shownScreens(), ["target-screen"]);
  assert.deepEqual(openTabs(a), ["today"]);
  assert.equal(a.$("stat-learned").textContent, "5 / 1900");
  assert.deepEqual(a.errors, []);
  a.finish();
});

test("単語帳を開き直すと、いつも「今日の学習」タブから始まる", async () => {
  const a = await loadApp();
  a.addUser("t4");
  openTarget(a);
  a.click(tab(a, "test"));
  assert.deepEqual(openTabs(a), ["test"]);

  a.click("target-back-button");
  assert.deepEqual(a.shownScreens(), ["vocabulary-screen"]);
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
  assert.deepEqual(openTabs(a), ["today"]);
  a.finish();
});

test("古文でも同じタブ表示になり、開き直すと「今日の学習」から始まる", async () => {
  const a = await loadApp();
  a.addUser("t5");
  a.openKobunFromTop();
  assert.deepEqual(openTabs(a), ["today"]);
  a.click(tab(a, "status"));
  assert.deepEqual(openTabs(a), ["status"]);

  a.click("target-back-button");
  a.click(a.document.querySelector('[data-vocabulary="重要古文単語315"]'));
  assert.deepEqual(openTabs(a), ["today"]);
  assert.deepEqual(a.errors, []);
  a.finish();
});
