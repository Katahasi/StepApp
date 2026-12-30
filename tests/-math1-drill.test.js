// 数学I 単元別ドリル: 問題データ・レベルの昇降・今日の出題・画面の流れ。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

test("100問がドリルに入り、各単元は基本7・応用7・発展6。答えは採点できる", async () => {
  const a = await loadApp();
  const sections = JSON.parse(a.ev(`JSON.stringify(WORKBOOKS["math1-units"].sections)`));
  assert.equal(sections.length, 5);
  for (const s of sections) {
    assert.deepEqual([1, 2, 3].map((l) => s.problems.filter((p) => a.ev(`drillLevel("${p.id}")`) === l).length), [7, 7, 6]);
    for (const p of s.problems.filter((x) => x.type === "math")) {
      assert.ok(a.ev(`physicsMathIsCorrect(${JSON.stringify(p.answer)}, ${JSON.stringify(p)})`), p.id);
    }
  }
  a.finish();
});

test("4問できたらレベルが上がり、3問できないと下がる。同じ日の解き直しは数えない", async () => {
  const a = await loadApp();
  const stage = a.ev(`(() => {
    const rec = { items: {} }, out = [];
    for (let i = 0; i < 6; i++) drillRecord(rec, "P1-1", true, "2027-01-01");
    out.push(rec.drill.stage.d1);
    for (let i = 2; i <= 4; i++) drillRecord(rec, "P1-" + i, true, "2027-01-01");
    out.push(rec.drill.stage.d1);
    for (let i = 1; i <= 3; i++) drillRecord(rec, "P1-" + (i + 7), false, "2027-01-01");
    out.push(rec.drill.stage.d1);
    return out.join();
  })()`);
  assert.equal(stage, "1,2,1");
  a.finish();
});

test("今日の出題: 問題数を守り、翌日は間違えた問題が復習に出る", async () => {
  const a = await loadApp();
  const out = JSON.parse(a.ev(`(() => {
    const rec = { items: {} };
    const s = drillState(rec);
    s.count = 3; s.stage.d1 = 3;
    const first = drillQueue(rec, "2027-01-01").slice();
    first.forEach((id) => drillRecord(rec, id, false, "2027-01-01"));
    const sameDay = drillQueue(rec, "2027-01-01").length;
    return JSON.stringify({ first, sameDay, next: drillQueue(rec, "2027-01-02") });
  })()`));
  assert.deepEqual(out.first, ["P1-15", "P1-16", "P1-17"]);
  assert.equal(out.sameDay, 0);
  assert.deepEqual(out.next, out.first);
  a.finish();
});

test("画面: メニューからドリルを始めて答えると、記録が保存される", async () => {
  const a = await loadApp();
  a.addUser("u");
  const card = (id, text) => a.click([...a.document.querySelectorAll("#" + id + " .subject")]
    .find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="数学"]'));
  card("course-list", "数学Ⅰ");
  card("learning-list", "教科書・プリント");
  card("list-items", "単元別ドリル");
  a.click("drill-start");
  a.$("physics-answer").value = a.ev("physicsQuiz.problems[0].answer");
  a.click("physics-check-button");
  assert.ok(a.stored("u").workbook["math1-units"].drill.srs["P1-1"]);
  assert.deepEqual(a.errors, []);
  a.finish();
});
