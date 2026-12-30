const test = require("node:test");
const assert = require("node:assert/strict");
const qs = require("../Subjects/Math/MathB-questions.js");

test("18単元×20問(基本8・応用7・発展5)で、IDと問題文が重複しない", () => {
  assert.equal(qs.length, 360);
  assert.equal(new Set(qs.map((p) => p.id)).size, 360);
  assert.equal(new Set(qs.map((p) => p.unit + p.q)).size, 360);
  for (const unit of new Set(qs.map((p) => p.unit))) {
    const n = (lv) => qs.filter((p) => p.unit === unit && p.level === lv).length;
    assert.deepEqual(["基本", "応用", "発展"].map(n), [8, 7, 5], unit);
  }
});

test("すべての答えが、項を1つずつ作る計算と一致する", () => {
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i + 1));
  const sum = (l) => l.reduce((x, y) => x + y, 0);
  const ar = (a, d) => (k) => a + (k - 1) * d;
  const ge = (a, r) => (k) => a * r ** (k - 1);
  const first = (f, ok) => { let n = 1; while (!ok(f(n), n)) n++; return n; };
  const rec = (a, n, f) => { for (let k = 1; k < n; k++) a = f(a, k); return a; };
  const C = (n, k) => (k ? (C(n - 1, k - 1) * n) / k : 1);
  const mean = (l) => sum(l) / l.length;
  const varc = (l) => mean(l.map((x) => (x - mean(l)) ** 2));
  const calc = {
    poly: ([x, y, z, n]) => x * n * n + y * n + z,
    pow: ([r, c, n]) => r ** n + c,
    find: ([b, n]) => first((k) => k * k + b * k, (v, k) => k > 0 && v === n * n + b * n && k === n),
    diff: ([a, b, d, n]) => rec(a, n, (x, k) => x + b + d * (k - 1)),
    gdiff: ([a, b, r, n]) => rec(a, n, (x, k) => x + b * r ** (k - 1)),
    fromS: ([p, q, r, n]) => { const S = (k) => p * k * k + q * k + r; return S(1) + S(n) - S(n - 1); },
    tele: ([n]) => sum(list(n, (k) => 1 / (k * (k + 1)))),
    odd: ([n]) => sum(list(n, (k) => 1 / ((2 * k - 1) * (2 * k + 1)))),
    agp: ([r, n]) => sum(list(n, (k) => k * r ** (k - 1))),
    unif: ([m, a, b]) => mean(list(m, (k) => a * k + b)),
    uvar: ([m, a, b]) => varc(list(m, (k) => a * k + b)),
    tval: ([x, y, p, q]) => varc(list(q, (k) => (k <= p ? x : y))),
    bE: ([n, q]) => sum(list(n + 1, (i) => (i - 1) * C(n, i - 1) * (1 / q) ** (i - 1) * (1 - 1 / q) ** (n - i + 1))),
    bV: ([n, q]) => (n / q) * (1 - 1 / q),
    bP: ([n, q, k]) => (C(n, k) * (q - 1) ** (n - k)) / q ** n,
    an: ([a, d, n]) => ar(a, d)(n),
    two: ([p, x, q, y, r]) => x + ((y - x) / (q - p)) * (r - p),
    neg: ([a, d]) => first(ar(a, d), (v) => v < 0),
    sn: ([a, d, n]) => sum(list(n, ar(a, d))),
    sl: ([a, l, n]) => sum(list(n, ar(a, (l - a) / (n - 1)))),
    max: ([a, d]) => Math.max(...list(100, (n) => sum(list(n, ar(a, d))))),
    gn: ([a, r, n]) => ge(a, r)(n),
    gk: ([a, r, n]) => first(ge(a, r), (v) => v === ge(a, r)(n)),
    g25: ([a, r]) => ge(a, r)(7),
    gs: ([a, r, n]) => sum(list(n, ge(a, r))),
    over: ([a, r, S]) => first((n) => sum(list(n, ge(a, r))), (v) => v > S),
    s3n: ([a, r, n]) => sum(list(3 * n, ge(a, r))),
    lin: ([p, q, n]) => sum(list(n, (k) => p * k + q)),
    quad: ([c, n]) => sum(list(n, (k) => k * (k + c))),
    range: ([m, n]) => sum(list(n, (k) => (k < m ? 0 : k * k))),
    rec: ([a, p, q, n]) => rec(a, n, (x) => p * x + q),
    step: ([a, c, e, n]) => rec(a, n, (x, k) => x + c * k + e)
  };
  const PHI = { 0.5: 0.1915, 1: 0.3413, 1.5: 0.4332, 2: 0.4772, 2.5: 0.4938 };
  Object.assign(calc, {
    exy: ([a, b]) => a + b,
    vxy: ([a, b]) => a + b,
    comb: ([a, b, x, y]) => a * x * y + b,
    z: ([x, m, s]) => (x - m) / s,
    pn: ([z]) => (z > 0 ? 0.5 + PHI[z] : 0.5 - PHI[-z]),
    inv: ([z, m, s]) => m + z * s,
    pm: ([d]) => mean(d),
    pvar: ([d]) => mean(d.map((x) => x * x)) - mean(d) ** 2,
    draw: ([N, r]) => list(r, () => N).reduce((x, y) => x * y, 1),
    sm: ([s, n]) => Math.sqrt((s * s) / n),
    sp: ([p, n]) => Math.sqrt((p - p * p) / n),
    sprob: ([z]) => 0.5 - PHI[z],
    half: ([s, n]) => (1.96 * s) / Math.sqrt(n),
    low: ([x, s, n]) => x - (1.96 * s) / Math.sqrt(n),
    need: ([s, w]) => first((n) => (3.92 * s) / Math.sqrt(n), (v) => v <= w + 1e-9),
    tz: ([x, m, s, n]) => (x - m) / (s / Math.sqrt(n)),
    tb: ([x, n]) => (2 * x - n) / Math.sqrt(n)
  });
  for (const p of qs) {
    if (p.type === "manual") continue;
    if (p.type === "choice") {
      const [x, n] = p.args;
      assert.equal(p.a, Math.abs((2 * x - n) / Math.sqrt(n)) > 1.96 ? "棄却される" : "棄却されない", p.id);
      continue;
    }
    const [x, y = 1] = p.a.split("/").map(Number);
    assert.ok(Math.abs(x / y - calc[p.kind](p.args)) < 1e-6, p.id);
  }
});

test("数学的帰納法の等式は、n=1〜6で両辺が一致する", () => {
  const sup = { "⁰": 0, "¹": 1, "²": 2, "³": 3 };
  const value = (text, n) =>
    Function("return " + text
      .replace(/2ⁿ⁻¹/g, "2**(n-1)").replace(/3ⁿ⁻¹/g, "3**(n-1)").replace(/3ⁿ⁺¹/g, "3**(n+1)")
      .replace(/([23])ⁿ/g, "$1**n").replace(/[⁰¹²³]/g, (c) => "**" + sup[c])
      .replace(/−/g, "-").replace(/·/g, "*").replace(/\{/g, "(").replace(/\}/g, ")")
      .replace(/([0-9n)])(?=[n(])/g, "$1*").replace(/n/g, "(" + n + ")"))();
  for (const p of qs.filter((q) => q.kind === "ind")) {
    const [lhs, rhs] = p.args;
    const parts = lhs.split("+…+");
    const head = parts[0].split("+");
    const last = parts[1];
    for (let n = 1; n <= 6; n++) {
      let total = 0;
      for (let k = 1; k <= n; k++) total += value(last, k);
      assert.ok(Math.abs(total - value(rhs, n)) < 1e-9, p.id + " n=" + n);
    }
    assert.ok(Math.abs(value(head[0], 1) - value(last, 1)) < 1e-9, p.id + " 初項");
  }
});
