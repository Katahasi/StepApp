const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const words = require("../kobun315-words.js");
const app = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

function functionBody(name) {
  const start = app.indexOf("function " + name + "(");
  assert.notEqual(start, -1, "function not found: " + name);
  const next = app.indexOf("\nfunction ", start + 10);
  return app.slice(start, next < 0 ? app.length : next);
}

test("315語をPDF掲載順で重複なく収録している", () => {
  assert.equal(words.length, 315);
  assert.equal(new Set(words.map((w) => w.id)).size, 315);
  for (const word of words) {
    assert.match(word.id, /^kobun-\d{3}$/);
    assert.ok(word.word.trim());
    assert.ok(word.meaning.trim());
  }
});

test("期末指定範囲の境界語が一致する", () => {
  assert.equal(words[40].id, "kobun-041");
  assert.equal(words[40].word, "ありがたし");
  assert.equal(words[79].id, "kobun-080");
  assert.equal(words[79].word, "ゆくりなし");
  assert.equal(words[289].id, "kobun-290");
  assert.equal(words[289].word, "のたまふ、のたまはす");
  assert.equal(words[314].id, "kobun-315");
  assert.equal(words[314].word, "御覧ず");
});

test("古文単語315はターゲット1900と同じ画面を使う", () => {
  assert.match(html, /data-vocabulary="重要古文単語315"/);
  assert.match(html, /id="target-screen"/);
  assert.match(html, /id="words-screen"/);
  assert.match(html, /id="quiz-screen"/);
  assert.match(html, /id="set-result-screen"/);
  assert.doesNotMatch(html, /id="kobun-(?:screen|quiz-screen|list-screen)"/);
  assert.match(html, /id="target-book-title"/);
});

test("両単語帳は同じ忘却曲線・出題計画・記録関数を共有する", () => {
  assert.match(app, /const INTERVALS = \[1, 4, 10, 21, 45, 90, 180\]/);
  assert.match(app, /function activeBookData\(\)/);
  assert.match(app, /function activeBookWords\(\)/);
  for (const name of ["applyResult", "buildSession", "ensureDay", "getSession", "renderTargetHome", "statusOf", "renderWordList", "recordResult", "goNext", "showSetResult"]) {
    assert.match(functionBody(name), /activeBookData|activeBookWords|activeBookWordsById|getSession|ensureSession/);
  }
  assert.match(app, /kobun315: defaultKobunData\(\)/);
  assert.match(app, /kobun315,\s*workbook/);
});

test("古文側は最初から4択で意味を選ぶ", () => {
  const load = functionBody("loadQuestion");
  const pick = functionBody("pickChoice");
  assert.match(load, /showChoices\("意味を選択してください。"\)/);
  assert.match(load, /quizInputArea\.hidden = true/);
  assert.match(load, /quizSentenceLabel\.hidden = false/);
  assert.match(load, /quizSentence\.textContent = "例文データはありません。"/);
  assert.match(pick, /current\.word\.ja/);
  assert.match(functionBody("showFeedback"), /quizFeedbackSentence\.hidden = false/);
  assert.match(pick, /recordResult\(isCorrect\)/);
  assert.match(app, /KOBUN315_BOOK_WORDS\.map\(\(w\) => w\.ja\.trim\(\)\)/);
});

test("意味の4択候補は315語の中から重複を除いて作れる", () => {
  const meanings = new Set(words.map((w) => w.meaning.trim()).filter(Boolean));
  assert.ok(meanings.size >= 4);
});

test("古文の4択生成関数は正解1つと異なる意味3つを返す", () => {
  const vm = require("node:vm");
  const buildChoices = vm.runInNewContext("(" + functionBody("buildChoices") + ")", {
    isKobunBook: () => true,
    KOBUN315_BOOK_WORDS: words.map((w) => ({ ja: w.meaning })),
    shuffle: (items) => items.slice()
  });
  const correct = words[0].meaning;
  const choices = buildChoices({ ja: correct });
  assert.equal(choices.length, 4);
  assert.equal(new Set(choices).size, 4);
  assert.equal(choices.filter((choice) => choice === correct).length, 1);
});

test("以前の古文単語IDと学習中のセッションIDを数値IDへ移行する", () => {
  assert.ok(app.includes('String(oldId).match(/^kobun-(\\d{3})$/)'));
  assert.ok(app.includes('String(value).match(/^kobun-(\\d{3})$/)'));
  assert.match(app, /queue: \(oldSession\.queue \|\| \[\]\)\.map\(convertId\)/);
  assert.match(app, /source\.plan\.mode === "all"/);
});

test("以前の学習記録と午前・夕方セッションを正しく復元する", () => {
  const vm = require("node:vm");
  const normalize = vm.runInNewContext("(" + functionBody("normalizeKobunData") + ")", {
    KOBUN315_BOOK_WORDS: words.map((word) => ({ id: word.id })),
    KOBUN315_VERSION: "quizlet-315-v1",
    INTERVALS: [1, 4, 10, 21, 45, 90, 180],
    MAX_WEAK: 10,
    defaultKobunData: () => ({ version: "v1", words: {}, plan: null }),
    formatDate: () => "2026-12-03"
  });
  const result = normalize({
    words: { "kobun-001": { seen: 3, remembered: 2, weak: 1 } },
    plan: {
      date: "2026-12-03",
      mode: "all",
      sessions: {
        am: { queue: ["kobun-001", "kobun-002"], index: 1, log: [{ id: "kobun-001", ok: true }] },
        pm: null
      }
    }
  }, 0);
  assert.equal(result.words[1].correct, 2);
  assert.equal(result.words[1].wrong, 1);
  assert.deepEqual(Array.from(result.plan.sessions.am.queue), [1, 2]);
  assert.equal(result.plan.sessions.am.log[0].id, 1);
});



test("古典の学習メニューにテスト範囲への入口がある", () => {
  assert.match(app, /"古典":\s*\[\s*\{\s*title: "単語帳"/);
  assert.match(app, /title: "テスト範囲"[\s\S]*?vocabulary: "kobun315-test"/);
  assert.match(app, /subject === "国語" && course === "古典"/);
  assert.match(app, /child\.vocabulary === "kobun315-test"/);
});

test("テスト範囲は41〜80番と290〜315番の66語だけを対象にする", () => {
  const vm = require("node:vm");
  const bookWords = words.map((word, index) => ({ id: index + 1 }));
  const kobunTestRangeWords = vm.runInNewContext("(" + functionBody("kobunTestRangeWords") + ")", {
    KOBUN315_BOOK_WORDS: bookWords
  });
  const activeWords = vm.runInNewContext("(" + functionBody("activeBookWords") + ")", {
    isKobunBook: () => true,
    activeVocabularyRange: "test",
    kobunTestRangeWords,
    KOBUN315_BOOK_WORDS: bookWords
  });
  const ids = Array.from(activeWords(), (word) => word.id);
  assert.equal(ids.length, 66);
  assert.deepEqual(ids.slice(0, 3), [41, 42, 43]);
  assert.deepEqual(ids.slice(37, 42), [78, 79, 80, 290, 291]);
  assert.deepEqual(ids.slice(-3), [313, 314, 315]);
});

test("全315語とテスト範囲の出題計画は別々に保持する", () => {
  const vm = require("node:vm");
  const activePlanKey = vm.runInNewContext("(" + functionBody("activePlanKey") + ")", {
    isKobunBook: () => true,
    activeVocabularyRange: "test"
  });
  assert.equal(activePlanKey(), "testPlan");
  const allPlanKey = vm.runInNewContext("(" + functionBody("activePlanKey") + ")", {
    isKobunBook: () => true,
    activeVocabularyRange: "all"
  });
  assert.equal(allPlanKey(), "plan");
  assert.match(functionBody("defaultKobunData"), /testPlan: null/);
  assert.match(functionBody("ensureDay"), /const key = activePlanKey\(\)/);
});

test("苦手特訓は現在の学習範囲内で苦手度4以上の単語だけを苦手度順に出題する", () => {
  const vm = require("node:vm");
  let started = false;
  const sandbox = {
    activeBookData: () => ({ words: {
      41: { weak: 7 }, 42: { weak: 2 }, 290: { weak: 5 }, 315: { weak: 9 }
    }}),
    // 今回はテスト範囲に含まれる3語だけを返す。315番は候補から除外する。
    activeBookWords: () => [{ id: 41 }, { id: 42 }, { id: 290 }],
    WEAK_THRESHOLD: 4,
    DAILY_MAX: 30,
    currentSlot: () => null,
    startQuiz: () => { started = true; },
    activeSlot: null,
    activeSessionOverride: null
  };
  const training = vm.runInNewContext("(" + functionBody("startWeakTraining") + ")", sandbox);
  training();
  assert.equal(started, true);
  assert.deepEqual(Array.from(sandbox.activeSessionOverride.queue), [41, 290]);
  assert.equal(sandbox.activeSessionOverride.slot, "weak");
  assert.equal(sandbox.activeSessionOverride.queue.length, 2);
});

test("苦手特訓ボタンが画面にあり、通常のクイズと同じ記録・回答処理を使う", () => {
  assert.match(html, /id="start-weak-training-button"/);
  assert.match(app, /startWeakTrainingButton\.addEventListener\("click", startWeakTraining\)/);
  assert.match(functionBody("startWeakTraining"), /weak >= WEAK_THRESHOLD/);
  assert.match(functionBody("startWeakTraining"), /startQuiz\(\)/);
  assert.match(functionBody("recordResult"), /applyResult\(id, success\)/);
});


test("教科メニューのテスト範囲は時刻に関係なくいつでも学習できる", () => {
  assert.match(functionBody("isAnytimeVocabularyRange"), /isKobunBook\(\) && activeVocabularyRange === "test"/);
  assert.match(functionBody("vocabularyStudySlot"), /isAnytimeVocabularyRange\(\) \? "pm" : currentSlot\(\)/);
  assert.match(functionBody("renderTargetHome"), /const anytime = isAnytimeVocabularyRange\(\)/);
  assert.match(functionBody("renderTargetHome"), /if \(anytime\)/);
  assert.match(functionBody("renderTargetHome"), /いつでも学習できます/);
  assert.match(functionBody("startQuiz"), /const slot = vocabularyStudySlot\(\)/);
  assert.match(functionBody("loadQuestion"), /テスト範囲/);
  assert.match(functionBody("showSetResult"), /今日のテスト範囲の学習は完了/);
});

test("いつでも学習できる設定は315語全体やターゲット1900の時間割を変更しない", () => {
  assert.match(functionBody("isAnytimeVocabularyRange"), /activeVocabularyRange === "test"/);
  assert.match(functionBody("vocabularyStudySlot"), /: currentSlot\(\)/);
  assert.match(functionBody("activePlanKey"), /activeVocabularyRange === "test" \? "testPlan" : "plan"/);
});
