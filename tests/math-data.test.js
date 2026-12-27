// 数学C プリントのデータが壊れていないかを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function problems() {
  const a = await loadApp();
  const list = JSON.parse(
    a.ev(`JSON.stringify(WORKBOOKS["math-prints"].sections.flatMap((s) => s.problems))`)
  );
  return { a, list };
}

test("数学Cのプリントが登録され、問題IDが重複していない", async () => {
  const { list } = await problems();
  assert.ok(list.length > 40);
  const ids = list.map((p) => p.id);
  assert.equal(new Set(ids).size, ids.length, "問題IDが重複しています");
  for (const p of list) {
    assert.ok(p.ja && p.hint && p.explain, p.id + ": 問題文・ヒント・解説のどれかが空です");
  }
});

test("数学Cの数式問題の答え(answer / alts)は、すべて採点できて自分自身を正解と判定する", async () => {
  const { a, list } = await problems();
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
});

test("数学Cの選択問題の正解は、すべて選択肢の中にある", async () => {
  const { list } = await problems();
  const choice = list.filter((p) => p.type === "choice");
  assert.ok(choice.length > 0);
  for (const p of choice) {
    assert.equal(new Set(p.choices).size, p.choices.length, p.id + ": 選択肢が重複しています");
    for (const c of p.answerChoices) assert.ok(p.choices.includes(c), p.id + ": " + c + " が選択肢にありません");
  }
});

test("数学Cの主な問題を、式から計算し直した値と照合する", async () => {
  const { a, list } = await problems();
  const expected = {
    "MV1-1X": 3 * 3 + 2 * -4,
    "MV1-1Y": 3 * -1 + 2 * 2,
    "MV1-2X": -2 * 1 + 4 * -3,
    "MV1-2Y": -2 * -2 + 4 * 2,
    "MV5-1L": Math.sqrt(25 + 16),
    "MV5-2L": Math.sqrt(36 + 36),
    "MV7-2": 2 * 3 + 5 * -2,
    "MV9-1": -(6 * 4) / 3,
    "MV14-T": 3,
    "MV16": Math.sqrt(2 - 2 * 4 + 16),
    "MV3-1S": 2,
    "MV3-1T": 1,
    "MV3-2S": 3 / 26,
    "MV3-2T": 15 / 13,
    "MV4-1": 6,
    "MV10": 2 / 3,
    "MV14-M": Math.sqrt(45),
    "MV17-X": -3,
  };
  for (const [id, value] of Object.entries(expected)) {
    const p = list.find((x) => x.id === id);
    assert.ok(p, id + " が見つかりません");
    const typed = a.ev(`parsePhysicsExpression(${JSON.stringify(p.answer)})`);
    assert.ok(Math.abs(typed - value) < 1e-9, id + ": データの答え " + p.answer + " と計算値 " + value + " が違います");
  }
});

test("数学Cのメニューが学習メニューに登録され、物理と同じ数式入力方式で開く", async () => {
  const a = await loadApp();
  assert.equal(a.ev(`WORKBOOKS["math-prints"].answerMode`), "physics");
  assert.equal(a.ev(`learningMenus["数学C"][0].children[0].workbook`), "math-prints");
});