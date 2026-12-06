// 物理プリントの答えのデータが、壊れていないかを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function problems() {
  const a = await loadApp();
  const list = a.ev(`WORKBOOKS["physics-prints"].sections.flatMap((s) => s.problems.map((p) => Object.assign({}, p)))`);
  return { a, list };
}

test("数式問題の答え(answer / alts)は、すべて採点できる数式で、自分自身を正解と判定する", async () => {
  const { a, list } = await problems();
  const math = list.filter((p) => p.type === "math");
  assert.ok(math.length > 15);
  for (const p of math) {
    for (const ans of [p.answer, ...(p.alts || [])]) {
      assert.ok(
        a.ev(`physicsMathIsCorrect(${JSON.stringify(ans)}, ${JSON.stringify(p)})`),
        p.id + " の答え「" + ans + "」を採点できません"
      );
    }
  }
});

test("選択問題の正解は、すべて選択肢の中にある", async () => {
  const { list } = await problems();
  for (const p of list.filter((x) => x.type === "choice")) {
    assert.ok(p.answerChoices.length > 0, p.id);
    for (const c of p.answerChoices) assert.ok(p.choices.includes(c), p.id + ": " + c + " が選択肢にありません");
  }
});

test("確認テスト16・1: 仕事 W=(3.0×2)×9.8×2.0×25 を熱容量 1.4×10³ J/K で割った 2.1 °C が答え", async () => {
  const { a, list } = await problems();
  const p = list.find((x) => x.id === "PHY16-1");
  const dT = ((3.0 * 2) * 9.8 * 2.0 * 25) / 1.4e3;
  assert.ok(Math.abs(dT - 2.1) < 1e-9);
  assert.ok(a.ev(`physicsMathIsCorrect("2.1", ${JSON.stringify(p)})`));
  assert.ok(!a.ev(`physicsMathIsCorrect("21", ${JSON.stringify(p)})`), "桁違いの 21 が正解になっています");
  assert.ok(!a.ev(`physicsMathIsCorrect("21.0", ${JSON.stringify(p)})`));
  assert.match(p.explain, /2\.94×10³/);
});

test("確認テスト15〜19の主な数値問題を、式から計算し直した値と照合する", async () => {
  const { a, list } = await problems();
  const expected = {
    "PHY15-1A": 15 + 273,
    "PHY15-1B": 300 - 273,
    "PHY15-2": 500 / 20,
    "PHY15-3": 1800 / (100 * 40),
    "PHY15-4": (200 * 0.45 * 100 + 50 * 4.2 * 10) / (200 * 0.45 + 50 * 4.2),
    "PHY16-2A": 720 - 240,
    "PHY16-2B": 480 + 200,
    "PHY16-2C": (720 - 680) / 720,
    "PHY17-2": 3.0 * 1.5,
    "PHY17-4A": 0.30 / 0.20,
    "PHY17-4B": 1.20 / (0.30 / 0.20),
    "PHY19-3A": 4.0 / 2,
    "PHY19-3B": 2 * 1.5,
    "PHY19-3C": 4.0 / 2.0
  };
  for (const [id, value] of Object.entries(expected)) {
    const p = list.find((x) => x.id === id);
    const typed = a.ev(`parsePhysicsExpression(${JSON.stringify(p.answer)})`);
    assert.ok(Math.abs(typed - value) < 1e-9, id + ": データの答え " + p.answer + " と計算値 " + value + " が違います");
  }
});
