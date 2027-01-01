// 数学の単元別ドリル(全教科共通)。index.html で app.js のあと、Math-*-problems.js より前に読み込みます。
// 問題の書き方(各 *-problems.js で共通)
//   固定の問題      : [問題, 答え, 解説, ヒント]        選択問題は5つ目に選択肢の一覧
//   数値が変わる問題: vary([[値の組], …], (値…) => [問題, 答え, 解説, ヒント])
//   登録            : registerMathDrill("m1", "数学Ⅰ", [["単元名", [基本の一覧, 応用の一覧, 発展の一覧]], …])
const MATH_DRILLS = {};
const DRILL_LEVELS = ["基本", "応用", "発展"];

function vary(sets, make) { return { sets, make }; }

// turn 回目に出す形にする(固定の問題は毎回同じ)
function drillProblem(row, turn) {
  const [ja, answer, explain, hint, choices] = Array.isArray(row) ? row : row.make(...row.sets[turn % row.sets.length]);
  const base = { ja, answer: String(answer), explain, hint };
  return Object.assign(base, choices ? { type: "choice", choices, answerChoices: [String(answer)] } : { type: "math" });
}

function registerMathDrill(key, subject, units) {
  const id = "drill-" + key;
  const rows = {};
  const sections = units.map(([title, levels], u) => ({
    id: key + "-" + (u + 1),
    title,
    problems: levels.flatMap((list, l) => list.map((row, i) => {
      const pid = [key, u + 1, l + 1, i + 1].join("-");
      rows[pid] = row;
      return Object.assign({ id: pid, label: DRILL_LEVELS[l] }, drillProblem(row, 0));
    }))
  }));
  MATH_DRILLS[id] = { rows };
  WORKBOOKS[id] = { title: subject + " 単元別ドリル", answerMode: "physics", sections };
  const menu = learningMenus[subject] ||
    (learningMenus[subject] = [{ title: "教科書・プリント", sub: "Textbook & Prints", icon: "📚", children: [] }]);
  menu[0].children.push({ title: "単元別ドリル", sub: "基本・応用・発展", icon: "🎯", workbook: id });
}

// ---------- 記録と出題 ----------
function drillState(rec) {
  if (!rec.drill) rec.drill = { units: null, count: 10, stage: {}, history: {}, srs: {}, plan: null };
  return rec.drill;
}

// 直近5問で4問以上できれば上のレベル、3問以上できなければ下のレベル(同じ日の解き直しは数えない)
function drillRecord(rec, pid, ok, today) {
  const s = drillState(rec);
  const old = s.srs[pid];
  const first = !(old && old.last === today);
  const seen = (old && old.seen) || 0;
  s.srs[pid] = scheduleResult(old, ok, today, false).record;
  s.srs[pid].seen = seen + (first ? 1 : 0);
  const [key, u, level] = pid.split("-");
  const unit = key + "-" + u;
  const stage = s.stage[unit] || 1;
  if (!first || Number(level) !== stage) return;
  const h = (s.history[unit] || []).concat(ok).slice(-5);
  const good = h.filter(Boolean).length;
  const next = good >= 4 ? Math.min(3, stage + 1) : h.length - good >= 3 ? Math.max(1, stage - 1) : stage;
  s.stage[unit] = next;
  s.history[unit] = good >= 4 || next !== stage ? [] : h;
}

// 今日の分: 期日が来た復習 → 選んだ単元の新しい問題(今のレベル → 下 → 上)
function drillQueue(id, rec, today) {
  const s = drillState(rec);
  const answered = (pid) => !!s.srs[pid] && s.srs[pid].last === today;
  if (s.plan && s.plan.date === today) return s.plan.queue.filter((pid) => !answered(pid));
  const sections = WORKBOOKS[id].sections;
  const units = s.units || [sections[0].id];
  const room = Math.max(0, s.count - Object.keys(s.srs).filter(answered).length);
  const due = Object.keys(s.srs)
    .filter((pid) => MATH_DRILLS[id].rows[pid] && s.srs[pid].due <= today && !answered(pid))
    .sort((a, b) => s.srs[a].due.localeCompare(s.srs[b].due));
  const lists = sections.filter((x) => units.includes(x.id)).map((section) => {
    const stage = s.stage[section.id] || 1;
    const rank = (p) => {
      const l = Number(p.id.split("-")[2]);
      return l <= stage ? stage - l : l;
    };
    return section.problems.filter((p) => !s.srs[p.id]).sort((a, b) => rank(a) - rank(b)).map((p) => p.id);
  });
  const fresh = [];
  const longest = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < longest; i++) lists.forEach((l) => { if (l[i]) fresh.push(l[i]); });
  s.plan = { date: today, queue: due.concat(fresh).slice(0, room) };
  return s.plan.queue.slice();
}

// ---------- 画面 ----------
(function () {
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

  function refresh() {
    const id = activeWorkbookId;
    const rec = getWorkbookRecord(id);
    const s = drillState(rec);
    const sections = WORKBOOKS[id].sections;
    const units = s.units || [sections[0].id];
    panel.innerHTML = "";
    make("h3", panel, { textContent: "🎯 今日のドリル" });
    const rows = sections.map((section) => {
      const row = make("p", panel);
      const check = make("input", row, { type: "checkbox", id: "drill-use-" + section.id, checked: units.includes(section.id) });
      make("span", row, { textContent: " " + section.title + "　" });
      const select = make("select", row, { id: "drill-stage-" + section.id });
      DRILL_LEVELS.forEach((name, i) => make("option", select, { value: String(i + 1), textContent: name }));
      select.value = String(s.stage[section.id] || 1);
      return { id: section.id, check, select };
    });
    make("span", panel, { textContent: "1日の問題数 " });
    const count = make("input", panel, { type: "number", id: "drill-count", min: "1", max: "50", className: "text-input", value: String(s.count) });

    const queue = drillQueue(id, rec, todayString());
    const done = Object.values(s.srs).filter((r) => r.last === todayString()).length;
    const bar = make("div", make("div", panel, { className: "progress" }), { id: "drill-progress", className: "progress-bar" });
    bar.style.width = (done + queue.length ? (done / (done + queue.length)) * 100 : 0) + "%";
    make("p", panel, { className: "note", textContent: "今日: " + done + " 問完了 / 残り " + queue.length + " 問" });
    const start = make("button", panel, { id: "drill-start", className: "primary-button", textContent: "今日の分を始める", disabled: !queue.length });

    const changed = () => {
      s.units = rows.filter((r) => r.check.checked).map((r) => r.id);
      rows.forEach((r) => {
        const stage = Number(r.select.value) || 1;
        if (stage !== (s.stage[r.id] || 1)) s.history[r.id] = [];
        s.stage[r.id] = stage;
      });
      s.count = Math.max(1, Math.min(50, Math.floor(Number(count.value)) || 10));
      s.plan = null;
      refresh();
    };
    rows.forEach((r) => { r.check.addEventListener("change", changed); r.select.addEventListener("change", changed); });
    count.addEventListener("change", changed);
    start.addEventListener("click", () => {
      const all = sections.flatMap(sectionProblems);
      beginPhysics(queue.map((pid) => all.find((p) => p.pid === pid)), "今日のドリル", "section", 0);
    });
    saveUserData();
  }

  const baseRender = renderWorkbook;
  renderWorkbook = function () {
    baseRender();
    panel.hidden = !MATH_DRILLS[activeWorkbookId];
    if (!panel.hidden) refresh();
  };

  // 出題の直前に、解いた回数に応じた数値に差し替える
  const baseBegin = beginPhysics;
  beginPhysics = function (problems, title, mode, startIndex) {
    const set = MATH_DRILLS[activeWorkbookId];
    if (set) {
      const srs = drillState(getWorkbookRecord(activeWorkbookId)).srs;
      problems = problems.map((p) => Object.assign({}, p, drillProblem(set.rows[p.pid], (srs[p.pid] && srs[p.pid].seen) || 0)));
    }
    baseBegin(problems, title, mode, startIndex);
  };

  const baseFinish = finishPhysics;
  finishPhysics = function (gaveUp, selfChecked) {
    if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
    const pid = physicsQuiz.problems[physicsQuiz.index].pid;
    baseFinish(gaveUp, selfChecked);
    if (!MATH_DRILLS[activeWorkbookId]) return;
    const rec = getWorkbookRecord(activeWorkbookId);
    drillRecord(rec, pid, rec.items[pid].firstTry, todayString());
    saveUserData();
  };
})();
