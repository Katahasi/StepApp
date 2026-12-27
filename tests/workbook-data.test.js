// 並べ替え・数式のワークブック全体のデータが壊れていないかを確かめる。
// (buildup1.test.js と data-integrity.test.js のワークブック部分を、ここにまとめました)
const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

const tokens = (s) => s.toLowerCase().trim().split(/\s+/).sort().join(" ");

test("全ワークブック: 登録されていて、問題IDがそのブックの中で重複しない(学習記録のキーになるため)", async () => {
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

test("Build Up 1 は Vision Quest の Lesson 2-2 の次・Lesson 8 の前に、1つのセクション(26問)として入っている", async () => {
  const a = await loadApp();
  const sections = JSON.parse(a.ev(
    `JSON.stringify(WORKBOOKS["vision-quest"].sections.map((s) => ({ id: s.id, title: s.title, n: s.problems.length })))`
  ));
  assert.deepEqual(sections.map((s) => s.id), ["l1-1", "l1-2", "l2-1", "l2-2", "bu1", "l8"]);
  const bu1 = sections.find((s) => s.id === "bu1");
  assert.equal(bu1.n, 26);
  assert.match(bu1.title, /Build Up 1/);
  assert.equal(a.ev('WORKBOOKS["build-up-1"]'), undefined, "単独の build-up-1 ブックが残っています");
  a.finish();
});

test("Vision Quest(Build Up 1 を含む): 問題文・答え・ヒント・解説があり、答えは2語以上、別解は同じ語句の並べ替え", async () => {
  const a = await loadApp();
  const problems = JSON.parse(a.ev(`JSON.stringify(WORKBOOKS["vision-quest"].sections.flatMap((s) => s.problems))`));
  assert.ok(problems.length > 100);
  for (const p of problems) {
    for (const key of ["id", "ja", "answer", "hint", "explain"]) {
      assert.ok(typeof p[key] === "string" && p[key].trim() !== "", (p.id || "?") + " の " + key + " が空です");
    }
    assert.ok(p.answer.trim().split(/\s+/).length >= 2, p.id + " の答えが1語しかありません");
    for (const alt of p.alts || []) assert.equal(tokens(alt), tokens(p.answer), p.id + " の別解の語句が答えと違います");
    if (p.words) {
      // words を自分で指定した問題は、答えの語句をすべて含んでいること
      const have = p.words.slice();
      const missing = p.answer.trim().split(/\s+/).filter((t) => {
        const i = have.indexOf(t);
        if (i < 0) return true;
        have.splice(i, 1);
        return false;
      });
      assert.deepEqual(missing, [], p.id + ": words に答えの語句が足りません");
    }
  }
  a.finish();
});
