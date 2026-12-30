// 問題データの数・ID・選択肢と、数値の答えを別の式で計算し直して確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const units = require("../Subjects/Math/Math1-problems.js");

const { sqrt: r, sin, cos, PI } = Math;
const d = (x) => x * PI / 180;
const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const count = (n, f) => range(n).filter(f).length;
const ints = (f) => range(201).map((i) => i - 101).filter(f);
const mean = (a) => a.reduce((s, x) => s + x, 0) / a.length;
const vari = (a) => mean(a.map((x) => (x - mean(a)) ** 2));
const heron = (a, b, c) => { const s = (a + b + c) / 2; return r(s * (s - a) * (s - b) * (s - c)); };

// 単元ごとの、数値で答える問題の検算(出題順。選択問題は飛ばす)
const expected = [
  [3 * -4 + 2, 2 * 2 * -5, 7 * -7, (r(50) - r(8) + r(2)) / r(2), 5, Math.abs(3 - PI) + Math.abs(4 - PI), Math.max(...ints((x) => 3 * x - 5 < x + 7)),
    (r(3) + 1) ** 2 - (r(3) - 1) ** 2, 1 / (r(5) - 2) + 1 / (r(5) + 2), ints((x) => Math.abs(2 * x - 1) < 5).length, (1 + r(49)) / 12, 6, r(7 + 2 * r(12)), ints((x) => 2 * x + 1 > -3 && 5 - x >= 2 * x - 4).length,
    7 - 2, 27 + 9, (r(5) - 2) ** 2 + 4 * (r(5) - 2), -1 + 6, 36 - 22, 6 / -2],
  [new Set([1, 2, 3, 4, 5, 2, 4, 6]).size, count(10, (x) => x % 2), count(18, (x) => 18 % x === 0), 2 ** 3,
    40 - (25 + 18 - 9), count(36, (x) => 24 % x === 0 && 36 % x === 0), count(100, (x) => x % 3 === 0 && x % 5 !== 0),
    count(300, (x) => x % 2 === 0 || x % 3 === 0 || x % 5 === 0), 28 + 25 - 40, 1 + 2, 2, 2 ** 3],
  [4, -4 / 2, 16 - 32 + 10, -1 + 2 + 3, (5 + r(1)) / 2, 36 / 4, (0 - 2) ** 2 + 3,
    16 - 8 - 1, 1 - 2 - 1, ints((x) => x * x - x - 6 < 0).length, 25 - 8, (10 - 2) / 4, 3 - 1, (2 + r(12)) / 2,
    (4 + r(16 + 48)) / 2, ints((m) => 4 - 4 * m < 0)[0], r(3 - 2), 3 * 3 * 2, 5 * 5, 5 - 8],
  [sin(d(30)), cos(d(120)), Math.tan(d(135)), r(1 - 0.36), sin(d(150)), 10 * sin(d(30)), 1,
    1 / (1 + 4), 6 / sin(d(30)) / 2, r(9 + 16 - 24 * cos(d(60))), (25 + 9 - 49) / 30, 20 * sin(d(120)), (0.25 - 1) / 2, 4 * sin(d(60)) / sin(d(45)),
    heron(5, 7, 8), heron(5, 7, 8) / 10, 13 * 14 * 15 / (4 * heron(13, 14, 15)), r(2) / 12 * 8, 6 * 4 * sin(d(120)) / (10 * sin(d(60))), (1 + 4 - 9 - 16) / (2 * (1 * 2 + 3 * 4))],
  [mean([3, 5, 8, 12]), 5, 3, 19 - 5, 7, 6 * 4 - 20, 9 - mean([2, 4, 9]),
    vari([1, 3, 5, 7, 9]), r(vari([2, 4, 4, 4, 5, 5, 7, 9])), 3, 11 - 4.5, (20 - 12) / 2, 34 - 25, (4 * 60 + 6 * 70) / 10,
    3 * r(4), 6 / 10, 1, (4 + 8) / 2, 2 + 1, 40 / 11]
];
const value = (s) => Function("return " + s.replace(/√(\d+)/g, "Math.sqrt($1)").replace(/×/g, "*"))();

test("5単元×20問で、IDが重複せず、基本7・応用7・発展6", () => {
  assert.equal(units.length, 5);
  assert.equal(new Set(units.flatMap((u) => u.problems.map((p) => p.id))).size, 100);
  for (const u of units) {
    assert.deepEqual(["基本", "応用", "発展"].map((l) => u.problems.filter((p) => p.level === l).length), [7, 7, 6]);
  }
});

test("数値の答えが検算と一致し、選択問題の答えは選択肢にある", () => {
  units.forEach((u, i) => {
    const nums = u.problems.filter((p) => p.type === "math");
    assert.equal(nums.length, expected[i].length, u.title);
    nums.forEach((p, j) => assert.ok(Math.abs(value(p.answer) - expected[i][j]) < 1e-9, p.id + " " + p.ja));
    u.problems.filter((p) => p.type === "choice").forEach((p) => assert.ok(p.choices.includes(p.answer), p.id));
  });
});
