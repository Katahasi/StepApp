const test = require("node:test");
const assert = require("node:assert/strict");
const list = require("../Subjects/Math/Math2-ch2-problems.js");

test("第2章: 5単元×20問(基本8・応用7・発展5)", () => {
  assert.equal(list.length, 100);
  for (const unit of new Set(list.map((p) => p.unit))) {
    assert.deepEqual([1, 2, 3].map((lv) => list.filter((p) => p.unit === unit && p.lv === lv).length), [8, 7, 5]);
  }
});

test("第2章: IDと問題文が重複せず、答えは整数", () => {
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  assert.equal(new Set(list.map((p) => p.ja)).size, list.length);
  for (const p of list) assert.ok(p.hint && Number.isInteger(Number(p.answer)), p.id);
});

const test = require("node:test");
const assert = require("node:assert/strict");
const list = require("../Subjects/Math/Math2-ch3-problems.js");

test("第3章: 5単元×20問(基本8・応用7・発展5)", () => {
  assert.equal(list.length, 100);
  for (const unit of new Set(list.map((p) => p.unit))) {
    assert.deepEqual([1, 2, 3].map((lv) => list.filter((p) => p.unit === unit && p.lv === lv).length), [8, 7, 5]);
  }
});

test("第3章: IDと問題文が重複せず、答えは整数", () => {
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  assert.equal(new Set(list.map((p) => p.ja)).size, list.length);
  for (const p of list) assert.ok(p.hint && Number.isInteger(Number(p.answer)), p.id);
});

const test = require("node:test");
const assert = require("node:assert/strict");
const list = require("../Subjects/Math/Math2-ch4-problems.js");

test("第4章: 5単元×20問(基本8・応用7・発展5)", () => {
  assert.equal(list.length, 100);
  for (const unit of new Set(list.map((p) => p.unit))) {
    assert.deepEqual([1, 2, 3].map((lv) => list.filter((p) => p.unit === unit && p.lv === lv).length), [8, 7, 5]);
  }
});

test("第4章: IDと問題文が重複せず、答えは数式", () => {
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  assert.equal(new Set(list.map((p) => p.ja)).size, list.length);
  for (const p of list) assert.ok(p.hint && /^[0-9√()+\-\/]+$/.test(p.answer), p.id);
});

const test = require("node:test");
const assert = require("node:assert/strict");
const list = require("../Subjects/Math/Math2-ch5-problems.js");

test("第5章: 5単元×20問(基本8・応用7・発展5)", () => {
  assert.equal(list.length, 100);
  for (const unit of new Set(list.map((p) => p.unit))) {
    assert.deepEqual([1, 2, 3].map((lv) => list.filter((p) => p.unit === unit && p.lv === lv).length), [8, 7, 5]);
  }
});

test("第5章: IDと問題文が重複せず、答えは数式", () => {
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  assert.equal(new Set(list.map((p) => p.ja)).size, list.length);
  for (const p of list) assert.ok(p.hint && /^[0-9.√()+\-\/]+$/.test(p.answer), p.id);
});

const test = require("node:test");
const assert = require("node:assert/strict");
const list = require("../Subjects/Math/Math2-ch6-problems.js");

test("第6章: 5単元×20問(基本8・応用7・発展5)", () => {
  assert.equal(list.length, 100);
  for (const unit of new Set(list.map((p) => p.unit))) {
    assert.deepEqual([1, 2, 3].map((lv) => list.filter((p) => p.unit === unit && p.lv === lv).length), [8, 7, 5]);
  }
});

test("第6章: IDと問題文が重複せず、答えは数式", () => {
  assert.equal(new Set(list.map((p) => p.id)).size, list.length);
  assert.equal(new Set(list.map((p) => p.ja)).size, list.length);
  for (const p of list) assert.ok(p.hint && /^[0-9√()+\-\/]+$/.test(p.answer), p.id);
});
