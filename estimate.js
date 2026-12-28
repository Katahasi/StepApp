// 「全部定着するまで最短で何日か」と期限の見積もり
const ESTIMATE_LIMIT_DAYS = 3650;

function isMorningStillAvailable(testSlot, hour) {
  if (testSlot === "am") return true;
  if (testSlot === "pm") return false;
  return hour < SLOTS.am.end;
}

// 新しい1語が、全問正解で定着するまでの日数
function minMasteryDays() {
  let days = 0;
  for (let level = 1; level < MASTERED_LEVEL; level++) {
    days += Math.max(1, Math.round(INTERVALS[level - 1] * INTERVAL_SCALE));
  }
  return days;
}

function deadlinePlan(today, deadline, newCount) {
  const daysLeft = diffDays(today, deadline);
  const introDays = daysLeft - minMasteryDays() + 1;
  return { daysLeft, introDays, perDay: introDays > 0 ? Math.ceil(newCount / introDays) : null };
}

function estimateMasteryDays({ records, ids, today, sessions = null, amAvailable = true, deadline = null }) {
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
        : composeSession(state, ids, slot, date, deadline).queue;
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

function deadlineText(deadline, today, days, alreadyMastered) {
  if (alreadyMastered) return "期限 " + deadline + ": すべて定着しています";
  const left = diffDays(today, deadline);
  if (left < 0) return "期限 " + deadline + ": 期限を過ぎています";
  const head = "期限 " + deadline + "(あと " + left + " 日): ";
  if (days !== null && days <= left) return head + "間に合います";
  return head + "期限が短すぎます。このままでは間に合いません" + (days === null ? "" : "(定着は最短で " + addDays(today, days) + ")");}