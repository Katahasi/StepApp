// 数学I 単元別ドリル(5単元×20問・3レベル・忘却曲線)。index.html で app.js のすぐあとに読み込みます。
const DRILL_ID = "math1-drill";
const DRILL_LEVELS = ["基本", "応用", "発展"];
const DRILL_WINDOW = 5; // 直近5問で判定: 4問以上できたら上へ、3問以上できなければ下へ

(function () {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const either = (n, a, b) => Math.floor(n / a) + Math.floor(n / b) - Math.floor(n / (a * b / gcd(a, b)));
  const q = (ja, answer, explain, hint) => ({ type: "math", ja, answer: String(answer), explain, hint });
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  const triples = [[5, 8, 7], [8, 15, 13], [7, 15, 13], [3, 8, 7], [16, 21, 19], [5, 21, 19], [24, 35, 31]];

  // 単元ごとに [基本, 応用, 発展] の [数値の一覧, 問題の作り方]
  const units = [
    ["数と式", [
      [[[2, 3], [4, 5], [1, 7], [6, -2], [-3, -4], [8, -5], [9, 2]], ([a, b]) =>
        q(`(x + (${a}))(x + (${b})) を展開したときの x の係数を求めよ。`, a + b, `x の係数は (${a}) + (${b}) = ${a + b}。`, "2つの定数の和です。")],
      [[[3, 2], [5, 2], [5, 3], [7, 2], [7, 5], [6, 5], [11, 3]], ([p, r]) =>
        q(`x = √${p} + √${r}，y = √${p} − √${r} のとき x² + y² を求めよ。`, 2 * (p + r), `x + y = 2√${p}，xy = ${p - r}。(x+y)² − 2xy = ${2 * (p + r)}。`, "x + y と xy を使います。")],
      [[3, 4, 5, 6, 7, 8], (k) =>
        q(`x + 1/x = ${k} のとき x³ + 1/x³ を求めよ。`, k ** 3 - 3 * k, `${k}³ − 3×${k} = ${k ** 3 - 3 * k}。`, "(x + 1/x)³ を展開します。")]
    ]],
    ["集合と命題", [
      [[[50, 3], [80, 6], [100, 7], [90, 4], [120, 9], [200, 11], [150, 8]], ([n, a]) =>
        q(`1 から ${n} までの整数のうち，${a} の倍数は何個か。`, Math.floor(n / a), `${n} ÷ ${a} の商は ${Math.floor(n / a)}。`, "割り算の商を考えます。")],
      [[[60, 4, 6], [100, 3, 5], [100, 4, 5], [120, 6, 8], [150, 6, 9], [200, 5, 7], [90, 2, 3]], ([n, a, b]) =>
        q(`1 から ${n} までの整数のうち，${a} または ${b} の倍数は何個か。`, either(n, a, b), `それぞれの個数の和から公倍数の個数を引くと ${either(n, a, b)}。`, "重複を引きます。")],
      [[[100, 2, 3], [100, 3, 7], [120, 4, 6], [200, 5, 8], [150, 3, 4], [300, 6, 10]], ([n, a, b]) =>
        q(`1 から ${n} までの整数のうち，${a} でも ${b} でも割り切れないものは何個か。`, n - either(n, a, b), `${n} − ${either(n, a, b)} = ${n - either(n, a, b)}。`, "全体から「または」の個数を引きます。")]
    ]],
    ["2次関数", [
      [[[1, 4], [2, 1], [3, 5], [4, 10], [-2, 3], [-3, 2], [5, 7]], ([p, c]) =>
        q(`y = x² − (${2 * p})x + (${c}) の最小値を求めよ。`, c - p * p, `平方完成すると y = (x − (${p}))² + (${c - p * p})。`, "平方完成します。")],
      [[[1, 2, 3], [2, 1, 3], [4, 0, 3], [5, 2, 3], [-1, 4, 2], [3, -1, 5], [6, 1, 4]], ([p, c, h]) => {
        const x = Math.min(Math.max(p, 0), h), v = -x * x + 2 * p * x + c;
        return q(`y = −x² + (${2 * p})x + (${c}) (0 ≦ x ≦ ${h}) の最大値を求めよ。`, v, `軸は x = ${p}。x = ${x} で最大値 ${v}。`, "軸が定義域に入るか確認します。");
      }],
      [[[13, 4], [20, 4], [10, 1], [30, 5], [7, -2], [40, 4]], ([b, m]) =>
        q(`y = x² − 2ax + ${b} の最小値が ${m} となる正の定数 a を求めよ。`, Math.sqrt(b - m), `最小値は ${b} − a² = ${m}。a = ${Math.sqrt(b - m)}。`, "最小値を a で表します。")]
    ]],
    ["図形と計量", [
      [[[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]], ([a, b, c]) =>
        q(`直角三角形の3辺が ${a}, ${b}, ${c} のとき，長さ ${a} の辺の向かいの角 θ の sinθ を求めよ。`, `${a}/${c}`, `対辺 ÷ 斜辺 = ${a}/${c}。`, "対辺 ÷ 斜辺")],
      [[[4, 6, 30], [8, 5, 150], [10, 6, 30], [12, 7, 150], [8, 9, 30], [6, 14, 150], [16, 5, 30]], ([b, c, A]) =>
        q(`AB = ${b}，AC = ${c}，∠A = ${A}° の △ABC の面積を求めよ。`, b * c / 4, `(1/2)×${b}×${c}×sin${A}° = ${b * c / 4}。`, "S = (1/2)bc sinA")],
      [triples.slice(0, 6), ([b, c, a]) =>
        q(`AB = ${b}，AC = ${c}，∠A = 60° の △ABC の外接円の半径を求めよ。`, `${a}/√3`, `余弦定理で BC = ${a}。正弦定理で R = BC ÷ (2sin60°) = ${a}/√3。`, "まず余弦定理で BC を求めます。")]
    ]],
    ["データの分析", [
      [[[2, 4, 6, 8, 10], [3, 5, 7, 9, 11], [1, 2, 6, 7, 9], [10, 20, 30, 40, 50], [4, 4, 5, 8, 9], [12, 15, 11, 14, 13], [6, 0, 9, 3, 7]], (d) =>
        q(`データ ${d.join(", ")} の平均値を求めよ。`, sum(d) / d.length, `合計 ${sum(d)} ÷ ${d.length}。`, "合計 ÷ 個数")],
      [[[2, 4, 6, 8, 10], [1, 3, 5, 7, 9], [3, 6, 9, 12, 15], [4, 5, 6, 7, 8], [5, 5, 5, 10, 10], [1, 1, 4, 7, 7], [10, 14, 18, 22, 26]], (d) => {
        const mean = sum(d) / 5, v = sum(d.map((x) => (x - mean) ** 2)) / 5;
        return q(`データ ${d.join(", ")} の分散を求めよ。`, v, `平均は ${mean}。偏差の2乗の平均は ${v}。`, "偏差の2乗の平均");
      }],
      [[[4, 2, 3], [5, 3, -1], [2, 5, 4], [9, 2, 7], [3, -2, 1], [6, 4, -5]], ([v, a, b]) =>
        q(`x の分散が ${v} のとき，y = (${a})x + (${b}) の分散を求めよ。`, a * a * v, `分散は a² 倍: ${a * a} × ${v} = ${a * a * v}。`, "定数を足しても分散は変わりません。")]
    ]]
  ];

  WORKBOOKS[DRILL_ID] = {
    title: "数学I 単元別ドリル",
    answerMode: "physics",
    sections: units.map(([title, levels], u) => ({
      id: "d" + (u + 1),
      title,
      problems: levels.flatMap(([list, make], l) => list.map((v, i) =>
        Object.assign({ id: `D${u + 1}-${l + 1}-${i + 1}`, label: DRILL_LEVELS[l] }, make(v))))
    }))
  };
})();

// ---------- 記録と出題(保存先はユーザーのワークブック記録) ----------
function drillState(rec) {
  if (!rec.drill) rec.drill = { units: ["d1"], count: 10, stage: {}, history: {}, srs: {}, plan: null };
  return rec.drill;
}

function drillRecord(rec, pid, ok, today) {
  const s = drillState(rec);
  const first = !(s.srs[pid] && s.srs[pid].last === today); // 同じ日の解き直しは昇降に数えない
  s.srs[pid] = scheduleResult(s.srs[pid], ok, today, false).record;
  const [u, level] = pid.slice(1).split("-").map(Number);
  const unit = "d" + u;
  const stage = s.stage[unit] || 1;
  if (!first || level !== stage) return;
  const h = (s.history[unit] || []).concat(ok).slice(-DRILL_WINDOW);
  const good = h.filter(Boolean).length;
  let next = stage;
  if (good >= 4) next = Math.min(3, stage + 1);
  else if (h.length - good >= 3) next = Math.max(1, stage - 1);
  s.stage[unit] = next;
  s.history[unit] = next === stage && good < 4 ? h : [];
}

// 今日の分: 復習(全単元・期日が古い順)→ 選んだ単元の新しい問題(今のレベル優先)
function drillQueue(rec, today) {
  const s = drillState(rec);
  if (s.plan && s.plan.date === today) {
    return s.plan.queue.filter((pid) => !(s.srs[pid] && s.srs[pid].last === today));
  }
  const done = Object.values(s.srs).filter((r) => r.last === today).length;
  const room = Math.max(0, s.count - done);
  const due = Object.keys(s.srs)
    .filter((pid) => s.srs[pid].due <= today && s.srs[pid].last !== today)
    .sort((a, b) => s.srs[a].due.localeCompare(s.srs[b].due));
  const lists = s.units.map((unit) => {
    const stage = s.stage[unit] || 1;
    const order = [1, 2, 3].sort((a, b) =>
      (a > stage) - (b > stage) || Math.abs(a - stage) - Math.abs(b - stage));
    const section = WORKBOOKS[DRILL_ID].sections.find((x) => x.id === unit);
    return order.flatMap((l) => section.problems.map((p) => p.id)
      .filter((id) => id.split("-")[1] === String(l) && !s.srs[id]));
  });
  const fresh = [];
  for (let i = 0; i < 20; i++) lists.forEach((list) => { if (list[i]) fresh.push(list[i]); });
  const queue = due.concat(fresh).slice(0, room);
  s.plan = { date: today, queue };
  return queue;
}

// ---------- 画面 ----------
(function () {
  const menu = learningMenus["数学Ⅰ"] ||
    (learningMenus["数学Ⅰ"] = [{ title: "教科書・プリント", sub: "Textbook & Prints", icon: "📚", children: [] }]);
  menu[0].children.push({ title: "単元別ドリル", sub: "基本・応用・発展", icon: "🎯", workbook: DRILL_ID });

  const make = (tag, parent, props) => {
    const el = Object.assign(document.createElement(tag), props || {});
    parent.appendChild(el);
    return el;
  };
  const panel = document.createElement("div");
  panel.className = "panel";
  panel.hidden = true;
  const screen = document.getElementById("workbook-screen");
  if (screen.insertBefore) screen.insertBefore(panel, workbookSummary);
  else screen.appendChild(panel);

  make("h3", panel, { textContent: "🎯 今日のドリル" });
  const rows = WORKBOOKS[DRILL_ID].sections.map((section) => {
    const row = make("p", panel);
    const check = make("input", row, { type: "checkbox", id: "drill-use-" + section.id });
    make("span", row, { textContent: " " + section.title + "　" });
    const select = make("select", row, { id: "drill-stage-" + section.id });
    DRILL_LEVELS.forEach((name, i) => make("option", select, { value: String(i + 1), textContent: name }));
    return { id: section.id, check, select };
  });
  make("span", panel, { textContent: "1日の問題数 " });
  const count = make("input", panel, { type: "number", id: "drill-count", min: "1", max: "50", className: "text-input" });
  const note = make("p", panel, { id: "drill-note", className: "note" });
  const start = make("button", panel, { id: "drill-start", className: "primary-button", textContent: "今日の分を始める" });

  const find = (pid) => WORKBOOKS[DRILL_ID].sections.flatMap(sectionProblems).find((p) => p.pid === pid);

  function refresh() {
    const rec = getWorkbookRecord(DRILL_ID);
    const s = drillState(rec);
    rows.forEach((r) => {
      r.check.checked = s.units.includes(r.id);
      r.select.value = String(s.stage[r.id] || 1);
    });
    count.value = String(s.count);
    const left = drillQueue(rec, todayString()).length;
    note.textContent = "今日の残り: " + left + " 問";
    start.disabled = left === 0;
    saveUserData();
  }

  function changed() {
    const s = drillState(getWorkbookRecord(DRILL_ID));
    s.units = rows.filter((r) => r.check.checked).map((r) => r.id);
    rows.forEach((r) => {
      const stage = Number(r.select.value) || 1;
      if (stage !== (s.stage[r.id] || 1)) s.history[r.id] = [];
      s.stage[r.id] = stage;
    });
    s.count = Math.max(1, Math.min(50, Math.floor(Number(count.value)) || 10));
    s.plan = null;
    refresh();
  }
  rows.forEach((r) => { r.check.addEventListener("change", changed); r.select.addEventListener("change", changed); });
  count.addEventListener("change", changed);
  start.addEventListener("click", () => {
    const queue = drillQueue(getWorkbookRecord(DRILL_ID), todayString());
    if (queue.length) beginPhysics(queue.map(find), "今日のドリル", "section", 0);
  });

  const baseRender = renderWorkbook;
  renderWorkbook = function () {
    baseRender();
    panel.hidden = activeWorkbookId !== DRILL_ID;
    if (!panel.hidden) refresh();
  };

  const baseFinish = finishPhysics;
  finishPhysics = function (gaveUp, selfChecked) {
    if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
    const pid = physicsQuiz.problems[physicsQuiz.index].pid;
    baseFinish(gaveUp, selfChecked);
    if (activeWorkbookId !== DRILL_ID) return;
    const rec = getWorkbookRecord(DRILL_ID);
    drillRecord(rec, pid, rec.items[pid].firstTry, todayString());
    saveUserData();
    physicsFeedbackWeak.textContent += "　次の復習日: " + rec.drill.srs[pid].due;
  };
})();
