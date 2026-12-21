// まだテストが無かったデータ(ターゲット1900・ワークブック・数学C)が壊れていないかを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

// ---------- ターゲット1900 ----------

test("ターゲット1900: 1900語が1〜1900番で欠けなく並び、必要な項目がそろっている", async () => {
  const a = await loadApp();
  const words = JSON.parse(a.ev("JSON.stringify(TARGET1900_WORDS)"));
  assert.equal(words.length, 1900);
  words.forEach((w, i) => {
    assert.equal(w.id, i + 1, "番号が飛んでいます: " + (i + 1) + " 番のはずが " + w.id);
    for (const key of ["word", "pos", "ja", "ex", "exJa"]) {
      assert.ok(typeof w[key] === "string" && w[key].trim() !== "", w.id + " 番の " + key + " が空です");
    }
    assert.ok(w.ex.includes("___"), w.id + " 番の例文に ___ (穴)がありません");
  });
  a.finish();
});

test("ターゲット1900: 4択用の単語一覧(1900語)は、出題用データと同じ順番で対応している", async () => {
  const a = await loadApp();
  const words = JSON.parse(a.ev("JSON.stringify(TARGET1900_WORDS)"));
  const names = JSON.parse(a.ev("JSON.stringify(ALL_TARGET1900_NAMES)"));
  assert.equal(names.length, 1900);
  const mismatch = words.filter((w, i) => names[i] !== w.word).map((w) => w.id + ":" + w.word);
  assert.deepEqual(mismatch, [], "words-pool.js と target1900-words.js で単語が食い違っています");
  assert.deepEqual(JSON.parse(a.ev("JSON.stringify(DISTRACTOR_WORDS)")), [], "全語を入れたので、まちがい専用の単語は 0 のはずです");
  a.finish();
});

// ---------- ワークブック全般 ----------

test("全ワークブック: 問題IDが、そのブックの中で重複しない(学習記録のキーになるため)", async () => {
  const a = await loadApp();
  const books = JSON.parse(a.ev(`JSON.stringify(Object.keys(WORKBOOKS).map((id) => ({
    id: id,
    pids: WORKBOOKS[id].sections.flatMap((s) => s.problems.map((p, i) => p.id || s.id + "-" + (i + 1)))
  })))`));
  const ids = books.map((b) => b.id);
  for (const expected of ["vision-quest", "physics-prints", "math-prints"]) {
    assert.ok(ids.includes(expected), expected + " が登録されていません");
  }
  for (const b of books) {
    const dup = b.pids.filter((pid, i) => b.pids.indexOf(pid) !== i);
    assert.deepEqual(dup, [], b.id + " に重複した問題IDがあります");
  }
  a.finish();
});

// ---------- Vision Quest(並べ替え) ----------

test("Vision Quest: すべての問題に日本語・答え・ヒント・解説があり、答えは2語以上", async () => {
  const a = await loadApp();
  const problems = JSON.parse(a.ev(`JSON.stringify(WORKBOOKS["vision-quest"].sections.flatMap((s) => s.problems))`));
  assert.ok(problems.length > 100);
  for (const p of problems) {
    for (const key of ["ja", "answer", "hint", "explain"]) {
      assert.ok(typeof p[key] === "string" && p[key].trim() !== "", p.id + " の " + key + " が空です");
    }
    assert.ok(p.answer.trim().split(/\s+/).length >= 2, p.id + " の答えが1語しかありません");
    if (p.words) {
      // words を自分で指定した問題は、答えの語句をすべて含んでいること
      const need = p.answer.trim().split(/\s+/).sort();
      const have = p.words.slice().sort();
      assert.deepEqual(need.filter((t) => !have.includes(t)), [], p.id + ": words に答えの語句が足りません");
    }
  }
  a.finish();
});

// ---------- 数学C ----------

async function mathProblems() {
  const a = await loadApp();
  const list = a.ev(`WORKBOOKS["math-prints"].sections.flatMap((s) => s.problems.map((p) => Object.assign({}, p)))`);
  return { a, list };
}

test("数学C: 数式問題の答え(answer / alts)は、すべて採点できて、自分自身を正解と判定する", async () => {
  const { a, list } = await mathProblems();
  const math = list.filter((p) => p.type === "math");
  assert.ok(math.length > 30);
  for (const p of math) {
    for (const ans of [p.answer, ...(p.alts || [])]) {
      assert.ok(
        a.ev(`physicsMathIsCorrect(${JSON.stringify(ans)}, ${JSON.stringify(p)})`),
        p.id + " の答え「" + ans + "」を採点できません"
      );
    }
  }
  a.finish();
});

test("数学C: 選択問題の正解は、すべて選択肢の中にある", async () => {
  const { a, list } = await mathProblems();
  const choice = list.filter((p) => p.type === "choice");
  assert.ok(choice.length > 5);
  for (const p of choice) {
    assert.ok(p.answerChoices.length > 0, p.id);
    for (const c of p.answerChoices) assert.ok(p.choices.includes(c), p.id + ": " + c + " が選択肢にありません");
    assert.equal(new Set(p.choices).size, p.choices.length, p.id + ": 選択肢が重複しています");
  }
  a.finish();
});

test("数学C: 主な数値問題を、式から計算し直した値と照合する", async () => {
  const { a, list } = await mathProblems();
  const expected = {
    "MV1-1X": 3 * 3 + 2 * -4,
    "MV1-2X": -2 * 1 + 4 * -3,
    "MV1-2Y": -2 * -2 + 4 * 2,
    "MV3-1S": 2,
    "MV3-1T": 1,
    "MV3-2S": 3 / 26,
    "MV3-2T": 15 / 13,
    "MV4-1": 6,
    "MV5-1L": Math.sqrt(41),
    "MV5-2L": Math.sqrt(72),
    "MV7-2": 2 * 3 + 5 * -2,
    "MV10": 2 / 3,
    "MV14-T": 3,
    "MV14-M": Math.sqrt(45),
    "MV16": Math.sqrt(10),
    "MV17-X": -3
  };
  for (const [id, value] of Object.entries(expected)) {
    const p = list.find((x) => x.id === id);
    assert.ok(p, id + " が見つかりません");
    const typed = a.ev(`parsePhysicsExpression(${JSON.stringify(p.answer)})`);
    assert.ok(Math.abs(typed - value) < 1e-9, id + ": データの答え " + p.answer + " と計算値 " + value + " が違います");
  }
  a.finish();
});
