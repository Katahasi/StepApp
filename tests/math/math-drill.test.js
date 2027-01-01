// 共通ドリル: 数値の差し替え・レベルの昇降・今日の出題・画面の流れ(見本の問題で確認する)。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const SAMPLE = `registerMathDrill("t", "数学Ⅰ", [["見本", [
  [vary([[1, 2], [3, 4]], (a, b) => [a + "+" + b, a + b, "解説", "ヒント"]), ["1+1", 2, "解説", "ヒント"]],
  [["2+2", 4, "解説", "ヒント"]],
  [["3+3", 6, "解説", "ヒント"]]
]]]);`;

async function setup() {
  const a = await loadApp();
  a.ev(SAMPLE);
  return a;
}

test("数値が変わる問題は、解いた回数で値が入れ替わる", async () => {
  const a = await setup();
  const out = a.ev(`[0, 1, 2].map((t) => drillProblem(MATH_DRILLS["drill-t"].rows["t-1-1-1"], t).answer).join()`);
  assert.equal(out, "3,7,3");
  a.finish();
});

test("今日の出題は問題数を守り、間違えた問題は翌日の復習に出る", async () => {
  const a = await setup();
  const out = JSON.parse(a.ev(`(() => {
    const rec = { items: {} };
    drillState(rec).count = 2;
    const first = drillQueue("drill-t", rec, "2027-01-01");
    first.forEach((pid) => drillRecord(rec, pid, false, "2027-01-01"));
    return JSON.stringify({ first, same: drillQueue("drill-t", rec, "2027-01-01").length, next: drillQueue("drill-t", rec, "2027-01-02") });
  })()`));
  assert.deepEqual(out, { first: ["t-1-1-1", "t-1-1-2"], same: 0, next: ["t-1-1-1", "t-1-1-2"] });
  a.finish();
});

test("4問できたらレベルが上がり、3問できないと下がる", async () => {
  const a = await setup();
  const out = a.ev(`(() => {
    const rec = { items: {} };
    for (let i = 1; i <= 4; i++) drillRecord(rec, "t-1-1-" + i, true, "2027-01-01");
    const up = rec.drill.stage["t-1"];
    for (let i = 1; i <= 3; i++) drillRecord(rec, "t-1-2-" + i, false, "2027-01-01");
    return up + "," + rec.drill.stage["t-1"];
  })()`);
  assert.equal(out, "2,1");
  a.finish();
});

test("画面: ドリルを始めて答えると記録され、進み具合が増える", async () => {
  const a = await setup();
  a.addUser("u");
  a.ev(`showWorkbook("drill-t", ["数学Ⅰ"], "戻る", showSubjects)`);
  a.click("drill-start");
  a.$("physics-answer").value = a.ev("physicsQuiz.problems[0].answer");
  a.click("physics-check-button");
  a.click("physics-quit-button");
  assert.equal(a.$("drill-progress").style.width, "25%");
  assert.deepEqual(a.errors, []);
  a.finish();
});
