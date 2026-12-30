// 数学I 単元別ドリル(5単元×20問・3レベル・忘却曲線)。index.html で Math1-problems.js → app.js → このファイルの順に読み込みます。
const DRILL_ID = "math1-units";
const DRILL_LEVELS = ["基本", "応用", "発展"];
const DRILL_WINDOW = 5; // 直近5問で判定: 4問以上できたら上へ、3問以上できなければ下へ

(function () {
  WORKBOOKS[DRILL_ID] = {
    title: "数学I 単元別ドリル",
    answerMode: "physics",
    sections: MATH1_PROBLEMS.map((unit, u) => ({
      id: "d" + (u + 1),
      title: unit.title,
      problems: unit.problems.map((p) => Object.assign({ label: p.level }, p))
    }))
  };
})();

// 問題ID(P1-1〜P5-20)の番号から、レベルを求める(1〜7: 基本、8〜14: 応用、15〜20: 発展)
function drillLevel(pid) {
  return Math.ceil(Number(pid.split("-")[1]) / 7);
}

// ---------- 記録と出題(保存先はユーザーのワークブック記録) ----------
function drillState(rec) {
  if (!rec.drill) rec.drill = { units: ["d1"], count: 10, stage: {}, history: {}, srs: {}, plan: null };
  return rec.drill;
}

function drillRecord(rec, pid, ok, today) {
  const s = drillState(rec);
  const first = !(s.srs[pid] && s.srs[pid].last === today); // 同じ日の解き直しは昇降に数えない
  s.srs[pid] = scheduleResult(s.srs[pid], ok, today, false).record;
  const level = drillLevel(pid);
  const unit = "d" + pid.slice(1).split("-")[0];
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
      .filter((id) => drillLevel(id) === l && !s.srs[id]));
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
