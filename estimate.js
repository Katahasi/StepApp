// ============================================================
// 「全部定着するまで最短で何日か」の見積もり
//
// 実際の出題(composeSession)と記録の更新(scheduleResult)を app.js と共有して、
// 1日ずつ先へ進めながら数えます。保存されている記録は書き換えません。
// ============================================================

const ESTIMATE_LIMIT_DAYS = 3650;

// 今日の午前の学習がまだできるか
function isMorningStillAvailable(testSlot, hour) {
  if (testSlot === "am") return true;
  if (testSlot === "pm") return false;
  return hour < SLOTS.am.end;
}

// 今日を0日目として、対象の単語がすべて定着する日が何日後かを返す。
// 上限を超える場合は null。
//   sessions: 今日すでに作られた出題リスト({ am, pm })。残りの問題だけを解きます。
function estimateMasteryDays({ records, ids, today, sessions = null, amAvailable = true }) {
  const state = {};
  ids.forEach((id) => {
    if (records[id]) state[id] = records[id];
  });
  const allMastered = () => ids.every((id) => state[id] && state[id].level >= MASTERED_LEVEL);
  if (allMastered()) return 0;

  for (let day = 0; day <= ESTIMATE_LIMIT_DAYS; day++) {
    const date = addDays(today, day);
    for (const slot of ["am", "pm"]) {
      if (day === 0 && slot === "am" && !amAvailable) continue;
      const saved = day === 0 && sessions ? sessions[slot] : null;
      const queue = saved
        ? saved.queue.slice(saved.index)
        : composeSession(state, ids, slot, date).queue;
      queue.forEach((id) => {
        state[id] = scheduleResult(state[id], true, date, false).record;
      });
    }
    if (allMastered()) return day;
  }
  return null;
}

function masteryText(label, days, today, alreadyMastered) {
  if (days === null) return label + ": " + ESTIMATE_LIMIT_DAYS + "日以内には定着しません";
  if (alreadyMastered) return label + ": すべて定着しています";
  if (days === 0) return label + ": 今日の学習を終えると定着します";
  return label + ": 最短であと " + days + " 日(" + addDays(today, days) + ")";
}
