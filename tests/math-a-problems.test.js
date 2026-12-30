const test = require("node:test");
const assert = require("node:assert/strict");
const units = require("../Subjects/Math/MathA-problems.js");

test("8単元×20問(基本8・応用7・発展5)で、IDと問題文が重複しない", () => {
  assert.equal(units.length, 8);
  for (const u of units) {
    assert.deepEqual([0, 1, 2].map((l) => u.problems.filter((p) => p.level === l).length), [8, 7, 5], u.id);
    assert.equal(new Set(u.problems.map((p) => p.ja)).size, 20, u.id);
  }
  assert.equal(new Set(units.flatMap((u) => u.problems.map((p) => p.id))).size, 160);
});

test("全問に答え(整数・分数・√)・ヒント・解説がある", () => {
  for (const p of units.flatMap((u) => u.problems)) {
    assert.match(p.answer, /^(√?\d+|\d+\/\d+)$/, p.id);
    assert.ok(p.ja && p.hint && p.explain, p.id);
  }
});

test("さいころ2個・札2枚の期待値を総当たりで検算する", () => {
  const answer = (id) => { const [a, b = 1] = units.flatMap((u) => u.problems).find((p) => p.id === id).answer.split("/").map(Number); return a / b; };
  const dice = [1, 2, 3, 4, 5, 6].flatMap((x) => [1, 2, 3, 4, 5, 6].map((y) => [x, y]));
  const mean = (list, f) => list.reduce((s, v) => s + f(v), 0) / list.length;
  const cards = [1, 2, 3, 4, 5].flatMap((x) => [1, 2, 3, 4, 5].filter((y) => y > x).map((y) => [x, y]));
  assert.ok(Math.abs(answer("MAP-exp-16") - mean(dice, ([x, y]) => Math.max(x, y))) < 1e-9);
  assert.ok(Math.abs(answer("MAP-exp-17") - mean(dice, ([x, y]) => Math.abs(x - y))) < 1e-9);
  assert.equal(answer("MAP-exp-18"), mean(cards, ([, y]) => y));
});

test("差し替えた場合の数の一部を総当たりで検算する", () => {
  const answer = (id) => units.flatMap((u) => u.problems).find((p) => p.id === id).answer;
  const perms = (s) => (s.length < 2 ? [s] : [...s].flatMap((c, i) => perms(s.slice(0, i) + s.slice(i + 1)).map((r) => c + r)));
  assert.equal(answer("MAP-count-11"), String(new Set(perms("11223")).size));
  assert.equal(answer("MAP-count-18"), String(new Set(perms("SUCCESS")).size));
  const even = Array.from({ length: 900 }, (_, i) => String(i + 100)).filter((n) => /^[0-4]{3}$/.test(n) && new Set(n).size === 3 && n % 2 === 0);
  assert.equal(answer("MAP-count-15"), String(even.length));
});

test("整数の問題の一部を総当たりで検算する", () => {
  const answer = (id) => Number(units.flatMap((u) => u.problems).find((p) => p.id === id).answer);
  const nums = Array.from({ length: 1000 }, (_, i) => i + 1);
  const count = (n) => nums.filter((d) => d <= n && n % d === 0).length;
  assert.equal(answer("MAP-div-20"), nums.filter((n) => n <= 100 && count(n) === 3).length);
  assert.equal(answer("MAP-int-17"), nums.find((n) => n % 3 === 2 && n % 5 === 3 && n % 7 === 2));
  assert.equal(answer("MAP-int-18"), nums.filter((y) => 7 * y < 100 && (100 - 7 * y) % 4 === 0).length);
  assert.equal(answer("MAP-int-15"), Number((7n ** 50n) % 10n));
});
