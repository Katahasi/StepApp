// ターゲット1900の単語データと、4択用の単語プールが壊れていないかを確かめる。
// (data-integrity.test.js の重複していた部分を、ここにまとめました)
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function load() {
  const a = await loadApp();
  const words = JSON.parse(a.ev("JSON.stringify(TARGET1900_WORDS)"));
  const pool = JSON.parse(a.ev("JSON.stringify(ALL_TARGET1900_NAMES)"));
  const distractors = JSON.parse(a.ev("JSON.stringify(DISTRACTOR_WORDS)"));
  return { words, pool, distractors };
}

test("1900語が、見出し番号1から連続して並び、単語が重複していない", async () => {
  const { words } = await load();
  assert.equal(words.length, 1900);
  words.forEach((w, i) => assert.equal(w.id, i + 1, "番号が飛んでいます: " + w.word));
  assert.equal(new Set(words.map((w) => w.word)).size, words.length, "単語が重複しています");
});

test("各単語に必須項目があり、例文の穴(___)がちょうど1つある", async () => {
  const { words } = await load();
  for (const w of words) {
    for (const key of ["word", "pos", "ja", "ex", "exJa"]) {
      assert.ok(typeof w[key] === "string" && w[key].trim(), w.id + " " + w.word + ": " + key + " が空です");
    }
    assert.equal(w.ex.split("___").length - 1, 1, w.id + " " + w.word + ": 例文の穴が1つではありません");
  }
});

test("4択用の単語プールは、出題する単語をすべて含み、重複しない", async () => {
  const { words, pool, distractors } = await load();
  assert.equal(new Set(pool).size, pool.length, "プールに重複があります");
  const poolSet = new Set(pool);
  const missing = words.filter((w) => !poolSet.has(w.word)).map((w) => w.word);
  assert.deepEqual(missing, [], "プールにない出題単語: " + missing.join(", "));
  const wordSet = new Set(words.map((w) => w.word));
  assert.ok(distractors.every((d) => !wordSet.has(d)), "まちがい専用語に出題単語が混ざっています");
});

test("4択用の単語プール(1900語)は、出題用データと同じ順番で対応し、まちがい専用の語は0", async () => {
  const { words, pool, distractors } = await load();
  assert.equal(pool.length, 1900);
  const mismatch = words.filter((w, i) => pool[i] !== w.word).map((w) => w.id + ":" + w.word);
  assert.deepEqual(mismatch, [], "words-pool.js と target1900-words.js で単語が食い違っています");
  assert.deepEqual(distractors, [], "全語を入れたので、まちがい専用の単語は 0 のはずです");
});

test("4択は正解1つ+同じ単語を含まない3つになる(全単語)", async () => {
  const a = await loadApp();
  const bad = a.ev(`
    TARGET1900_WORDS.filter((w) => {
      activeVocabularyBook = "target1900";
      const c = buildChoices(w);
      return c.length !== 4 || new Set(c).size !== 4 || c.filter((x) => x === w.word).length !== 1;
    }).map((w) => w.word)
  `);
  assert.deepEqual(Array.from(bad), []);
});
