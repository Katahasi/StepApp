// 数学Ⅱ オリジナル練習問題。app.js のあと・admin.js の前に読み込みます。
(function () {
  const ID = "math2-drill", NAMES = ["基本", "応用", "発展"], SIZE = [8, 7, 5];
  const sg = (n) => (n < 0 ? "−" + -n : "+" + n);
  const C = (n, r) => (r ? (C(n, r - 1) * (n - r + 1)) / r : 1);
  // 各テンプレートは [問題, 答え, ヒント, 解説]
  const UNITS = [
    ["cubic", "3次式の展開と因数分解", [
      (i) => { const a = i + 1; return [`(x+${a})³ を展開したとき、x の係数は？`, 3 * a * a, "(a+b)³ = a³+3a²b+3ab²+b³", `3·x·${a}² = ${3 * a * a}x`]; },
      (i) => { const p = 2 + (i % 3), q = (i % 2 ? -1 : 1) * (i + 1); return [`(${p}x${sg(q)})³ を展開したとき、x² の係数は？`, 3 * p * p * q, "x² の項は 3a²b", `3×(${p}x)²×(${q}) より ${3 * p * p * q}`]; },
      (i) => { const s = i + 3, p = i + 1; return [`x+y=${s}, xy=${p} のとき、x³+y³ の値は？`, s ** 3 - 3 * p * s, "x³+y³ = (x+y)³−3xy(x+y)", `${s}³−3×${p}×${s} = ${s ** 3 - 3 * p * s}`]; }]],
    ["binomial", "二項定理", [
      (i) => { const n = i + 4; return [`(x+1) の ${n} 乗の展開式で、x² の係数は？`, C(n, 2), "一般項は nCr x^r", `${n}C2 = ${C(n, 2)}`]; },
      (i) => { const n = 5 + (i % 3), a = [2, -2, 3, -1, 2, -3, -2][i], r = 2 + (i % 2), v = C(n, r) * a ** (n - r); return [`(x${sg(a)}) の ${n} 乗の展開式で、x の ${r} 乗の係数は？`, v, "nCr x^r a^(n−r)", `${n}C${r}×(${a})^${n - r} = ${v}`]; },
      (i) => { const [n, a] = [[3, 2], [6, 1], [6, 2], [3, -5], [9, -1]][i], r = (2 * n) / 3, v = C(n, r) * a ** r; return [`(x²${sg(a)}/x) の ${n} 乗の展開式の定数項は？`, v, "一般項の x の指数が 0 になる r を探す", `2(${n}−r)−r=0 より r=${r}。${n}C${r}×(${a})^${r} = ${v}`]; }]],
    ["division", "多項式の割り算", [
      (i) => { const a = (i % 2 ? -1 : 1) * (1 + (i >> 1)), b = i + 2, c = i - 3, v = a * a + b * a + c; return [`x²${sg(b)}x${sg(c)} を x${sg(-a)} で割った余りは？`, v, "割る式が 0 になる x を代入", `x=${a} を代入して ${v}`]; },
      (i) => { const a = i + 1, p = i - 4, q = i + 2; return [`x³+(${p})x+(${q}) を x−${a} で割った商の定数項は？`, a * a + p, "筆算または組立除法", `商は x²+${a}x+(${a * a + p})`]; },
      (i) => { const a = i + 1, b = -(i + 2), m = i + 2, n = 3 - 2 * i; return [`P(x) を x−${a} で割ると余り ${m * a + n}、x+${-b} で割ると余り ${m * b + n}。(x−${a})(x+${-b}) で割った余りを mx+n とするとき、n は？`, n, "P(x) = (x−a)(x−b)Q(x)+mx+n に a, b を代入", `連立して m=${m}, n=${n}`]; }]],
    ["identity", "恒等式", [
      (i) => { const a = i + 1, b = 7 - i; return [`a(x−1)+b(x+1) = ${a + b}x${sg(b - a)} が x の恒等式のとき、a は？`, a, "係数を比べる", `a+b=${a + b}, b−a=${b - a} より a=${a}`]; },
      (i) => { const k = (i % 2 ? -1 : 1) * (1 + (i >> 1)), m = i + 1, n = i - 2, v = k * k + m * k + n; return [`x²${sg(m)}x${sg(n)} = (x${sg(-k)})²+b(x${sg(-k)})+c が恒等式のとき、c は？`, v, `両辺に x=${k} を代入`, `c = ${v}`]; },
      (i) => { const a = i + 2, b = i - 7; return [`(${a + b}x${sg(2 * a + b)})/((x+1)(x+2)) = a/(x+1)+b/(x+2) が恒等式のとき、a は？`, a, "分母を払って x=−1 を代入", `x=−1 を代入すると a=${a}`]; }]]
  ];

  const unitProblems = UNITS.map(([key, name, levels]) => levels.flatMap((make, lv) =>
    Array.from({ length: SIZE[lv] }, (_, i) => {
      const [ja, ans, hint, explain] = make(i);
      const id = `M2-${key}-${lv + 1}-${i + 1}`;
      return { id, pid: id, unit: key, lv: lv + 1, type: "math", label: `${name}・${NAMES[lv]}`, ja, answer: String(ans), hint, explain };
    })));
  const all = unitProblems.flat();

  WORKBOOKS[ID] = { title: "数学Ⅱ 練習問題", answerMode: "physics",
    sections: UNITS.map(([key, name], u) => ({ id: key, title: name, problems: unitProblems[u] })) };
  learningMenus["数学Ⅱ"] = [{ title: "練習問題", sub: "Math II Drill", icon: "📚",
    children: [{ title: "今日の学習・単元別", sub: "第1章 式と証明", icon: "📘", workbook: ID }] }];

  function state() {
    const rec = getWorkbookRecord(ID);
    rec.srs ||= {};
    rec.drill ||= { units: UNITS.map((u) => u[0]), count: 10, level: {}, recent: {}, plan: null };
    return rec;
  }

  // 直近5問(今のレベル)で4問正解なら昇級、3問不正解なら降級
  function judge(drill, key, lv, ok) {
    const now = drill.level[key] || 1;
    if (lv !== now) return;
    const r = (drill.recent[key] ||= []);
    r.push(ok);
    if (r.length > 5) r.shift();
    const good = r.filter(Boolean).length;
    if (good >= 4 && now < 3) { drill.level[key] = now + 1; drill.recent[key] = []; }
    else if (r.length - good >= 3 && now > 1) { drill.level[key] = now - 1; drill.recent[key] = []; }
  }

  // 復習日の問題 → 低いレベルの単元を2倍の割合で今のレベルから出題
  function makeQueue() {
    const { srs, drill } = state(), today = todayString();
    const pool = all.filter((p) => drill.units.includes(p.unit));
    const queue = pool.filter((p) => srs[p.id] && srs[p.id].due <= today)
      .sort((a, b) => srs[b.id].weak - srs[a.id].weak || srs[a.id].due.localeCompare(srs[b.id].due))
      .slice(0, drill.count);
    const lvOf = (k) => drill.level[k] || 1;
    const order = drill.units.slice().sort((a, b) => lvOf(a) - lvOf(b))
      .flatMap((k) => (lvOf(k) === 1 ? [k, k] : [k]));
    const lists = {};
    drill.units.forEach((k) => {
      lists[k] = pool.filter((p) => p.unit === k && p.lv === lvOf(k) && !queue.includes(p))
        .sort((a, b) => (srs[a.id] ? srs[a.id].due : "").localeCompare(srs[b.id] ? srs[b.id].due : ""));
    });
    let added = true;
    while (queue.length < drill.count && added) {
      added = false;
      for (const k of order) {
        if (queue.length >= drill.count) break;
        const p = lists[k].shift();
        if (p) { queue.push(p); added = true; }
      }
    }
    return queue.map((p) => p.id);
  }

  function today() {
    const { drill } = state();
    if (!drill.plan || drill.plan.date !== todayString()) {
      drill.plan = { date: todayString(), queue: makeQueue(), done: [] };
      saveUserData();
    }
    return drill.plan;
  }

  const baseFinish = finishPhysics;
  finishPhysics = function (gaveUp, selfChecked) {
    if (activeWorkbookId !== ID || !physicsQuiz || physicsQuiz.phase !== "answer") return baseFinish(gaveUp, selfChecked);
    const p = physicsQuiz.problems[physicsQuiz.index];
    const ok = !gaveUp && !physicsQuiz.hintUsed && physicsQuiz.attempts <= 1;
    baseFinish(gaveUp, selfChecked);
    const { srs, drill } = state();
    const result = scheduleResult(srs[p.id], ok, todayString(), !!srs[p.id]);
    srs[p.id] = result.record;
    if (!result.practice) judge(drill, p.unit, p.lv, ok);
    if (drill.plan && !drill.plan.done.includes(p.id)) drill.plan.done.push(p.id);
    saveUserData();
  };

  const panel = document.createElement("div");
  panel.className = "panel";
  panel.id = "drill-panel";
  workbookSections.parentNode.insertBefore(panel, workbookSections);

  function add(tag, props) {
    const el = Object.assign(document.createElement(tag), props);
    panel.appendChild(el);
    return el;
  }
  function renderPanel() {
    panel.hidden = activeWorkbookId !== ID;
    if (panel.hidden) return;
    const { drill } = state(), plan = today();
    const rest = plan.queue.filter((id) => !plan.done.includes(id));
    panel.innerHTML = "";
    add("h3", { textContent: "今日の学習" });
    UNITS.forEach(([key, name]) => {
      const label = add("label", { className: "note" });
      label.style.display = "block";
      const box = Object.assign(document.createElement("input"), { type: "checkbox", checked: drill.units.includes(key) });
      box.addEventListener("change", () => {
        drill.units = box.checked ? drill.units.concat(key) : drill.units.filter((k) => k !== key);
        drill.plan = null; saveUserData(); renderPanel();
      });
      label.append(box, ` ${name}(今のレベル: ${NAMES[(drill.level[key] || 1) - 1]})`);
    });
    add("p", { className: "note", textContent: "1日の問題数" });
    const select = add("select", { className: "text-input", id: "drill-count" });
    [5, 10, 15, 20].forEach((n) => select.appendChild(Object.assign(document.createElement("option"), { value: n, textContent: n + " 問" })));
    select.value = drill.count;
    select.addEventListener("change", () => { drill.count = Number(select.value); drill.plan = null; saveUserData(); renderPanel(); });
    const start = add("button", { id: "drill-start", className: "primary-button",
      textContent: rest.length ? `今日の問題を解く(残り ${rest.length} 問)` : "今日の分は完了", disabled: !rest.length });
    start.addEventListener("click", () => beginPhysics(rest.map((id) => all.find((p) => p.id === id)), "今日の学習", "section", 0));
  }
  const baseRender = renderWorkbook;
  renderWorkbook = function () { baseRender(); renderPanel(); };
})();

// 数学Ⅱ 第2章 オリジナル練習問題(lv: 1基本 2応用 3発展)
const MATH2_CH2_PROBLEMS = [
{"id": "M2-complex-1-1", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(1+i)(2−i) の実部は？", "answer": "3", "hint": "i² = −1"},
{"id": "M2-complex-1-2", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(2+2i)(3−2i) の実部は？", "answer": "10", "hint": "i² = −1"},
{"id": "M2-complex-1-3", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(3+3i)(4−3i) の実部は？", "answer": "21", "hint": "i² = −1"},
{"id": "M2-complex-1-4", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(4+i)(5−4i) の実部は？", "answer": "24", "hint": "i² = −1"},
{"id": "M2-complex-1-5", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(5+2i)(2−5i) の実部は？", "answer": "20", "hint": "i² = −1"},
{"id": "M2-complex-1-6", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(6+3i)(3−i) の実部は？", "answer": "21", "hint": "i² = −1"},
{"id": "M2-complex-1-7", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(7+i)(4−2i) の実部は？", "answer": "30", "hint": "i² = −1"},
{"id": "M2-complex-1-8", "unit": "complex", "unitName": "複素数", "lv": 1, "ja": "(8+2i)(5−3i) の実部は？", "answer": "46", "hint": "i² = −1"},
{"id": "M2-complex-2-1", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(5+i)/(1+i) の実部は？", "answer": "3", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-2", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(7+3i)/(1+i) の実部は？", "answer": "5", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-3", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(9+5i)/(1+i) の実部は？", "answer": "7", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-4", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(11+i)/(1+i) の実部は？", "answer": "6", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-5", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(13+3i)/(1+i) の実部は？", "answer": "8", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-6", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(15+5i)/(1+i) の実部は？", "answer": "10", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-2-7", "unit": "complex", "unitName": "複素数", "lv": 2, "ja": "(17+i)/(1+i) の実部は？", "answer": "9", "hint": "分母の共役な複素数 1−i を分母と分子に掛ける"},
{"id": "M2-complex-3-1", "unit": "complex", "unitName": "複素数", "lv": 3, "ja": "(x+yi)(1+2i) = −4+7i を満たす実数 x は？", "answer": "2", "hint": "両辺を割るか、実部と虚部を比べる"},
{"id": "M2-complex-3-2", "unit": "complex", "unitName": "複素数", "lv": 3, "ja": "(x+yi)(3+i) = −7+11i を満たす実数 x は？", "answer": "-1", "hint": "両辺を割るか、実部と虚部を比べる"},
{"id": "M2-complex-3-3", "unit": "complex", "unitName": "複素数", "lv": 3, "ja": "(x+yi)(2−i) = 8−9i を満たす実数 x は？", "answer": "5", "hint": "両辺を割るか、実部と虚部を比べる"},
{"id": "M2-complex-3-4", "unit": "complex", "unitName": "複素数", "lv": 3, "ja": "(x+yi)(1−3i) = 12−6i を満たす実数 x は？", "answer": "3", "hint": "両辺を割るか、実部と虚部を比べる"},
{"id": "M2-complex-3-5", "unit": "complex", "unitName": "複素数", "lv": 3, "ja": "(x+yi)(2+3i) = −11−10i を満たす実数 x は？", "answer": "-4", "hint": "両辺を割るか、実部と虚部を比べる"},
{"id": "M2-discriminant-1-1", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+2x−3=0 の判別式 D の値は？", "answer": "16", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-2", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+3x−1=0 の判別式 D の値は？", "answer": "13", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-3", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+4x+1=0 の判別式 D の値は？", "answer": "12", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-4", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+5x+3=0 の判別式 D の値は？", "answer": "13", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-5", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+6x−3=0 の判別式 D の値は？", "answer": "48", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-6", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+7x−1=0 の判別式 D の値は？", "answer": "53", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-7", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+8x+1=0 の判別式 D の値は？", "answer": "60", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-1-8", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 1, "ja": "2次方程式 x²+9x+3=0 の判別式 D の値は？", "answer": "69", "hint": "D = b² − 4ac"},
{"id": "M2-discriminant-2-1", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+4=0 が重解をもつ正の定数 k は？", "answer": "4", "hint": "D = 0"},
{"id": "M2-discriminant-2-2", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+9=0 が重解をもつ正の定数 k は？", "answer": "6", "hint": "D = 0"},
{"id": "M2-discriminant-2-3", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+16=0 が重解をもつ正の定数 k は？", "answer": "8", "hint": "D = 0"},
{"id": "M2-discriminant-2-4", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+25=0 が重解をもつ正の定数 k は？", "answer": "10", "hint": "D = 0"},
{"id": "M2-discriminant-2-5", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+36=0 が重解をもつ正の定数 k は？", "answer": "12", "hint": "D = 0"},
{"id": "M2-discriminant-2-6", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+49=0 が重解をもつ正の定数 k は？", "answer": "14", "hint": "D = 0"},
{"id": "M2-discriminant-2-7", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 2, "ja": "x²+kx+64=0 が重解をもつ正の定数 k は？", "answer": "16", "hint": "D = 0"},
{"id": "M2-discriminant-3-1", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 3, "ja": "x²+2mx+2m+3=0 が虚数解をもつような整数 m は何個？", "answer": "3", "hint": "D/4 < 0 を m の2次不等式として解く"},
{"id": "M2-discriminant-3-2", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 3, "ja": "x²+2mx+m+6=0 が虚数解をもつような整数 m は何個？", "answer": "4", "hint": "D/4 < 0 を m の2次不等式として解く"},
{"id": "M2-discriminant-3-3", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 3, "ja": "x²+2mx+m+12=0 が虚数解をもつような整数 m は何個？", "answer": "6", "hint": "D/4 < 0 を m の2次不等式として解く"},
{"id": "M2-discriminant-3-4", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 3, "ja": "x²+2mx+5m+6=0 が虚数解をもつような整数 m は何個？", "answer": "6", "hint": "D/4 < 0 を m の2次不等式として解く"},
{"id": "M2-discriminant-3-5", "unit": "discriminant", "unitName": "2次方程式の解と判別式", "lv": 3, "ja": "x²+2mx+m+20=0 が虚数解をもつような整数 m は何個？", "answer": "8", "hint": "D/4 < 0 を m の2次不等式として解く"},
{"id": "M2-vieta-1-1", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+3x−5=0 の2つの解を α, β とする。α+β の値は？", "answer": "-3", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-2", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+4x−4=0 の2つの解を α, β とする。αβ の値は？", "answer": "-4", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-3", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+5x−3=0 の2つの解を α, β とする。α+β の値は？", "answer": "-5", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-4", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+6x−2=0 の2つの解を α, β とする。αβ の値は？", "answer": "-2", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-5", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+7x−1=0 の2つの解を α, β とする。α+β の値は？", "answer": "-7", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-6", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+8x+7=0 の2つの解を α, β とする。αβ の値は？", "answer": "7", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-7", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+9x+1=0 の2つの解を α, β とする。α+β の値は？", "answer": "-9", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-1-8", "unit": "vieta", "unitName": "解と係数の関係", "lv": 1, "ja": "x²+10x+2=0 の2つの解を α, β とする。αβ の値は？", "answer": "2", "hint": "α+β = −b/a, αβ = c/a"},
{"id": "M2-vieta-2-1", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−8x+2=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "60", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-2", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−7x+3=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "43", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-3", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−6x+4=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "28", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-4", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−5x+5=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "15", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-5", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−4x+6=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "4", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-6", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−3x+7=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "-5", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-2-7", "unit": "vieta", "unitName": "解と係数の関係", "lv": 2, "ja": "x²−2x+8=0 の2つの解を α, β とする。α²+β² の値は？", "answer": "-12", "hint": "(α+β)² − 2αβ"},
{"id": "M2-vieta-3-1", "unit": "vieta", "unitName": "解と係数の関係", "lv": 3, "ja": "x²+2x+3=0 の2つの解を α, β とする。α³+β³ の値は？", "answer": "10", "hint": "(α+β)³ − 3αβ(α+β)"},
{"id": "M2-vieta-3-2", "unit": "vieta", "unitName": "解と係数の関係", "lv": 3, "ja": "x²−3x+1=0 の2つの解を α, β とする。α³+β³ の値は？", "answer": "18", "hint": "(α+β)³ − 3αβ(α+β)"},
{"id": "M2-vieta-3-3", "unit": "vieta", "unitName": "解と係数の関係", "lv": 3, "ja": "x²+4x−2=0 の2つの解を α, β とする。α³+β³ の値は？", "answer": "-88", "hint": "(α+β)³ − 3αβ(α+β)"},
{"id": "M2-vieta-3-4", "unit": "vieta", "unitName": "解と係数の関係", "lv": 3, "ja": "x²−x+5=0 の2つの解を α, β とする。α³+β³ の値は？", "answer": "-14", "hint": "(α+β)³ − 3αβ(α+β)"},
{"id": "M2-vieta-3-5", "unit": "vieta", "unitName": "解と係数の関係", "lv": 3, "ja": "x²+3x−3=0 の2つの解を α, β とする。α³+β³ の値は？", "answer": "-54", "hint": "(α+β)³ − 3αβ(α+β)"},
{"id": "M2-factor-1-1", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³−4x+1 を x+1 で割った余りは？", "answer": "4", "hint": "剰余の定理"},
{"id": "M2-factor-1-2", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³−3x+2 を x−1 で割った余りは？", "answer": "0", "hint": "剰余の定理"},
{"id": "M2-factor-1-3", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³−2x+3 を x+2 で割った余りは？", "answer": "-1", "hint": "剰余の定理"},
{"id": "M2-factor-1-4", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³−x+4 を x−2 で割った余りは？", "answer": "10", "hint": "剰余の定理"},
{"id": "M2-factor-1-5", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³+5x+5 を x+3 で割った余りは？", "answer": "-37", "hint": "剰余の定理"},
{"id": "M2-factor-1-6", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³+x+6 を x−3 で割った余りは？", "answer": "36", "hint": "剰余の定理"},
{"id": "M2-factor-1-7", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³+2x+7 を x+4 で割った余りは？", "answer": "-65", "hint": "剰余の定理"},
{"id": "M2-factor-1-8", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 1, "ja": "P(x)=x³+3x+8 を x−4 で割った余りは？", "answer": "84", "hint": "剰余の定理"},
{"id": "M2-factor-2-1", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+x²+kx+5 が x−1 で割り切れるとき、k は？", "answer": "-7", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-2", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+2x²+kx−7 が x+1 で割り切れるとき、k は？", "answer": "-6", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-3", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+3x²+kx−10 が x−2 で割り切れるとき、k は？", "answer": "-5", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-4", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+4x²+kx−16 が x+2 で割り切れるとき、k は？", "answer": "-4", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-5", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+5x²+kx−63 が x−3 で割り切れるとき、k は？", "answer": "-3", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-6", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+6x²+kx−33 が x+3 で割り切れるとき、k は？", "answer": "-2", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-2-7", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 2, "ja": "x³+7x²+kx−7 が x−1 で割り切れるとき、k は？", "answer": "-1", "hint": "因数定理 P(c)=0"},
{"id": "M2-factor-3-1", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 3, "ja": "x³+ax²+bx−6 が (x−1)(x−2) で割り切れるとき、a は？", "answer": "-6", "hint": "P(x)=0 の解を2つ代入して連立する"},
{"id": "M2-factor-3-2", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 3, "ja": "x³+ax²+bx+4 が (x−1)(x+1) で割り切れるとき、a は？", "answer": "-4", "hint": "P(x)=0 の解を2つ代入して連立する"},
{"id": "M2-factor-3-3", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 3, "ja": "x³+ax²+bx+6 が (x−2)(x+3) で割り切れるとき、a は？", "answer": "0", "hint": "P(x)=0 の解を2つ代入して連立する"},
{"id": "M2-factor-3-4", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 3, "ja": "x³+ax²+bx−10 が (x+1)(x+2) で割り切れるとき、a は？", "answer": "-2", "hint": "P(x)=0 の解を2つ代入して連立する"},
{"id": "M2-factor-3-5", "unit": "factor", "unitName": "剰余の定理と因数定理", "lv": 3, "ja": "x³+ax²+bx−6 が (x−3)(x+1) で割り切れるとき、a は？", "answer": "0", "hint": "P(x)=0 の解を2つ代入して連立する"},
{"id": "M2-higher-1-1", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−6x²+11x−6=0 の最も大きい解は？", "answer": "3", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-2", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−2x²−x+2=0 の最も大きい解は？", "answer": "2", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-3", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−2x²−5x+6=0 の最も大きい解は？", "answer": "3", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-4", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−5x²+2x+8=0 の最も大きい解は？", "answer": "4", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-5", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−7x−6=0 の最も大きい解は？", "answer": "3", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-6", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−10x²+29x−20=0 の最も大きい解は？", "answer": "5", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-7", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−2x²−9x+18=0 の最も大きい解は？", "answer": "3", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-1-8", "unit": "higher", "unitName": "高次方程式", "lv": 1, "ja": "方程式 x³−6x²+3x+10=0 の最も大きい解は？", "answer": "5", "hint": "因数定理で解を1つ見つける"},
{"id": "M2-higher-2-1", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−5x²+4=0 の正の解の和は？", "answer": "3", "hint": "x²=t とおく"},
{"id": "M2-higher-2-2", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−10x²+9=0 の正の解の和は？", "answer": "4", "hint": "x²=t とおく"},
{"id": "M2-higher-2-3", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−13x²+36=0 の正の解の和は？", "answer": "5", "hint": "x²=t とおく"},
{"id": "M2-higher-2-4", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−17x²+16=0 の正の解の和は？", "answer": "5", "hint": "x²=t とおく"},
{"id": "M2-higher-2-5", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−29x²+100=0 の正の解の和は？", "answer": "7", "hint": "x²=t とおく"},
{"id": "M2-higher-2-6", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−25x²+144=0 の正の解の和は？", "answer": "7", "hint": "x²=t とおく"},
{"id": "M2-higher-2-7", "unit": "higher", "unitName": "高次方程式", "lv": 2, "ja": "方程式 x⁴−34x²+225=0 の正の解の和は？", "answer": "8", "hint": "x²=t とおく"},
{"id": "M2-higher-3-1", "unit": "higher", "unitName": "高次方程式", "lv": 3, "ja": "x³−4x²+6x−4=0 が 1+i を解にもつとき、実数解は？", "answer": "2", "hint": "共役な複素数も解。解と係数の関係を使う"},
{"id": "M2-higher-3-2", "unit": "higher", "unitName": "高次方程式", "lv": 3, "ja": "x³−x²+3x+5=0 が 1+2i を解にもつとき、実数解は？", "answer": "-1", "hint": "共役な複素数も解。解と係数の関係を使う"},
{"id": "M2-higher-3-3", "unit": "higher", "unitName": "高次方程式", "lv": 3, "ja": "x³−7x²+17x−15=0 が 2+i を解にもつとき、実数解は？", "answer": "3", "hint": "共役な複素数も解。解と係数の関係を使う"},
{"id": "M2-higher-3-4", "unit": "higher", "unitName": "高次方程式", "lv": 3, "ja": "x³+x²+8x−10=0 が −1+3i を解にもつとき、実数解は？", "answer": "1", "hint": "共役な複素数も解。解と係数の関係を使う"},
{"id": "M2-higher-3-5", "unit": "higher", "unitName": "高次方程式", "lv": 3, "ja": "x³−4x²+x+26=0 が 3+2i を解にもつとき、実数解は？", "answer": "-2", "hint": "共役な複素数も解。解と係数の関係を使う"}
];
if (typeof module !== "undefined") module.exports = MATH2_CH2_PROBLEMS;

// 数学Ⅱ 第3章 オリジナル練習問題(lv: 1基本 2応用 3発展)
const MATH2_CH3_PROBLEMS = [
{"id": "M2-point-1-1", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(−3, −5), B(−1, −7) の中点を (p, q) とする。p+q は？", "answer": "-8", "hint": "中点は座標の平均"},
{"id": "M2-point-1-2", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(−2, −3), B(2, −7) の中点を (p, q) とする。p+q は？", "answer": "-5", "hint": "中点は座標の平均"},
{"id": "M2-point-1-3", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(−1, −1), B(5, −7) の中点を (p, q) とする。p+q は？", "answer": "-2", "hint": "中点は座標の平均"},
{"id": "M2-point-1-4", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(0, 1), B(2, −7) の中点を (p, q) とする。p+q は？", "answer": "-2", "hint": "中点は座標の平均"},
{"id": "M2-point-1-5", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(1, 3), B(5, 1) の中点を (p, q) とする。p+q は？", "answer": "5", "hint": "中点は座標の平均"},
{"id": "M2-point-1-6", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(2, 5), B(8, 1) の中点を (p, q) とする。p+q は？", "answer": "8", "hint": "中点は座標の平均"},
{"id": "M2-point-1-7", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(3, 7), B(5, 1) の中点を (p, q) とする。p+q は？", "answer": "8", "hint": "中点は座標の平均"},
{"id": "M2-point-1-8", "unit": "point", "unitName": "点の座標と分点", "lv": 1, "ja": "A(4, 9), B(8, 1) の中点を (p, q) とする。p+q は？", "answer": "11", "hint": "中点は座標の平均"},
{"id": "M2-point-2-1", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(−4), B(−1) を結ぶ線分 AB を 1:2 に内分する点の座標は？", "answer": "-3", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-2", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(−3), B(3) を結ぶ線分 AB を 2:1 に内分する点の座標は？", "answer": "1", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-3", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(−2), B(10) を結ぶ線分 AB を 1:3 に内分する点の座標は？", "answer": "1", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-4", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(−1), B(4) を結ぶ線分 AB を 3:2 に内分する点の座標は？", "answer": "2", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-5", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(0), B(10) を結ぶ線分 AB を 2:3 に内分する点の座標は？", "answer": "4", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-6", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(1), B(16) を結ぶ線分 AB を 4:1 に内分する点の座標は？", "answer": "13", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-2-7", "unit": "point", "unitName": "点の座標と分点", "lv": 2, "ja": "A(2), B(9) を結ぶ線分 AB を 3:4 に内分する点の座標は？", "answer": "5", "hint": "(na+mb)/(m+n)"},
{"id": "M2-point-3-1", "unit": "point", "unitName": "点の座標と分点", "lv": 3, "ja": "A(−2), B(−1) を結ぶ線分 AB を 2:1 に外分する点の座標は？", "answer": "0", "hint": "(−na+mb)/(m−n)"},
{"id": "M2-point-3-2", "unit": "point", "unitName": "点の座標と分点", "lv": 3, "ja": "A(−1), B(3) を結ぶ線分 AB を 3:1 に外分する点の座標は？", "answer": "5", "hint": "(−na+mb)/(m−n)"},
{"id": "M2-point-3-3", "unit": "point", "unitName": "点の座標と分点", "lv": 3, "ja": "A(0), B(−3) を結ぶ線分 AB を 1:2 に外分する点の座標は？", "answer": "3", "hint": "(−na+mb)/(m−n)"},
{"id": "M2-point-3-4", "unit": "point", "unitName": "点の座標と分点", "lv": 3, "ja": "A(1), B(5) を結ぶ線分 AB を 3:2 に外分する点の座標は？", "answer": "13", "hint": "(−na+mb)/(m−n)"},
{"id": "M2-point-3-5", "unit": "point", "unitName": "点の座標と分点", "lv": 3, "ja": "A(2), B(−8) を結ぶ線分 AB を 1:3 に外分する点の座標は？", "answer": "7", "hint": "(−na+mb)/(m−n)"},
{"id": "M2-line-1-1", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (−3, 1) を通り、傾き 2 の直線の y 切片は？", "answer": "7", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-2", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (−2, 2) を通り、傾き −3 の直線の y 切片は？", "answer": "-4", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-3", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (−1, 3) を通り、傾き 4 の直線の y 切片は？", "answer": "7", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-4", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (0, 4) を通り、傾き −1 の直線の y 切片は？", "answer": "4", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-5", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (1, 5) を通り、傾き 5 の直線の y 切片は？", "answer": "0", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-6", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (2, 6) を通り、傾き −2 の直線の y 切片は？", "answer": "10", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-7", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (3, 7) を通り、傾き 3 の直線の y 切片は？", "answer": "-2", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-1-8", "unit": "line", "unitName": "直線の方程式と距離", "lv": 1, "ja": "点 (4, 8) を通り、傾き −4 の直線の y 切片は？", "answer": "24", "hint": "y−y₁ = m(x−x₁)"},
{"id": "M2-line-2-1", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−1, 1), (2, 7) を通る直線の y 切片は？", "answer": "3", "hint": "まず傾きを求める"},
{"id": "M2-line-2-2", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−2, 6), (3, 1) を通る直線の y 切片は？", "answer": "4", "hint": "まず傾きを求める"},
{"id": "M2-line-2-3", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−1, −5), (4, 10) を通る直線の y 切片は？", "answer": "-2", "hint": "まず傾きを求める"},
{"id": "M2-line-2-4", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−2, 9), (2, 1) を通る直線の y 切片は？", "answer": "5", "hint": "まず傾きを求める"},
{"id": "M2-line-2-5", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−1, −3), (3, 13) を通る直線の y 切片は？", "answer": "1", "hint": "まず傾きを求める"},
{"id": "M2-line-2-6", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−2, 5), (4, −13) を通る直線の y 切片は？", "answer": "-1", "hint": "まず傾きを求める"},
{"id": "M2-line-2-7", "unit": "line", "unitName": "直線の方程式と距離", "lv": 2, "ja": "2点 (−1, −9), (2, 6) を通る直線の y 切片は？", "answer": "-4", "hint": "まず傾きを求める"},
{"id": "M2-line-3-1", "unit": "line", "unitName": "直線の方程式と距離", "lv": 3, "ja": "点 (1, 2) と直線 3x+4y−1=0 の距離は？", "answer": "2", "hint": "|ax₁+by₁+c|/√(a²+b²)"},
{"id": "M2-line-3-2", "unit": "line", "unitName": "直線の方程式と距離", "lv": 3, "ja": "点 (−2, 1) と直線 3x+4y−13=0 の距離は？", "answer": "3", "hint": "|ax₁+by₁+c|/√(a²+b²)"},
{"id": "M2-line-3-3", "unit": "line", "unitName": "直線の方程式と距離", "lv": 3, "ja": "点 (3, −1) と直線 3x+4y=0 の距離は？", "answer": "1", "hint": "|ax₁+by₁+c|/√(a²+b²)"},
{"id": "M2-line-3-4", "unit": "line", "unitName": "直線の方程式と距離", "lv": 3, "ja": "点 (0, 4) と直線 3x+4y−36=0 の距離は？", "answer": "4", "hint": "|ax₁+by₁+c|/√(a²+b²)"},
{"id": "M2-line-3-5", "unit": "line", "unitName": "直線の方程式と距離", "lv": 3, "ja": "点 (2, 2) と直線 3x+4y+11=0 の距離は？", "answer": "5", "hint": "|ax₁+by₁+c|/√(a²+b²)"},
{"id": "M2-circle-1-1", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (1, −2) を通る円の方程式 x²+y²=k の k は？", "answer": "5", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-2", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (2, −3) を通る円の方程式 x²+y²=k の k は？", "answer": "13", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-3", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (3, −4) を通る円の方程式 x²+y²=k の k は？", "answer": "25", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-4", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (4, −2) を通る円の方程式 x²+y²=k の k は？", "answer": "20", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-5", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (5, −3) を通る円の方程式 x²+y²=k の k は？", "answer": "34", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-6", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (6, −4) を通る円の方程式 x²+y²=k の k は？", "answer": "52", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-7", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (7, −2) を通る円の方程式 x²+y²=k の k は？", "answer": "53", "hint": "点の座標を代入する"},
{"id": "M2-circle-1-8", "unit": "circle", "unitName": "円の方程式", "lv": 1, "ja": "原点を中心とし、点 (8, −3) を通る円の方程式 x²+y²=k の k は？", "answer": "73", "hint": "点の座標を代入する"},
{"id": "M2-circle-2-1", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²−2x−4y−4=0 の半径は？", "answer": "3", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-2", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²+4x−2y−11=0 の半径は？", "answer": "4", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-3", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²−6x+2y+6=0 の半径は？", "answer": "2", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-4", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²+2x+6y−15=0 の半径は？", "answer": "5", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-5", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²−8x−4y+19=0 の半径は？", "answer": "1", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-6", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²−4x+8y−16=0 の半径は？", "answer": "6", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-2-7", "unit": "circle", "unitName": "円の方程式", "lv": 2, "ja": "円 x²+y²+6x−6y−31=0 の半径は？", "answer": "7", "hint": "x, y それぞれを平方完成する"},
{"id": "M2-circle-3-1", "unit": "circle", "unitName": "円の方程式", "lv": 3, "ja": "3点 O(0, 0), A(2, 0), B(0, 4) を通る円の半径を r とする。r² は？", "answer": "5", "hint": "直角三角形の外接円の中心は斜辺の中点"},
{"id": "M2-circle-3-2", "unit": "circle", "unitName": "円の方程式", "lv": 3, "ja": "3点 O(0, 0), A(6, 0), B(0, 2) を通る円の半径を r とする。r² は？", "answer": "10", "hint": "直角三角形の外接円の中心は斜辺の中点"},
{"id": "M2-circle-3-3", "unit": "circle", "unitName": "円の方程式", "lv": 3, "ja": "3点 O(0, 0), A(4, 0), B(0, 6) を通る円の半径を r とする。r² は？", "answer": "13", "hint": "直角三角形の外接円の中心は斜辺の中点"},
{"id": "M2-circle-3-4", "unit": "circle", "unitName": "円の方程式", "lv": 3, "ja": "3点 O(0, 0), A(8, 0), B(0, 6) を通る円の半径を r とする。r² は？", "answer": "25", "hint": "直角三角形の外接円の中心は斜辺の中点"},
{"id": "M2-circle-3-5", "unit": "circle", "unitName": "円の方程式", "lv": 3, "ja": "3点 O(0, 0), A(10, 0), B(0, 4) を通る円の半径を r とする。r² は？", "answer": "29", "hint": "直角三角形の外接円の中心は斜辺の中点"},
{"id": "M2-tangent-1-1", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=5 上の点 (1, 2) における接線を 1x+2y=k とする。k は？", "answer": "5", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-2", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=13 上の点 (2, 3) における接線を 2x+3y=k とする。k は？", "answer": "13", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-3", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=10 上の点 (3, 1) における接線を 3x+y=k とする。k は？", "answer": "10", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-4", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=17 上の点 (4, 1) における接線を 4x+y=k とする。k は？", "answer": "17", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-5", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=29 上の点 (2, 5) における接線を 2x+5y=k とする。k は？", "answer": "29", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-6", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=25 上の点 (3, 4) における接線を 3x+4y=k とする。k は？", "answer": "25", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-7", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=26 上の点 (5, 1) における接線を 5x+y=k とする。k は？", "answer": "26", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-1-8", "unit": "tangent", "unitName": "円と直線", "lv": 1, "ja": "円 x²+y²=41 上の点 (4, 5) における接線を 4x+5y=k とする。k は？", "answer": "41", "hint": "接線は x₁x+y₁y=r²"},
{"id": "M2-tangent-2-1", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−15=0 が円 x²+y²=25 によって切り取られる線分の長さは？", "answer": "8", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-2", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−20=0 が円 x²+y²=25 によって切り取られる線分の長さは？", "answer": "6", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-3", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−30=0 が円 x²+y²=100 によって切り取られる線分の長さは？", "answer": "16", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-4", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−40=0 が円 x²+y²=100 によって切り取られる線分の長さは？", "answer": "12", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-5", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−25=0 が円 x²+y²=169 によって切り取られる線分の長さは？", "answer": "24", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-6", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−60=0 が円 x²+y²=169 によって切り取られる線分の長さは？", "answer": "10", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-2-7", "unit": "tangent", "unitName": "円と直線", "lv": 2, "ja": "直線 3x+4y−40=0 が円 x²+y²=289 によって切り取られる線分の長さは？", "answer": "30", "hint": "中心から直線までの距離と三平方の定理"},
{"id": "M2-tangent-3-1", "unit": "tangent", "unitName": "円と直線", "lv": 3, "ja": "直線 y=x+k が円 x²+y²=1 に接するとき、k² は？", "answer": "2", "hint": "中心と直線の距離が半径に等しい"},
{"id": "M2-tangent-3-2", "unit": "tangent", "unitName": "円と直線", "lv": 3, "ja": "直線 y=x+k が円 x²+y²=9 に接するとき、k² は？", "answer": "18", "hint": "中心と直線の距離が半径に等しい"},
{"id": "M2-tangent-3-3", "unit": "tangent", "unitName": "円と直線", "lv": 3, "ja": "直線 y=2x+k が円 x²+y²=1 に接するとき、k² は？", "answer": "5", "hint": "中心と直線の距離が半径に等しい"},
{"id": "M2-tangent-3-4", "unit": "tangent", "unitName": "円と直線", "lv": 3, "ja": "直線 y=3x+k が円 x²+y²=4 に接するとき、k² は？", "answer": "40", "hint": "中心と直線の距離が半径に等しい"},
{"id": "M2-tangent-3-5", "unit": "tangent", "unitName": "円と直線", "lv": 3, "ja": "直線 y=2x+k が円 x²+y²=9 に接するとき、k² は？", "answer": "45", "hint": "中心と直線の距離が半径に等しい"},
{"id": "M2-locus-1-1", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(−4, 0), B(0, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "-2", "hint": "AP²=BP²"},
{"id": "M2-locus-1-2", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(−3, 0), B(3, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "0", "hint": "AP²=BP²"},
{"id": "M2-locus-1-3", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(−2, 0), B(6, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "2", "hint": "AP²=BP²"},
{"id": "M2-locus-1-4", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(−1, 0), B(3, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "1", "hint": "AP²=BP²"},
{"id": "M2-locus-1-5", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(0, 0), B(6, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "3", "hint": "AP²=BP²"},
{"id": "M2-locus-1-6", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(1, 0), B(9, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "5", "hint": "AP²=BP²"},
{"id": "M2-locus-1-7", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(2, 0), B(6, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "4", "hint": "AP²=BP²"},
{"id": "M2-locus-1-8", "unit": "locus", "unitName": "軌跡と領域", "lv": 1, "ja": "2点 A(3, 0), B(9, 0) から等距離にある点の軌跡は直線 x=k である。k は？", "answer": "6", "hint": "AP²=BP²"},
{"id": "M2-locus-2-1", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(3, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その半径は？", "answer": "2", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-2", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(3, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その中心の x 座標は？", "answer": "4", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-3", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(6, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その半径は？", "answer": "4", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-4", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(6, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その中心の x 座標は？", "answer": "8", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-5", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(9, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その半径は？", "answer": "6", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-6", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(9, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その中心の x 座標は？", "answer": "12", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-2-7", "unit": "locus", "unitName": "軌跡と領域", "lv": 2, "ja": "A(0, 0), B(12, 0) に対し、AP:BP=2:1 を満たす点 P の軌跡は円である。その半径は？", "answer": "8", "hint": "AP²=4BP² を整理する"},
{"id": "M2-locus-3-1", "unit": "locus", "unitName": "軌跡と領域", "lv": 3, "ja": "x≥0, y≥0, x+y≤4, 2x+y≤6 のとき、3x+2y の最大値は？", "answer": "10", "hint": "領域の頂点を調べる"},
{"id": "M2-locus-3-2", "unit": "locus", "unitName": "軌跡と領域", "lv": 3, "ja": "x≥0, y≥0, x+y≤5, 2x+y≤8 のとき、3x+2y の最大値は？", "answer": "13", "hint": "領域の頂点を調べる"},
{"id": "M2-locus-3-3", "unit": "locus", "unitName": "軌跡と領域", "lv": 3, "ja": "x≥0, y≥0, x+y≤6, 2x+y≤10 のとき、3x+2y の最大値は？", "answer": "16", "hint": "領域の頂点を調べる"},
{"id": "M2-locus-3-4", "unit": "locus", "unitName": "軌跡と領域", "lv": 3, "ja": "x≥0, y≥0, x+y≤7, 2x+y≤10 のとき、3x+2y の最大値は？", "answer": "17", "hint": "領域の頂点を調べる"},
{"id": "M2-locus-3-5", "unit": "locus", "unitName": "軌跡と領域", "lv": 3, "ja": "x≥0, y≥0, x+y≤8, 2x+y≤14 のとき、3x+2y の最大値は？", "answer": "22", "hint": "領域の頂点を調べる"}
];
if (typeof module !== "undefined") module.exports = MATH2_CH3_PROBLEMS;

// 数学Ⅱ 第4章 オリジナル練習問題(lv: 1基本 2応用 3発展)
const MATH2_CH4_PROBLEMS = [
{"id": "M2-radian-1-1", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "30° を弧度法で表すと kπ である。k は？", "answer": "1/6", "hint": "180° = π"},
{"id": "M2-radian-1-2", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "45° を弧度法で表すと kπ である。k は？", "answer": "1/4", "hint": "180° = π"},
{"id": "M2-radian-1-3", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "60° を弧度法で表すと kπ である。k は？", "answer": "1/3", "hint": "180° = π"},
{"id": "M2-radian-1-4", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "120° を弧度法で表すと kπ である。k は？", "answer": "2/3", "hint": "180° = π"},
{"id": "M2-radian-1-5", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "135° を弧度法で表すと kπ である。k は？", "answer": "3/4", "hint": "180° = π"},
{"id": "M2-radian-1-6", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "150° を弧度法で表すと kπ である。k は？", "answer": "5/6", "hint": "180° = π"},
{"id": "M2-radian-1-7", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "210° を弧度法で表すと kπ である。k は？", "answer": "7/6", "hint": "180° = π"},
{"id": "M2-radian-1-8", "unit": "radian", "unitName": "弧度法と扇形", "lv": 1, "ja": "300° を弧度法で表すと kπ である。k は？", "answer": "5/3", "hint": "180° = π"},
{"id": "M2-radian-2-1", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 6、中心角 π/3 の扇形の弧の長さは kπ である。k は？", "answer": "2", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-2", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 4、中心角 π/2 の扇形の弧の長さは kπ である。k は？", "answer": "2", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-3", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 12、中心角 π/4 の扇形の弧の長さは kπ である。k は？", "answer": "3", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-4", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 5、中心角 π/6 の扇形の弧の長さは kπ である。k は？", "answer": "5/6", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-5", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 8、中心角 π/3 の扇形の弧の長さは kπ である。k は？", "answer": "8/3", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-6", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 9、中心角 π/6 の扇形の弧の長さは kπ である。k は？", "answer": "3/2", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-2-7", "unit": "radian", "unitName": "弧度法と扇形", "lv": 2, "ja": "半径 10、中心角 π/4 の扇形の弧の長さは kπ である。k は？", "answer": "5/2", "hint": "弧の長さ l = rθ"},
{"id": "M2-radian-3-1", "unit": "radian", "unitName": "弧度法と扇形", "lv": 3, "ja": "周の長さが 8 の扇形の面積が最大になるときの半径は？", "answer": "2", "hint": "l = L−2r として S = rl/2 を r の2次式にする"},
{"id": "M2-radian-3-2", "unit": "radian", "unitName": "弧度法と扇形", "lv": 3, "ja": "周の長さが 12 の扇形の面積が最大になるときの半径は？", "answer": "3", "hint": "l = L−2r として S = rl/2 を r の2次式にする"},
{"id": "M2-radian-3-3", "unit": "radian", "unitName": "弧度法と扇形", "lv": 3, "ja": "周の長さが 20 の扇形の面積が最大になるときの半径は？", "answer": "5", "hint": "l = L−2r として S = rl/2 を r の2次式にする"},
{"id": "M2-radian-3-4", "unit": "radian", "unitName": "弧度法と扇形", "lv": 3, "ja": "周の長さが 10 の扇形の面積が最大になるときの半径は？", "answer": "5/2", "hint": "l = L−2r として S = rl/2 を r の2次式にする"},
{"id": "M2-radian-3-5", "unit": "radian", "unitName": "弧度法と扇形", "lv": 3, "ja": "周の長さが 14 の扇形の面積が最大になるときの半径は？", "answer": "7/2", "hint": "l = L−2r として S = rl/2 を r の2次式にする"},
{"id": "M2-trigvalue-1-1", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "sin 210° の値は？", "answer": "-1/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-2", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "cos 150° の値は？", "answer": "-√3/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-3", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "tan 135° の値は？", "answer": "-1", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-4", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "sin 300° の値は？", "answer": "-√3/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-5", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "cos 240° の値は？", "answer": "-1/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-6", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "tan 210° の値は？", "answer": "√3/3", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-7", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "sin 135° の値は？", "answer": "√2/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-1-8", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 1, "ja": "cos 330° の値は？", "answer": "√3/2", "hint": "単位円で考える"},
{"id": "M2-trigvalue-2-1", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第2象限の角で sinθ=3/5 のとき、cosθ の値は？", "answer": "-4/5", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-2", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第2象限の角で sinθ=4/5 のとき、tanθ の値は？", "answer": "-4/3", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-3", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第3象限の角で sinθ=−5/13 のとき、cosθ の値は？", "answer": "-12/13", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-4", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第4象限の角で sinθ=−12/13 のとき、tanθ の値は？", "answer": "-12/5", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-5", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第2象限の角で sinθ=8/17 のとき、cosθ の値は？", "answer": "-15/17", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-6", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第3象限の角で sinθ=−7/25 のとき、tanθ の値は？", "answer": "7/24", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-2-7", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 2, "ja": "θ が第4象限の角で sinθ=−15/17 のとき、cosθ の値は？", "answer": "8/17", "hint": "sin²θ+cos²θ=1 と象限の符号"},
{"id": "M2-trigvalue-3-1", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 3, "ja": "sinθ+cosθ=1/2 のとき、sinθcosθ の値は？", "answer": "-3/8", "hint": "両辺を2乗する"},
{"id": "M2-trigvalue-3-2", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 3, "ja": "sinθ+cosθ=1/3 のとき、sinθcosθ の値は？", "answer": "-4/9", "hint": "両辺を2乗する"},
{"id": "M2-trigvalue-3-3", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 3, "ja": "sinθ+cosθ=−1/2 のとき、sinθcosθ の値は？", "answer": "-3/8", "hint": "両辺を2乗する"},
{"id": "M2-trigvalue-3-4", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 3, "ja": "sinθ+cosθ=1/4 のとき、sinθcosθ の値は？", "answer": "-15/32", "hint": "両辺を2乗する"},
{"id": "M2-trigvalue-3-5", "unit": "trigvalue", "unitName": "三角関数の値と相互関係", "lv": 3, "ja": "sinθ+cosθ=2/3 のとき、sinθcosθ の値は？", "answer": "-5/18", "hint": "両辺を2乗する"},
{"id": "M2-trigeq-1-1", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=sin(2θ) の周期は kπ である。k は？", "answer": "1", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-2", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=cos(3θ) の周期は kπ である。k は？", "answer": "2/3", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-3", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=tan(2θ) の周期は kπ である。k は？", "answer": "1/2", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-4", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=sin(4θ) の周期は kπ である。k は？", "answer": "1/2", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-5", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=cos(θ/2) の周期は kπ である。k は？", "answer": "4", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-6", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=tan(θ/3) の周期は kπ である。k は？", "answer": "3", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-7", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=sin(θ/3) の周期は kπ である。k は？", "answer": "6", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-1-8", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 1, "ja": "y=cos(6θ) の周期は kπ である。k は？", "answer": "1/3", "hint": "sin, cos は 2π/|k|、tan は π/|k|"},
{"id": "M2-trigeq-2-1", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、sinθ=1/2 の解の和は kπ である。k は？", "answer": "1", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-2", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、sinθ=−1/2 の解の和は kπ である。k は？", "answer": "3", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-3", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、cosθ=1/2 の解の和は kπ である。k は？", "answer": "2", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-4", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、cosθ=−√3/2 の解の和は kπ である。k は？", "answer": "2", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-5", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、sinθ=√2/2 の解の和は kπ である。k は？", "answer": "1", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-6", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、tanθ=1 の解の和は kπ である。k は？", "answer": "3/2", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-2-7", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 2, "ja": "0≤θ<2π のとき、tanθ=−√3 の解の和は kπ である。k は？", "answer": "7/3", "hint": "単位円で解をすべて求める"},
{"id": "M2-trigeq-3-1", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 3, "ja": "0≤θ<2π のとき、2sin²θ−sinθ−1=0 の解は何個？", "answer": "3", "hint": "置き換えや因数分解を使い、範囲に注意する"},
{"id": "M2-trigeq-3-2", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 3, "ja": "0≤θ<2π のとき、2cos²θ−cosθ=0 の解は何個？", "answer": "4", "hint": "置き換えや因数分解を使い、範囲に注意する"},
{"id": "M2-trigeq-3-3", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 3, "ja": "0≤θ<2π のとき、2cos²θ+3cosθ+1=0 の解は何個？", "answer": "3", "hint": "置き換えや因数分解を使い、範囲に注意する"},
{"id": "M2-trigeq-3-4", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 3, "ja": "0≤θ<2π のとき、sin2θ=1/2 の解は何個？", "answer": "4", "hint": "置き換えや因数分解を使い、範囲に注意する"},
{"id": "M2-trigeq-3-5", "unit": "trigeq", "unitName": "周期と三角方程式", "lv": 3, "ja": "0≤θ<2π のとき、cos3θ=0 の解は何個？", "answer": "6", "hint": "置き換えや因数分解を使い、範囲に注意する"},
{"id": "M2-addition-1-1", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "sin 15° の値は？", "answer": "(√6-√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-2", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "sin 75° の値は？", "answer": "(√6+√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-3", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "cos 15° の値は？", "answer": "(√6+√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-4", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "cos 75° の値は？", "answer": "(√6-√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-5", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "sin 105° の値は？", "answer": "(√6+√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-6", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "cos 105° の値は？", "answer": "(√2-√6)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-7", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "sin 165° の値は？", "answer": "(√6-√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-1-8", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 1, "ja": "cos 165° の値は？", "answer": "-(√6+√2)/4", "hint": "45°, 60°, 30° などの和や差に分ける"},
{"id": "M2-addition-2-1", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "cosθ=1/3 のとき、cos2θ の値は？", "answer": "-7/9", "hint": "2倍角の公式"},
{"id": "M2-addition-2-2", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "sinθ=1/3 のとき、cos2θ の値は？", "answer": "7/9", "hint": "2倍角の公式"},
{"id": "M2-addition-2-3", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "cosθ=2/3 のとき、cos2θ の値は？", "answer": "-1/9", "hint": "2倍角の公式"},
{"id": "M2-addition-2-4", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "sinθ=1/4 のとき、cos2θ の値は？", "answer": "7/8", "hint": "2倍角の公式"},
{"id": "M2-addition-2-5", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "cosθ=3/4 のとき、cos2θ の値は？", "answer": "1/8", "hint": "2倍角の公式"},
{"id": "M2-addition-2-6", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "sinθ=2/5 のとき、cos2θ の値は？", "answer": "17/25", "hint": "2倍角の公式"},
{"id": "M2-addition-2-7", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 2, "ja": "cosθ=1/5 のとき、cos2θ の値は？", "answer": "-23/25", "hint": "2倍角の公式"},
{"id": "M2-addition-3-1", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 3, "ja": "tanα=2, tanβ=3 のとき、tan(α+β) の値は？", "answer": "-1", "hint": "tan の加法定理"},
{"id": "M2-addition-3-2", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 3, "ja": "tanα=1, tanβ=2 のとき、tan(α+β) の値は？", "answer": "-3", "hint": "tan の加法定理"},
{"id": "M2-addition-3-3", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 3, "ja": "tanα=1/2, tanβ=1/3 のとき、tan(α+β) の値は？", "answer": "1", "hint": "tan の加法定理"},
{"id": "M2-addition-3-4", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 3, "ja": "tanα=3, tanβ=4 のとき、tan(α+β) の値は？", "answer": "-7/11", "hint": "tan の加法定理"},
{"id": "M2-addition-3-5", "unit": "addition", "unitName": "加法定理と2倍角", "lv": 3, "ja": "tanα=2, tanβ=5 のとき、tan(α+β) の値は？", "answer": "-7/9", "hint": "tan の加法定理"},
{"id": "M2-synthesis-1-1", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=3sinθ+4cosθ の最大値は？", "answer": "5", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-2", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=5sinθ+12cosθ の最大値は？", "answer": "13", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-3", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=8sinθ+6cosθ の最大値は？", "answer": "10", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-4", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=sinθ+cosθ の最大値は？", "answer": "√2", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-5", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=sinθ+√3cosθ の最大値は？", "answer": "2", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-6", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=2sinθ+cosθ の最大値は？", "answer": "√5", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-7", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=3sinθ+cosθ の最大値は？", "answer": "√10", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-1-8", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 1, "ja": "y=2sinθ+3cosθ の最大値は？", "answer": "√13", "hint": "三角関数の合成。最大値は √(a²+b²)"},
{"id": "M2-synthesis-2-1", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=2sinθ+1 の最大値は？", "answer": "3", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-2", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=3sinθ−1 の最大値は？", "answer": "2", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-3", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=−2sinθ+5 の最大値は？", "answer": "7", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-4", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=4sinθ−3 の最大値は？", "answer": "1", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-5", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=−5sinθ+2 の最大値は？", "answer": "7", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-6", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=6sinθ+1 の最大値は？", "answer": "7", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-2-7", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 2, "ja": "y=−3sinθ−2 の最大値は？", "answer": "1", "hint": "−1≤sinθ≤1"},
{"id": "M2-synthesis-3-1", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 3, "ja": "y=cos²θ+sinθ+1 の最大値は？", "answer": "9/4", "hint": "cos²θ=1−sin²θ として sinθ の2次関数にする"},
{"id": "M2-synthesis-3-2", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 3, "ja": "y=cos²θ+2sinθ の最大値は？", "answer": "2", "hint": "cos²θ=1−sin²θ として sinθ の2次関数にする"},
{"id": "M2-synthesis-3-3", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 3, "ja": "y=cos²θ+3sinθ+2 の最大値は？", "answer": "5", "hint": "cos²θ=1−sin²θ として sinθ の2次関数にする"},
{"id": "M2-synthesis-3-4", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 3, "ja": "y=cos²θ−sinθ+3 の最大値は？", "answer": "17/4", "hint": "cos²θ=1−sin²θ として sinθ の2次関数にする"},
{"id": "M2-synthesis-3-5", "unit": "synthesis", "unitName": "合成と最大・最小", "lv": 3, "ja": "y=cos²θ+4sinθ−1 の最大値は？", "answer": "3", "hint": "cos²θ=1−sin²θ として sinθ の2次関数にする"}
];
if (typeof module !== "undefined") module.exports = MATH2_CH4_PROBLEMS;

// 数学Ⅱ 第5章 オリジナル練習問題(lv: 1基本 2応用 3発展)
const MATH2_CH5_PROBLEMS = [
{"id": "M2-exponent-1-1", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "2³ × 2⁴ ÷ 2⁵ の値は？", "answer": "4", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-2", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "3⁵ × 3⁻² ÷ 3¹ の値は？", "answer": "9", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-3", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "5⁻¹ × 5⁴ ÷ 5¹ の値は？", "answer": "25", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-4", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "2⁻⁴ × 2⁷ ÷ 2⁶ の値は？", "answer": "1/8", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-5", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "3² × 3³ ÷ 3⁷ の値は？", "answer": "1/9", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-6", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "10⁶ × 10⁻³ ÷ 10² の値は？", "answer": "10", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-7", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "7⁴ × 7⁻² ÷ 7³ の値は？", "answer": "1/7", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-1-8", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 1, "ja": "4⁻³ × 4⁵ ÷ 4⁴ の値は？", "answer": "1/16", "hint": "指数法則：掛け算は足し、割り算は引く"},
{"id": "M2-exponent-2-1", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "8^(2/3) の値は？", "answer": "4", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-2", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "16^(3/4) の値は？", "answer": "8", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-3", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "27^(2/3) の値は？", "answer": "9", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-4", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "32^(3/5) の値は？", "answer": "8", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-5", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "81^(3/4) の値は？", "answer": "27", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-6", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "64^(−2/3) の値は？", "answer": "1/16", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-2-7", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 2, "ja": "125^(−1/3) の値は？", "answer": "1/5", "hint": "底を累乗の形にする"},
{"id": "M2-exponent-3-1", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 3, "ja": "aˣ+a⁻ˣ=3 のとき、a²ˣ+a⁻²ˣ の値は？", "answer": "7", "hint": "両辺を2乗または3乗する"},
{"id": "M2-exponent-3-2", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 3, "ja": "aˣ+a⁻ˣ=4 のとき、a²ˣ+a⁻²ˣ の値は？", "answer": "14", "hint": "両辺を2乗または3乗する"},
{"id": "M2-exponent-3-3", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 3, "ja": "aˣ+a⁻ˣ=3 のとき、a³ˣ+a⁻³ˣ の値は？", "answer": "18", "hint": "両辺を2乗または3乗する"},
{"id": "M2-exponent-3-4", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 3, "ja": "aˣ+a⁻ˣ=4 のとき、a³ˣ+a⁻³ˣ の値は？", "answer": "52", "hint": "両辺を2乗または3乗する"},
{"id": "M2-exponent-3-5", "unit": "exponent", "unitName": "指数の拡張と計算", "lv": 3, "ja": "aˣ+a⁻ˣ=5 のとき、a²ˣ+a⁻²ˣ の値は？", "answer": "23", "hint": "両辺を2乗または3乗する"},
{"id": "M2-expeq-1-1", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 2ˣ=32 の解は？", "answer": "5", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-2", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 3ˣ=81 の解は？", "answer": "4", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-3", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 5ˣ=125 の解は？", "answer": "3", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-4", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 2ˣ=1/8 の解は？", "answer": "-3", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-5", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 9ˣ=27 の解は？", "answer": "3/2", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-6", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 4ˣ=32 の解は？", "answer": "5/2", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-7", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 8ˣ=4 の解は？", "answer": "2/3", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-1-8", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 1, "ja": "方程式 25ˣ=1/5 の解は？", "answer": "-1/2", "hint": "両辺の底をそろえる"},
{"id": "M2-expeq-2-1", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−3·2ˣ+2=0 の2つの解の和は？", "answer": "1", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-2", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−5·2ˣ+4=0 の2つの解の和は？", "answer": "2", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-3", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−6·2ˣ+8=0 の2つの解の和は？", "answer": "3", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-4", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−10·2ˣ+16=0 の2つの解の和は？", "answer": "4", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-5", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−9·2ˣ+8=0 の2つの解の和は？", "answer": "3", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-6", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−12·2ˣ+32=0 の2つの解の和は？", "answer": "5", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-2-7", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 2, "ja": "方程式 4ˣ−18·2ˣ+32=0 の2つの解の和は？", "answer": "5", "hint": "2ˣ=t とおく（t>0）"},
{"id": "M2-expeq-3-1", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 3, "ja": "関数 y=4ˣ−2^(x+1)+3 の最小値は？", "answer": "2", "hint": "2ˣ=t とおき、t の2次関数にする"},
{"id": "M2-expeq-3-2", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 3, "ja": "関数 y=4ˣ−2^(x+2)+7 の最小値は？", "answer": "3", "hint": "2ˣ=t とおき、t の2次関数にする"},
{"id": "M2-expeq-3-3", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 3, "ja": "関数 y=4ˣ−2^(x+3)+20 の最小値は？", "answer": "4", "hint": "2ˣ=t とおき、t の2次関数にする"},
{"id": "M2-expeq-3-4", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 3, "ja": "関数 y=4ˣ−2^(x+4)+70 の最小値は？", "answer": "6", "hint": "2ˣ=t とおき、t の2次関数にする"},
{"id": "M2-expeq-3-5", "unit": "expeq", "unitName": "指数関数と指数方程式", "lv": 3, "ja": "関数 y=4ˣ−2^(x+5)+300 の最小値は？", "answer": "44", "hint": "2ˣ=t とおき、t の2次関数にする"},
{"id": "M2-logcalc-1-1", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₂16 の値は？", "answer": "4", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-2", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₃27 の値は？", "answer": "3", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-3", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₅25 の値は？", "answer": "2", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-4", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₁₀100000 の値は？", "answer": "5", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-5", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₂(1/8) の値は？", "answer": "-3", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-6", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₃(1/9) の値は？", "answer": "-2", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-7", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₇7 の値は？", "answer": "1", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-1-8", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 1, "ja": "log₄64 の値は？", "answer": "3", "hint": "logₐ(aⁿ)=n"},
{"id": "M2-logcalc-2-1", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₆4 + log₆9 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-2", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₁₀4 + log₁₀25 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-3", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₂12 − log₂3 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-4", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₃54 − log₃2 の値は？", "answer": "3", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-5", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₁₅9 + log₁₅25 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-6", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₅50 − log₅2 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-2-7", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 2, "ja": "log₁₂16 + log₁₂9 の値は？", "answer": "2", "hint": "和は積、差は商の対数にまとめる"},
{"id": "M2-logcalc-3-1", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 3, "ja": "log₂3·log₃8 の値は？", "answer": "3", "hint": "底の変換公式"},
{"id": "M2-logcalc-3-2", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 3, "ja": "log₄8 の値は？", "answer": "3/2", "hint": "底の変換公式"},
{"id": "M2-logcalc-3-3", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 3, "ja": "log₉27 の値は？", "answer": "3/2", "hint": "底の変換公式"},
{"id": "M2-logcalc-3-4", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 3, "ja": "log₃5·log₅81 の値は？", "answer": "4", "hint": "底の変換公式"},
{"id": "M2-logcalc-3-5", "unit": "logcalc", "unitName": "対数の計算と性質", "lv": 3, "ja": "log₈4 の値は？", "answer": "2/3", "hint": "底の変換公式"},
{"id": "M2-logeq-1-1", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₂x=5 の解は？", "answer": "32", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-2", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₃x=4 の解は？", "answer": "81", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-3", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₅x=3 の解は？", "answer": "125", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-4", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₁₀x=2 の解は？", "answer": "100", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-5", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₂x=−2 の解は？", "answer": "1/4", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-6", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₄x=3 の解は？", "answer": "64", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-7", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₆x=2 の解は？", "answer": "36", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-1-8", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 1, "ja": "方程式 log₇x=2 の解は？", "answer": "49", "hint": "対数の定義 x=aⁿ"},
{"id": "M2-logeq-2-1", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₂x + log₂(x−2)=3 の解は？", "answer": "4", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-2", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₂x + log₂(x−4)=5 の解は？", "answer": "8", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-3", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₃x + log₃(x−6)=3 の解は？", "answer": "9", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-4", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₆x + log₆(x−5)=2 の解は？", "answer": "9", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-5", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₁₀x + log₁₀(x−3)=1 の解は？", "answer": "5", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-6", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₄x + log₄(x−6)=2 の解は？", "answer": "8", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-2-7", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 2, "ja": "方程式 log₃x + log₃(x−2)=1 の解は？", "answer": "3", "hint": "真数は正という条件を忘れない"},
{"id": "M2-logeq-3-1", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 3, "ja": "0<x<4 のとき、y=log₂x+log₂(4−x) の最大値は？", "answer": "2", "hint": "真数の積の最大値を考える"},
{"id": "M2-logeq-3-2", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 3, "ja": "0<x<8 のとき、y=log₂x+log₂(8−x) の最大値は？", "answer": "4", "hint": "真数の積の最大値を考える"},
{"id": "M2-logeq-3-3", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 3, "ja": "0<x<16 のとき、y=log₂x+log₂(16−x) の最大値は？", "answer": "6", "hint": "真数の積の最大値を考える"},
{"id": "M2-logeq-3-4", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 3, "ja": "0<x<32 のとき、y=log₂x+log₂(32−x) の最大値は？", "answer": "8", "hint": "真数の積の最大値を考える"},
{"id": "M2-logeq-3-5", "unit": "logeq", "unitName": "対数関数と対数方程式", "lv": 3, "ja": "0<x<64 のとき、y=log₂x+log₂(64−x) の最大値は？", "answer": "10", "hint": "真数の積の最大値を考える"},
{"id": "M2-common-1-1", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀4 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "0.6020", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-2", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀5 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "0.6990", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-3", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀6 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "0.7781", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-4", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀8 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "0.9030", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-5", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀9 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "0.9542", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-6", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀12 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "1.0791", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-7", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀18 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "1.2552", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-1-8", "unit": "common", "unitName": "常用対数", "lv": 1, "ja": "log₁₀15 の値は？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "1.1761", "hint": "真数を 2, 3, 10 の積や商で表す"},
{"id": "M2-common-2-1", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "2³⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "10", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-2", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "2⁵⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "16", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-3", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "3²⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "10", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-4", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "3⁴⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "20", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-5", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "6²⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "16", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-6", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "5³⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "21", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-2-7", "unit": "common", "unitName": "常用対数", "lv": 2, "ja": "12²⁰ は何桁の整数？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "22", "hint": "常用対数の整数部分＋1"},
{"id": "M2-common-3-1", "unit": "common", "unitName": "常用対数", "lv": 3, "ja": "(1/2)²⁰ を小数で表すと、初めて0でない数字が現れるのは小数第何位？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "7", "hint": "常用対数をとって範囲を調べる"},
{"id": "M2-common-3-2", "unit": "common", "unitName": "常用対数", "lv": 3, "ja": "(1/2)⁴⁰ を小数で表すと、初めて0でない数字が現れるのは小数第何位？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "13", "hint": "常用対数をとって範囲を調べる"},
{"id": "M2-common-3-3", "unit": "common", "unitName": "常用対数", "lv": 3, "ja": "(1/3)²⁰ を小数で表すと、初めて0でない数字が現れるのは小数第何位？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "10", "hint": "常用対数をとって範囲を調べる"},
{"id": "M2-common-3-4", "unit": "common", "unitName": "常用対数", "lv": 3, "ja": "(1/3)³⁰ を小数で表すと、初めて0でない数字が現れるのは小数第何位？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "15", "hint": "常用対数をとって範囲を調べる"},
{"id": "M2-common-3-5", "unit": "common", "unitName": "常用対数", "lv": 3, "ja": "(1/6)²⁰ を小数で表すと、初めて0でない数字が現れるのは小数第何位？（log₁₀2=0.3010、log₁₀3=0.4771 とする）", "answer": "16", "hint": "常用対数をとって範囲を調べる"}
];
if (typeof module !== "undefined") module.exports = MATH2_CH5_PROBLEMS;

// 数学Ⅱ 第6章 オリジナル練習問題(lv: 1基本 2応用 3発展)
const MATH2_CH6_PROBLEMS = [
{"id": "M2-derivative-1-1", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=x²−4x+2 のとき、f′(−1) は？", "answer": "-6", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-2", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=2x²−3x+3 のとき、f′(3) は？", "answer": "9", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-3", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=3x²−2x+4 のとき、f′(1) は？", "answer": "4", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-4", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=x²−x+5 のとき、f′(2) は？", "answer": "3", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-5", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=2x²+5x+6 のとき、f′(−1) は？", "answer": "1", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-6", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=3x²+x+7 のとき、f′(3) は？", "answer": "19", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-7", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=x²+2x+8 のとき、f′(1) は？", "answer": "4", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-1-8", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 1, "ja": "f(x)=2x²+3x+9 のとき、f′(2) は？", "answer": "11", "hint": "(xⁿ)′ = n·xⁿ⁻¹"},
{"id": "M2-derivative-2-1", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=x³−3x²+4x のとき、f′(1) は？", "answer": "1", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-2", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=2x³−2x²+3x+1 のとき、f′(−1) は？", "answer": "13", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-3", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=x³−x²+2x+2 のとき、f′(2) は？", "answer": "10", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-4", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=2x³+x+3 のとき、f′(−2) は？", "answer": "25", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-5", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=x³+x²+4 のとき、f′(3) は？", "answer": "33", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-6", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=2x³+2x²−x+5 のとき、f′(−3) は？", "answer": "41", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-2-7", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 2, "ja": "f(x)=x³+3x²−2x+6 のとき、f′(1) は？", "answer": "7", "hint": "各項を微分してから代入する"},
{"id": "M2-derivative-3-1", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 3, "ja": "f(x)=x²+ax+b が f′(1)=4, f(2)=11 を満たすとき、b は？", "answer": "3", "hint": "f′(x)=2x+a から先に a を求める"},
{"id": "M2-derivative-3-2", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 3, "ja": "f(x)=x²+ax+b が f′(3)=2, f(1)=−2 を満たすとき、b は？", "answer": "1", "hint": "f′(x)=2x+a から先に a を求める"},
{"id": "M2-derivative-3-3", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 3, "ja": "f(x)=x²+ax+b が f′(2)=5, f(3)=7 を満たすとき、b は？", "answer": "-5", "hint": "f′(x)=2x+a から先に a を求める"},
{"id": "M2-derivative-3-4", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 3, "ja": "f(x)=x²+ax+b が f′(−1)=−4, f(4)=15 を満たすとき、b は？", "answer": "7", "hint": "f′(x)=2x+a から先に a を求める"},
{"id": "M2-derivative-3-5", "unit": "derivative", "unitName": "微分係数と導関数", "lv": 3, "ja": "f(x)=x²+ax+b が f′(1)=7, f(−2)=−9 を満たすとき、b は？", "answer": "-3", "hint": "f′(x)=2x+a から先に a を求める"},
{"id": "M2-tangentline-1-1", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=x² 上の x=1 の点における接線の傾きは？", "answer": "2", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-2", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=2x² 上の x=2 の点における接線の傾きは？", "answer": "8", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-3", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=3x² 上の x=−1 の点における接線の傾きは？", "answer": "-6", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-4", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=x² 上の x=3 の点における接線の傾きは？", "answer": "6", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-5", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=2x² 上の x=−2 の点における接線の傾きは？", "answer": "-8", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-6", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=3x² 上の x=4 の点における接線の傾きは？", "answer": "24", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-7", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=x² 上の x=−3 の点における接線の傾きは？", "answer": "-6", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-1-8", "unit": "tangentline", "unitName": "接線の方程式", "lv": 1, "ja": "曲線 y=2x² 上の x=5 の点における接線の傾きは？", "answer": "20", "hint": "接線の傾き = f′(a)"},
{"id": "M2-tangentline-2-1", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³−3x 上の x=1 の点における接線の y 切片は？", "answer": "-2", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-2", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³−2x 上の x=2 の点における接線の y 切片は？", "answer": "-16", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-3", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³−x 上の x=−1 の点における接線の y 切片は？", "answer": "2", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-4", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³+4x 上の x=−2 の点における接線の y 切片は？", "answer": "16", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-5", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³+x 上の x=3 の点における接線の y 切片は？", "answer": "-54", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-6", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³+2x 上の x=1 の点における接線の y 切片は？", "answer": "-2", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-2-7", "unit": "tangentline", "unitName": "接線の方程式", "lv": 2, "ja": "曲線 y=x³+3x 上の x=−3 の点における接線の y 切片は？", "answer": "54", "hint": "y−f(a)=f′(a)(x−a)"},
{"id": "M2-tangentline-3-1", "unit": "tangentline", "unitName": "接線の方程式", "lv": 3, "ja": "点 (1, −3) から曲線 y=x² に引いた2本の接線の傾きの和は？", "answer": "4", "hint": "接点の x 座標を t とおき、t の2次方程式を作る"},
{"id": "M2-tangentline-3-2", "unit": "tangentline", "unitName": "接線の方程式", "lv": 3, "ja": "点 (2, 3) から曲線 y=x² に引いた2本の接線の傾きの積は？", "answer": "12", "hint": "接点の x 座標を t とおき、t の2次方程式を作る"},
{"id": "M2-tangentline-3-3", "unit": "tangentline", "unitName": "接線の方程式", "lv": 3, "ja": "点 (3, 5) から曲線 y=x² に引いた2本の接線の傾きの和は？", "answer": "12", "hint": "接点の x 座標を t とおき、t の2次方程式を作る"},
{"id": "M2-tangentline-3-4", "unit": "tangentline", "unitName": "接線の方程式", "lv": 3, "ja": "点 (−1, −8) から曲線 y=x² に引いた2本の接線の傾きの積は？", "answer": "-32", "hint": "接点の x 座標を t とおき、t の2次方程式を作る"},
{"id": "M2-tangentline-3-5", "unit": "tangentline", "unitName": "接線の方程式", "lv": 3, "ja": "点 (4, 7) から曲線 y=x² に引いた2本の接線の傾きの和は？", "answer": "16", "hint": "接点の x 座標を t とおき、t の2次方程式を作る"},
{"id": "M2-extremum-1-1", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−3x の極大値は？", "answer": "2", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-2", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−12x の極大値は？", "answer": "16", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-3", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−27x の極大値は？", "answer": "54", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-4", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−48x の極大値は？", "answer": "128", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-5", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−75x の極大値は？", "answer": "250", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-6", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−108x の極大値は？", "answer": "432", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-7", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−147x の極大値は？", "answer": "686", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-1-8", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 1, "ja": "関数 y=x³−192x の極大値は？", "answer": "1024", "hint": "y′=0 となる x を求めて増減表を書く"},
{"id": "M2-extremum-2-1", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−3x²+1 の極小値は？", "answer": "-3", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-2", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−6x²+9x+2 の極小値は？", "answer": "2", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-3", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−3x+5 の極小値は？", "answer": "3", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-4", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−6x²+3 の極小値は？", "answer": "-29", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-5", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−12x−1 の極小値は？", "answer": "-17", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-6", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³−9x²+15x+4 の極小値は？", "answer": "-21", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-2-7", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 2, "ja": "関数 y=x³+3x²−9x+6 の極小値は？", "answer": "1", "hint": "導関数を因数分解する"},
{"id": "M2-extremum-3-1", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 3, "ja": "0≤x≤3 における関数 y=x³−3x+2 の最大値は？", "answer": "20", "hint": "極値と区間の両端の値を比べる"},
{"id": "M2-extremum-3-2", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 3, "ja": "0≤x≤3 における関数 y=x³−12x+5 の最大値は？", "answer": "5", "hint": "極値と区間の両端の値を比べる"},
{"id": "M2-extremum-3-3", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 3, "ja": "0≤x≤2 における関数 y=x³−3x−1 の最大値は？", "answer": "1", "hint": "極値と区間の両端の値を比べる"},
{"id": "M2-extremum-3-4", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 3, "ja": "0≤x≤5 における関数 y=x³−12x の最大値は？", "answer": "65", "hint": "極値と区間の両端の値を比べる"},
{"id": "M2-extremum-3-5", "unit": "extremum", "unitName": "増減・極値と最大・最小", "lv": 3, "ja": "0≤x≤4 における関数 y=x³−27x+1 の最大値は？", "answer": "1", "hint": "極値と区間の両端の値を比べる"},
{"id": "M2-integral-1-1", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²−6x, f(0)=1 を満たす f(x) について、f(1) は？", "answer": "-1", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-2", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²−4x, f(0)=2 を満たす f(x) について、f(2) は？", "answer": "2", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-3", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²−2x, f(0)=3 を満たす f(x) について、f(3) は？", "answer": "21", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-4", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²+8x, f(0)=4 を満たす f(x) について、f(−1) は？", "answer": "7", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-5", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²+2x, f(0)=5 を満たす f(x) について、f(2) は？", "answer": "17", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-6", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²+4x, f(0)=6 を満たす f(x) について、f(−2) は？", "answer": "6", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-7", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²+6x, f(0)=7 を満たす f(x) について、f(3) は？", "answer": "61", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-1-8", "unit": "integral", "unitName": "不定積分と定積分", "lv": 1, "ja": "f′(x)=3x²+8x, f(0)=8 を満たす f(x) について、f(1) は？", "answer": "13", "hint": "積分してから積分定数を決める"},
{"id": "M2-integral-2-1", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−1→1] (3x²+2x+3) dx の値は？", "answer": "8", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-2", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−2→2] (3x²−x+1) dx の値は？", "answer": "20", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-3", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−3→3] (3x²+4x−2) dx の値は？", "answer": "42", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-4", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−1→1] (3x²+5x−4) dx の値は？", "answer": "-6", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-5", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−2→2] (3x²+3x+5) dx の値は？", "answer": "36", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-6", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−3→3] (3x²−2x+1) dx の値は？", "answer": "60", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-2-7", "unit": "integral", "unitName": "不定積分と定積分", "lv": 2, "ja": "定積分 ∫[−4→4] (3x²+x−3) dx の値は？", "answer": "104", "hint": "奇関数の部分は 0 になる"},
{"id": "M2-integral-3-1", "unit": "integral", "unitName": "不定積分と定積分", "lv": 3, "ja": "f(x)=2x+∫[0→2] f(t) dt を満たすとき、f(0) は？", "answer": "-4", "hint": "定積分は定数なので k とおく"},
{"id": "M2-integral-3-2", "unit": "integral", "unitName": "不定積分と定積分", "lv": 3, "ja": "f(x)=2x+∫[0→3] f(t) dt を満たすとき、f(0) は？", "answer": "-9/2", "hint": "定積分は定数なので k とおく"},
{"id": "M2-integral-3-3", "unit": "integral", "unitName": "不定積分と定積分", "lv": 3, "ja": "f(x)=2x+∫[0→4] f(t) dt を満たすとき、f(0) は？", "answer": "-16/3", "hint": "定積分は定数なので k とおく"},
{"id": "M2-integral-3-4", "unit": "integral", "unitName": "不定積分と定積分", "lv": 3, "ja": "f(x)=2x+∫[0→5] f(t) dt を満たすとき、f(0) は？", "answer": "-25/4", "hint": "定積分は定数なので k とおく"},
{"id": "M2-integral-3-5", "unit": "integral", "unitName": "不定積分と定積分", "lv": 3, "ja": "f(x)=2x+∫[0→6] f(t) dt を満たすとき、f(0) は？", "answer": "-36/5", "hint": "定積分は定数なので k とおく"},
{"id": "M2-area-1-1", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+1 と x 軸、直線 x=0, x=1 で囲まれた部分の面積は？", "answer": "2", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-2", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+1 と x 軸、直線 x=0, x=2 で囲まれた部分の面積は？", "answer": "10", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-3", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+2 と x 軸、直線 x=1, x=2 で囲まれた部分の面積は？", "answer": "9", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-4", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+1 と x 軸、直線 x=−1, x=1 で囲まれた部分の面積は？", "answer": "4", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-5", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+1 と x 軸、直線 x=1, x=3 で囲まれた部分の面積は？", "answer": "28", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-6", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+3 と x 軸、直線 x=−2, x=1 で囲まれた部分の面積は？", "answer": "18", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-7", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+2 と x 軸、直線 x=0, x=3 で囲まれた部分の面積は？", "answer": "33", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-1-8", "unit": "area", "unitName": "面積", "lv": 1, "ja": "曲線 y=3x²+4 と x 軸、直線 x=−1, x=2 で囲まれた部分の面積は？", "answer": "21", "hint": "グラフが x 軸より上なら、そのまま積分する"},
{"id": "M2-area-2-1", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−x と x 軸で囲まれた部分の面積は？", "answer": "1/6", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-2", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−4x+3 と x 軸で囲まれた部分の面積は？", "answer": "4/3", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-3", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−x−2 と x 軸で囲まれた部分の面積は？", "answer": "9/2", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-4", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−4 と x 軸で囲まれた部分の面積は？", "answer": "32/3", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-5", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−6x と x 軸で囲まれた部分の面積は？", "answer": "36", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-6", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−7x+6 と x 軸で囲まれた部分の面積は？", "answer": "125/6", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-2-7", "unit": "area", "unitName": "面積", "lv": 2, "ja": "放物線 y=x²−x−12 と x 軸で囲まれた部分の面積は？", "answer": "343/6", "hint": "∫(x−α)(x−β)dx = −(β−α)³/6"},
{"id": "M2-area-3-1", "unit": "area", "unitName": "面積", "lv": 3, "ja": "放物線 y=x² と直線 y=x+2 で囲まれた部分の面積は？", "answer": "9/2", "hint": "交点の x 座標を求め、(上)−(下) を積分する"},
{"id": "M2-area-3-2", "unit": "area", "unitName": "面積", "lv": 3, "ja": "放物線 y=2x² と直線 y=6x で囲まれた部分の面積は？", "answer": "9", "hint": "交点の x 座標を求め、(上)−(下) を積分する"},
{"id": "M2-area-3-3", "unit": "area", "unitName": "面積", "lv": 3, "ja": "放物線 y=x² と直線 y=x+6 で囲まれた部分の面積は？", "answer": "125/6", "hint": "交点の x 座標を求め、(上)−(下) を積分する"},
{"id": "M2-area-3-4", "unit": "area", "unitName": "面積", "lv": 3, "ja": "放物線 y=3x² と直線 y=12x−9 で囲まれた部分の面積は？", "answer": "4", "hint": "交点の x 座標を求め、(上)−(下) を積分する"},
{"id": "M2-area-3-5", "unit": "area", "unitName": "面積", "lv": 3, "ja": "放物線 y=2x² と直線 y=4x+6 で囲まれた部分の面積は？", "answer": "64/3", "hint": "交点の x 座標を求め、(上)−(下) を積分する"}
];
if (typeof module !== "undefined") module.exports = MATH2_CH6_PROBLEMS;
