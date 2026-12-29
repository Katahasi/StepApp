// jsdom で index.html を実際に動かし、古文単語帳の画面を操作して確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const inTestRange = (id) => (id >= 41 && id <= 80) || (id >= 290 && id <= 315);

// 1セット(5問)を解いて、結果画面→ホームに戻る
function playOneSet(a, correctPattern) {
  a.click("start-quiz-button");
  assert.deepEqual(a.shownScreens(), ["quiz-screen"]);
  for (let i = 0; i < 5; i++) {
    a.answerCurrent(correctPattern(i));
    a.click("quiz-next-button");
  }
  assert.deepEqual(a.shownScreens(), ["set-result-screen"]);
}

test("古文ホームを開いても例外が出ない(最初の画面から)", async () => {
  const a = await loadApp();
  a.addUser("t1");
  a.openKobunFromTop();
  assert.deepEqual(a.shownScreens(), ["target-screen"]);
  assert.equal(a.$("target-book-title").textContent, "重要古文単語315");
  assert.equal(a.$("stat-learned").textContent, "0 / 315");
  assert.deepEqual(a.errors, []);
  assert.deepEqual(a.window.__alerts, []);
});

test("古文ホームを開いても例外が出ない(国語→古典→テスト範囲から)", async () => {
  const a = await loadApp();
  a.addUser("t2");
  a.openKobunTestRange();
  assert.deepEqual(a.shownScreens(), ["target-screen"]);
  assert.equal(a.$("target-book-title").textContent, "重要古文単語315（テスト範囲）");
  assert.equal(a.$("stat-learned").textContent, "0 / 66");
  assert.deepEqual(a.errors, []);
});

test("シナリオ1: 新規ユーザーが最初の画面から古文を開き、1セットを終えて結果を見る", async () => {
  const a = await loadApp();
  a.addUser("太郎");
  a.openKobunFromTop();
  a.setSlot("pm");
  a.click("start-quiz-button");

  // 1問目: 正解 → 「正解！」。Enterで次へ進める
  a.answerCurrent(true);
  assert.equal(a.$("quiz-feedback-title").textContent, "⭕ 正解！");
  a.key("Enter");
  // 2問目: 不正解
  a.answerCurrent(false);
  assert.equal(a.$("quiz-feedback-title").textContent, "❌ 不正解");
  a.key("Enter");
  for (let i = 0; i < 3; i++) { a.answerCurrent(true); a.key("Enter"); }

  assert.deepEqual(a.shownScreens(), ["set-result-screen"]);
  assert.equal(a.$("set-result-score").textContent, "4 / 5 問 正解");
  assert.equal(a.$("set-result-list").children.length, 5);
  a.click("set-home-button");
  assert.equal(a.$("today-summary").textContent, "5 / 20 問 完了");
  assert.equal(a.$("stat-learned").textContent, "5 / 315");
  assert.deepEqual(a.errors, []);
});

test("統計の数字を押すと、古文でも絞り込み済みの一覧が開く", async () => {
  const a = await loadApp();
  a.addUser("t3");
  a.openKobunFromTop();
  a.setSlot("pm");
  playOneSet(a, (i) => i !== 0);       // 1問だけ間違える → 苦手度2(閾値4未満)
  a.click("set-home-button");
  a.click(a.document.querySelector('.stat[data-filter="learned"]'));
  assert.deepEqual(a.shownScreens(), ["words-screen"]);
  assert.equal(a.$("word-count-label").textContent, "5 語を表示中");
  assert.equal(a.$("words-back-button").textContent, "← 重要古文単語315に戻る");
  a.click("words-back-button");
  assert.deepEqual(a.shownScreens(), ["target-screen"]);
});

test("シナリオ2: 全315語と期末範囲を行き来しても、午前・夕方の進捗が消えず、範囲の一覧は66語だけ", async () => {
  const a = await loadApp();
  a.addUser("花子");

  // 全315語: 夕方を1セット
  a.openKobunFromTop();
  a.setSlot("pm");
  playOneSet(a, () => true);
  a.click("set-home-button");
  assert.match(a.$("session-overview").textContent, /夕方\(新単語\): 5 \/ 20 問/);

  // 期末範囲: 夕方を1セット(範囲内の語だけが出る)
  a.click("target-back-button"); a.click("vocabulary-back-button");
  a.openKobunTestRange();
  assert.match(a.$("session-overview").textContent, /夕方\(新単語\): まだ始めていません/);
  playOneSet(a, () => true);
  const rangeQueue = a.ev("getSession().queue");
  assert.ok(rangeQueue.length > 0 && rangeQueue.every(inTestRange), "範囲外の語が出題されている");
  a.click("set-home-button");
  assert.match(a.$("session-overview").textContent, /夕方\(新単語\): 5 \/ 20 問/);
  assert.equal(a.$("stat-learned").textContent, "5 / 66");
  a.click("open-words-button");
  assert.equal(a.$("word-count-label").textContent, "66 語を表示中");
  assert.equal(a.$("word-list").children.length, 66);

  // 全315語に戻っても、先に進めた進捗は保たれている
  a.click("words-back-button"); a.click("target-back-button");
  a.click("list-back-button"); a.click("learning-back-button"); a.click("back-button");
  a.openKobunFromTop();
  assert.match(a.$("session-overview").textContent, /夕方\(新単語\): 5 \/ 20 問/);
  assert.equal(a.$("stat-learned").textContent, "10 / 315");

  // ブラウザを開き直しても保たれる
  const saved = a.dumpStorage();
  const b = await loadApp({ storage: saved });
  assert.deepEqual(b.shownScreens(), ["subject-screen"]);
  b.openKobunFromTop();
  assert.match(b.$("session-overview").textContent, /夕方\(新単語\): 5 \/ 20 問/);
  b.click("target-back-button"); b.click("vocabulary-back-button");
  b.openKobunTestRange();
  assert.match(b.$("session-overview").textContent, /夕方\(新単語\): 5 \/ 20 問/);
  assert.deepEqual([...a.errors, ...b.errors], []);
});

test("シナリオ3: 日付を進めると、忘却曲線にもとづく復習が午前に出題される", async () => {
  const a = await loadApp();
  a.addUser("次郎");
  a.openKobunFromTop();
  a.setSlot("pm");
  playOneSet(a, (i) => i !== 2);                 // 5問中1問を間違える
  const learnedIds = a.ev("getSession().queue.slice(0, 5)");
  a.click("set-home-button");

  // 同じ日の午前: まだ復習は出ない
  a.setSlot("am");
  assert.equal(a.$("today-summary").textContent, "午前の復習はありません");

  // 1日進める → 5語とも復習待ちになる(正解は1日後、不正解も翌日)
  a.click("advance-day-button");
  assert.equal(a.$("stat-due").textContent, "5");
  assert.match(a.$("today-summary").textContent, /^0 \/ 5 問 完了$/);
  a.click("start-quiz-button");
  const reviewQueue = a.ev("getSession().queue");
  assert.deepEqual([...reviewQueue].sort((x, y) => x - y), [...learnedIds].sort((x, y) => x - y));
  assert.equal(a.$("quiz-badge").textContent, "復習");
  // 苦手度の高い(間違えた)語が先頭
  assert.equal(reviewQueue[0], learnedIds[2]);
  assert.deepEqual(a.errors, []);
});

test("古文の苦手特訓は、間違えた語(苦手度4以上)だけを出す", async () => {
  const a = await loadApp();
  a.addUser("t4");
  a.openKobunFromTop();
  a.setSlot("pm");
  playOneSet(a, (i) => i >= 2);      // 2問不正解 → 苦手度2
  a.click("set-home-button");
  assert.equal(a.$("stat-weak").textContent, "0");
  // 翌日の午前に同じ2語をもう一度間違えて、苦手度を4に上げる
  a.click("advance-day-button");
  a.setSlot("am");
  a.click("start-quiz-button");
  const q = a.ev("getSession().queue.slice(0, 5)");
  for (let i = 0; i < 5; i++) {
    const weakBefore = a.ev("userData.kobun315.words[current.word.id].weak");
    a.answerCurrent(weakBefore < 2);   // 苦手度2の語だけ間違える
    a.click("quiz-next-button");
  }
  a.click("set-home-button");
  assert.equal(a.$("stat-weak").textContent, "2");
  a.click("start-weak-training-button");
  assert.deepEqual(a.shownScreens(), ["quiz-screen"]);
  assert.equal(a.ev("getSession().queue.length"), 2);
  assert.deepEqual(a.errors, []);
  assert.ok(q.length === 5);
});

test("シナリオ4: 管理者画面で古文の記録だけをリセットできる(ターゲットは残る)", async () => {
  const a = await loadApp({ adminPassword: "test-pass" });
  a.addUser("管理対象");
  // 古文を1セット
  a.openKobunFromTop();
  a.setSlot("pm");
  playOneSet(a, () => true);
  a.click("set-home-button");
  // ターゲット1900も1セット(入力問題: 正解を入力)
  a.click("target-back-button");
  a.click(a.document.querySelector('[data-vocabulary="ターゲット1900"]'));
  a.setSlot("pm");
  a.click("start-quiz-button");
  for (let i = 0; i < 5; i++) { a.answerCurrent(true); a.click("quiz-next-button"); }
  a.click("set-home-button");
  assert.equal(a.stored("管理対象").target1900.words && Object.keys(a.stored("管理対象").target1900.words).length, 5);
  assert.equal(Object.keys(a.stored("管理対象").kobun315.words).length, 5);

  // 管理者ログイン → 集計に古文が出る
  a.click("admin-open-button");
  a.$("admin-password-input").value = "test-pass";
  a.click("admin-login-button");
  for (let i = 0; i < 100 && a.$("admin-panel").hidden; i++) await a.flush();
  assert.equal(a.$("admin-panel").hidden, false, "ログインできていません: " + a.$("admin-login-message").textContent);
  assert.match(a.$("admin-user-summary").textContent, /古文単語315: 5 語を学習済み/);
  assert.match(a.$("admin-user-summary").textContent, /ターゲット1900: 5 語を学習済み/);

  // 古文だけリセット
  a.click("admin-reset-kobun");
  const after = a.stored("管理対象");
  assert.deepEqual(after.kobun315.words, {});
  assert.equal(after.kobun315.plan, null);
  assert.equal(Object.keys(after.target1900.words).length, 5, "ターゲットの記録まで消えています");
  assert.equal(after.dayOffset, 0);
  assert.match(a.$("admin-user-summary").textContent, /古文単語315: 0 語を学習済み/);

  // 「学習記録をすべてリセット」でもターゲットと古文の両方が消える
  a.click("admin-reset-all");
  const all = a.stored("管理対象");
  assert.deepEqual(all.target1900.words, {});
  assert.deepEqual(all.kobun315.words, {});
  assert.deepEqual(a.errors, []);
});

test("管理者パスワードが違うと、管理者メニューは開かない", async () => {
  const a = await loadApp({ adminPassword: "test-pass" });
  a.addUser("t5");
  a.click("admin-open-button");
  a.$("admin-password-input").value = "wrong";
  a.click("admin-login-button");
  await a.flush();
  assert.equal(a.$("admin-panel").hidden, true);
});
