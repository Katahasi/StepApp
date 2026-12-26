// ワークブックの苦手特訓と、物理の作図問題(自己採点)を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

async function setup() {
  const a = await loadApp();
  a.addUser("u");
  return a;
}

test("並べ替え: 苦手特訓は苦手な問題を苦手度の高い順に出す", async () => {
  const a = await setup();
  const ids = JSON.parse(a.ev(`JSON.stringify(sectionProblems(WORKBOOKS["vision-quest"].sections[0]).slice(0, 3).map((p) => p.pid))`));
  a.ev(`activeWorkbookId = "vision-quest";
        const r = getWorkbookRecord(activeWorkbookId);
        r.items["${ids[0]}"] = { done: true, weak: 1 };
        r.items["${ids[1]}"] = { done: true, weak: 3 };
        r.items["${ids[2]}"] = { done: true, weak: 0 };
        startTraining();`);
  assert.equal(a.ev("reorder.problems.map((p) => p.pid).join()"), ids[1] + "," + ids[0]);
  assert.deepEqual(a.shownScreens(), ["reorder-screen"]);
  a.finish();
});

test("物理の作図: 答えを見ると苦手度+2、自力でできると下がり、苦手特訓に反映される", async () => {
  const a = await setup();
  a.ev(`activeWorkbookId = "physics-prints";
        var manual = sectionProblems(WORKBOOKS[activeWorkbookId].sections[2]).find((p) => p.type === "manual");
        beginPhysics([manual], "t", "section", 0);`);
  a.click("physics-manual-show-answer");
  assert.equal(a.ev("getWorkbookRecord(activeWorkbookId).items[manual.pid].weak"), 2);
  a.ev("startTraining()");
  assert.equal(a.ev("physicsQuiz.problems.length"), 1);
  a.click("physics-manual-done");
  assert.equal(a.ev("getWorkbookRecord(activeWorkbookId).items[manual.pid].weak"), 1);
  assert.deepEqual(a.errors, []);
  a.finish();
});
