// 数学B オリジナル練習問題(3TRIALの単元をもとに作成)+ レベル調整 + 忘却曲線
// index.html で app.js のあと(admin.js の前)に読み込みます。
// 問題IDは学習記録のキーです。数値の並びを途中で入れ替えないでください。
const DRILL_ID = "math-drill";
const DRILL_LEVELS = ["基本", "応用", "発展"];
const DRILL_SIZES = [5, 10, 15, 20];

// 直近5回のうち4回正解で次のレベル、3回不正解で前のレベル
function drillNextState(state, success) {
  const s = state || { lv: 0, hist: [] };
  const hist = s.hist.concat(success ? 1 : 0).slice(-5);
  const ok = hist.filter((x) => x).length;
  if (ok >= 4 && s.lv < 2) return { lv: s.lv + 1, hist: [] };
  if (hist.length - ok >= 3 && s.lv > 0) return { lv: s.lv - 1, hist: [] };
  return { lv: s.lv, hist };
}

(function () {
  const sg = (n) => (n < 0 ? "−" + -n : String(n));
  const par = (n) => (n < 0 ? "(" + sg(n) + ")" : String(n));
  const T = {
    an: ([a, d, n]) => [`初項 ${sg(a)}、公差 ${sg(d)} の等差数列の第${n}項は？`, a + (n - 1) * d, "aₙ = a+(n−1)d", `${sg(a)}+${n - 1}×${par(d)}`],
    two: ([p, x, q, y, r]) => { const d = (y - x) / (q - p); return [`等差数列で第${p}項が ${sg(x)}、第${q}項が ${sg(y)}。第${r}項は？`, x + (r - p) * d, "まず公差を求めます。", `公差 (${sg(y)}−${par(x)})÷${q - p} = ${sg(d)}`]; },
    neg: ([a, d]) => [`初項 ${a}、公差 ${sg(d)} の等差数列で、初めて負になるのは第何項？`, Math.floor(a / -d) + 2, "aₙ < 0 を解きます。", `${a}+(n−1)×(${sg(d)}) < 0 を満たす最小の自然数 n`],
    sn: ([a, d, n]) => [`初項 ${sg(a)}、公差 ${sg(d)} の等差数列の、初項から第${n}項までの和は？`, n * (2 * a + (n - 1) * d) / 2, "Sₙ = n{2a+(n−1)d}/2", `${n}×{2×${par(a)}+${n - 1}×${par(d)}}÷2`],
    sl: ([a, l, n]) => [`初項 ${sg(a)}、末項 ${sg(l)}、項数 ${n} の等差数列の和は？`, n * (a + l) / 2, "Sₙ = n(a+l)/2", `${n}×(${sg(a)}+${par(l)})÷2`],
    max: ([a, d]) => { const k = Math.ceil(a / -d); return [`初項 ${a}、公差 ${sg(d)} の等差数列の和 Sₙ の最大値は？`, k * (2 * a + (k - 1) * d) / 2, "正の項だけを足すと最大です。", `第${k}項まで足します。`]; },
    gn: ([a, r, n]) => [`初項 ${sg(a)}、公比 ${sg(r)} の等比数列の第${n}項は？`, a * r ** (n - 1), "aₙ = a·rⁿ⁻¹", `${sg(a)}×${par(r)} の ${n - 1} 乗`],
    gs: ([a, r, n]) => [`初項 ${sg(a)}、公比 ${sg(r)} の等比数列の、初項から第${n}項までの和は？`, a * (r ** n - 1) / (r - 1), "Sₙ = a(rⁿ−1)/(r−1)", `a=${sg(a)}, r=${sg(r)}, n=${n}`],
    g25: ([a, r]) => [`公比が実数の等比数列で、第2項が ${sg(a * r)}、第5項が ${sg(a * r ** 4)}。第7項は？`, a * r ** 6, "第5項 ÷ 第2項 = r³", `r=${sg(r)}, 初項 ${sg(a)}`]
  };
  // 単元ごとに [基本8問, 応用7問, 発展5問]
  const units = [
    ["tosa", "等差数列", [
      ["an", [[3,2,10],[13,-3,10],[5,4,8],[-7,5,12],[21,-7,6],[1,6,15],[100,-6,7],[-2,-3,9]]],
      ["two", [[3,44,8,29,20],[15,22,45,112,30],[10,25,35,75,57],[2,7,6,23,11],[4,-1,9,14,25],[5,30,12,2,8],[7,10,17,-30,3]]],
      ["neg", [[50,-3],[100,-7],[44,-6],[80,-9],[123,-4]]]]],
    ["wa", "等差数列の和", [
      ["sn", [[1,2,10],[3,4,12],[20,-3,8],[-5,2,15],[2,5,20],[10,-2,11],[7,3,16],[-1,-4,9]]],
      ["sl", [[1,100,100],[5,95,10],[-10,30,21],[2,59,20],[50,-6,15],[3,39,13],[-8,-44,10]]],
      ["max", [[50,-3],[40,-7],[29,-4],[60,-8],[33,-5]]]]],
    ["tohi", "等比数列", [
      ["gn", [[2,3,5],[5,2,7],[1,-2,8],[3,-3,4],[64,0.5,5],[7,2,6],[3,-2,6],[-1,5,4]]],
      ["gs", [[1,2,8],[2,3,5],[3,-2,6],[5,2,6],[1,-3,5],[4,3,4],[64,0.5,6]]],
      ["g25", [[3,2],[2,-3],[5,2],[1,3],[4,-2]]]]]
  ];
  WORKBOOKS[DRILL_ID] = {
    title: "数学B 練習ドリル",
    answerMode: "physics",
    sections: units.map(([uid, title, levels]) => ({
      id: uid,
      title,
      problems: levels.flatMap(([kind, list], lv) => list.map((args, i) => {
        const [ja, value, hint, explain] = T[kind](args);
        return { id: `${uid}-${lv}-${i + 1}`, type: "math", unitId: uid, lv, kind, args,
          label: `${title}・${DRILL_LEVELS[lv]}`, ja, answer: String(value), hint,
          explain: `${explain}。答え ${sg(value)}` };
      }))
    }))
  };
})();

// 今日の出題: 復習日が来た問題 → 各単元の今のレベルの新しい問題(単元を交互に)
function drillPlan(data, sections, today) {
  const on = sections.filter((s) => !data.off[s.id]);
  const due = on.flatMap((s) => s.problems)
    .filter((p) => data.srs[p.id] && data.srs[p.id].due <= today)
    .sort((a, b) => data.srs[b.id].weak - data.srs[a.id].weak || data.srs[a.id].due.localeCompare(data.srs[b.id].due));
  const ids = due.slice(0, data.n).map((p) => p.id);
  const fresh = on.map((s) => {
    const lv = (data.units[s.id] || { lv: 0 }).lv;
    return s.problems.filter((p) => p.lv === lv && !data.srs[p.id]);
  });
  for (let i = 0; ids.length < data.n && fresh.some((f) => i < f.length); i++) {
    fresh.forEach((f) => { if (f[i] && ids.length < data.n) ids.push(f[i].id); });
  }
  return ids;
}

function drillData() {
  const rec = getWorkbookRecord(DRILL_ID);
  if (!rec.drill) rec.drill = { n: 10, off: {}, units: {}, srs: {}, plan: null };
  return rec.drill;
}

function drillRecord(p, success, weakTraining) {
  const d = drillData();
  const today = todayString();
  const result = scheduleResult(d.srs[p.id], success, today, weakTraining);
  d.srs[p.id] = result.record;
  // 練習扱い(同じ日の2回目など)はレベル判定に数えない
  if (!result.practice) d.units[p.unitId] = drillNextState(d.units[p.unitId], success);
  saveUserData();
}

function drillRemaining() {
  const d = drillData();
  const today = todayString();
  const sections = WORKBOOKS[DRILL_ID].sections;
  if (!d.plan || d.plan.date !== today) {
    d.plan = { date: today, ids: drillPlan(d, sections, today) };
    saveUserData();
  }
  const all = sections.flatMap((s) => sectionProblems(s));
  return d.plan.ids.filter((id) => !(d.srs[id] && d.srs[id].last === today))
    .map((id) => all.find((p) => p.id === id)).filter(Boolean);
}

// ---------- 画面(admin.js と同じく、app.js の関数を差し替える) ----------
const drillBaseFinish = finishPhysics;
finishPhysics = function (gaveUp, selfChecked) {
  if (!physicsQuiz || physicsQuiz.phase !== "answer" || activeWorkbookId !== DRILL_ID) {
    return drillBaseFinish(gaveUp, selfChecked);
  }
  const p = physicsQuiz.problems[physicsQuiz.index];
  const success = !gaveUp && !physicsQuiz.hintUsed && physicsQuiz.attempts <= 1;
  const training = physicsQuiz.mode === "training";
  drillBaseFinish(gaveUp, selfChecked);
  drillRecord(p, success, training);
};

const drillBaseRender = renderWorkbook;
renderWorkbook = function () {
  drillBaseRender();
  if (activeWorkbookId !== DRILL_ID) return;
  const d = drillData();
  const rest = drillRemaining();
  const add = (title, sub, icon, fn) => workbookSections.appendChild(createMenuCard(title, sub, icon, fn));
  const change = (fn) => () => { fn(); d.plan = null; saveUserData(); renderWorkbook(); };
  workbookSections.innerHTML = "";
  add("今日の学習", rest.length ? "残り " + rest.length + " 問" : "今日の分は完了", "📅",
    () => { const list = drillRemaining(); if (list.length) beginPhysics(list, "今日の学習", "section", 0); });
  add("1日の問題数: " + d.n, "押すと変更", "🔢",
    change(() => { d.n = DRILL_SIZES[(DRILL_SIZES.indexOf(d.n) + 1) % DRILL_SIZES.length]; }));
  WORKBOOKS[DRILL_ID].sections.forEach((s) => {
    const lv = (d.units[s.id] || { lv: 0 }).lv;
    add(s.title, "レベル: " + DRILL_LEVELS[lv] + "　" + (d.off[s.id] ? "今日の学習: 対象外" : "今日の学習: 対象"),
      d.off[s.id] ? "⬜" : "✅", change(() => { d.off[s.id] = !d.off[s.id]; }));
  });
};

learningMenus["数学B"] = [{ title: "教科書・プリント", sub: "Math B", icon: "📚",
  children: [{ title: "3TRIAL 練習ドリル", sub: "数列", icon: "📘", workbook: DRILL_ID }] }];

const drillBaseCourses = showCourses;
showCourses = function (subject) {
  drillBaseCourses(subject);
  if (subject !== "数学") return;
  const card = createMenuCard("数学B", subject, "📘", () => { selectedCourse = "数学B"; showLearningMenu(); });
  courseList.replaceChild(card, courseList.children[courses["数学"].indexOf("数学B")]);
};
