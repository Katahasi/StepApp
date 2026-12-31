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
