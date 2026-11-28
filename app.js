// ============================================================
// StudyApp - app.js
// ============================================================

// ---------- 画面要素 ----------
const userScreen = document.getElementById("user-screen");
const subjectScreen = document.getElementById("subject-screen");
const courseScreen = document.getElementById("course-screen");
const learningScreen = document.getElementById("learning-screen");
const detailScreen = document.getElementById("detail-screen");
const vocabularyScreen = document.getElementById("vocabulary-screen");
const targetScreen = document.getElementById("target-screen");
const wordsScreen = document.getElementById("words-screen");
const quizScreen = document.getElementById("quiz-screen");
const setResultScreen = document.getElementById("set-result-screen");

const courseTitle = document.getElementById("course-title");
const courseList = document.getElementById("course-list");

const learningTitle = document.getElementById("learning-title");
const learningSubjectLabel = document.getElementById("learning-subject-label");

const detailTitle = document.getElementById("detail-title");
const detailSubjectLabel = document.getElementById("detail-subject-label");
const detailDescription = document.getElementById("detail-description");

const mainVocabularyButton = document.getElementById("main-vocabulary-button");
const vocabularyBackButton = document.getElementById("vocabulary-back-button");

// ユーザー関連
const userBar = document.getElementById("user-bar");
const currentUserLabel = document.getElementById("current-user-label");
const switchUserButton = document.getElementById("switch-user-button");
const userList = document.getElementById("user-list");
const userNameInput = document.getElementById("user-name-input");
const userAddButton = document.getElementById("user-add-button");
const userBackButton = document.getElementById("user-back-button");
const userMessage = document.getElementById("user-message");

// ターゲット1900ホーム
const targetBackButton = document.getElementById("target-back-button");
const targetDateLabel = document.getElementById("target-date-label");
const slotBanner = document.getElementById("slot-banner");
const todaySummary = document.getElementById("today-summary");
const todayProgressBar = document.getElementById("today-progress-bar");
const todayDetail = document.getElementById("today-detail");
const sessionOverview = document.getElementById("session-overview");
const startQuizButton = document.getElementById("start-quiz-button");
const statLearned = document.getElementById("stat-learned");
const statMastered = document.getElementById("stat-mastered");
const statWeak = document.getElementById("stat-weak");
const statDue = document.getElementById("stat-due");
const openWordsButton = document.getElementById("open-words-button");
const advanceDayButton = document.getElementById("advance-day-button");
const toggleSlotButton = document.getElementById("toggle-slot-button");
const resetTargetButton = document.getElementById("reset-target-button");

// 単語の状況(一覧)
const wordsBackButton = document.getElementById("words-back-button");
const wordFilterBar = document.getElementById("word-filters");
const wordCountLabel = document.getElementById("word-count-label");
const wordListEl = document.getElementById("word-list");

// クイズ
const quizQuitButton = document.getElementById("quiz-quit-button");
const quizProgressText = document.getElementById("quiz-progress-text");
const quizProgressBar = document.getElementById("quiz-progress-bar");
const quizBadge = document.getElementById("quiz-badge");
const quizMeaning = document.getElementById("quiz-meaning");
const quizSentence = document.getElementById("quiz-sentence");
const quizInputArea = document.getElementById("quiz-input-area");
const quizInput = document.getElementById("quiz-input");
const quizSubmitButton = document.getElementById("quiz-submit-button");
const quizUnknownButton = document.getElementById("quiz-unknown-button");
const quizChoiceArea = document.getElementById("quiz-choice-area");
const quizChoiceMessage = document.getElementById("quiz-choice-message");
const quizChoices = document.getElementById("quiz-choices");
const quizFeedback = document.getElementById("quiz-feedback");
const quizFeedbackTitle = document.getElementById("quiz-feedback-title");
const quizFeedbackWord = document.getElementById("quiz-feedback-word");
const quizFeedbackSentence = document.getElementById("quiz-feedback-sentence");
const quizFeedbackSentenceJa = document.getElementById("quiz-feedback-sentence-ja");
const quizFeedbackWeak = document.getElementById("quiz-feedback-weak");
const quizNextButton = document.getElementById("quiz-next-button");

// セット結果
const setResultLabel = document.getElementById("set-result-label");
const setResultTitle = document.getElementById("set-result-title");
const setResultScore = document.getElementById("set-result-score");
const setResultList = document.getElementById("set-result-list");
const setNextButton = document.getElementById("set-next-button");
const setHomeButton = document.getElementById("set-home-button");

// ---------- 設定 ----------
const SET_SIZE = 5;                              // 1セットの問題数
const MAX_SETS = 6;                              // 1つの時間帯の最大セット数
const DAILY_MAX = SET_SIZE * MAX_SETS;           // 1つの時間帯の最大問題数(30)

// 学習できる時間帯
//   午前(6:00〜12:00): 復習 / 夕方(17:00〜24:00): 新しい単語
const SLOTS = {
  am: { label: "午前", kind: "復習", range: "6:00〜12:00", start: 6, end: 12 },
  pm: { label: "夕方", kind: "新単語", range: "17:00〜24:00", start: 17, end: 24 }
};

// 夕方に学ぶ新単語の数は、「午前の後も残っている復習待ち」の数に応じて自動で調整する
// max: 復習待ちがこの数以下のとき、count 問を新単語にする
const NEW_TIERS = [
  { max: 10, count: 20 },
  { max: 20, count: 15 },
  { max: 40, count: 10 },
  { max: 60, count: 5 }
];
const NEW_WHEN_OVERLOADED = 0;                   // 復習待ちが多すぎるとき(61問以上)の新単語数

// 復習間隔(日): 連続正解の回数ごと
const INTERVALS = [1, 4, 10, 21, 45, 90, 180];
const INTERVAL_SCALE = 1.25;                     // ふつうの単語は間隔を1.25倍にする
const WEAK_INTERVAL_SCALE = 1.0;                 // 苦手な単語は1倍(広げない)
const LEVEL_DROP = 2;                            // 間違えたとき、level を下げる段階数

const MAX_WEAK = 10;                             // 苦手度の上限
const WEAK_UP = 2;                               // 間違い・わからないで上がる苦手度
const WEAK_UP_CHOICE_WRONG = 1;                  // 4択でも間違えたときに、さらに上がる苦手度
const WEAK_DOWN = 1;                             // 正解で下がる苦手度
const WEAK_THRESHOLD = 4;                        // 「苦手」とみなす苦手度
const MASTERED_LEVEL = 4;                        // 「定着」とみなすレベル

// ---------- 保存キー ----------
const STORAGE_USERS_KEY = "studyapp:users";
const STORAGE_CURRENT_KEY = "studyapp:currentUser";
const STORAGE_DATA_PREFIX = "studyapp:data:";

// ---------- 状態 ----------
let selectedSubject = "";
let selectedCourse = "";
let vocabularyReturnTo = showSubjects;

let users = [];
let currentUser = null;
let userData = null;

let current = null;      // 出題中の問題の状態
let activeSlot = null;   // 出題中の時間帯("am" / "pm")
let wordFilter = "all";  // 単語一覧の絞り込み

// 単語をidで引けるようにする
const wordsById = {};
TARGET1900_WORDS.forEach((w) => {
  wordsById[w.id] = w;
});

// 4択の選択肢に使える英単語の一覧(出題する単語 + まちがい専用の単語)
const CHOICE_POOL = TARGET1900_WORDS.map((w) => w.word).concat(DISTRACTOR_WORDS);

// 教科ごとの科目一覧
const courses = {
  "国語": ["文学・論理国語", "古典"],
  "英語": ["英語コミュニケーション", "論理・表現"],
  "数学": ["数学Ⅰ", "数学Ⅱ", "数学Ⅲ", "数学A", "数学B", "数学C"],
  "理科": ["物理", "化学", "生物", "地学"],
  "社会": ["地理", "歴史", "公民"]
};

// ============================================================
// 保存まわり
// ============================================================

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("保存に失敗しました", e);
  }
}

function getCurrentUserName() {
  try {
    return localStorage.getItem(STORAGE_CURRENT_KEY);
  } catch (e) {
    return null;
  }
}

function setCurrentUserName(name) {
  try {
    if (name) {
      localStorage.setItem(STORAGE_CURRENT_KEY, name);
    } else {
      localStorage.removeItem(STORAGE_CURRENT_KEY);
    }
  } catch (e) {
    console.error("保存に失敗しました", e);
  }
}

function defaultTargetData() {
  return { version: TARGET1900_VERSION, words: {}, plan: null };
}

function defaultUserData() {
  return {
    dayOffset: 0,
    testSlot: null, // テスト用: null(自動) / "am" / "pm"
    target1900: defaultTargetData()
  };
}

function loadUserData(name) {
  const data = readJSON(STORAGE_DATA_PREFIX + name, null);
  if (!data) return defaultUserData();

  const t = data.target1900 || {};

  // 単語データが差し替わっているときは、古い記録を引き継がない
  // (別の単語に学習記録が結びついてしまうのを防ぐため)
  if (t.version !== TARGET1900_VERSION) {
    return defaultUserData();
  }

  return {
    dayOffset: data.dayOffset || 0,
    testSlot: data.testSlot || null,
    target1900: {
      version: TARGET1900_VERSION,
      words: t.words || {},
      plan: t.plan || null
    }
  };
}

function saveUserData() {
  if (!currentUser || !userData) return;
  writeJSON(STORAGE_DATA_PREFIX + currentUser, userData);
}

// ============================================================
// 日付・時間まわり
// ============================================================

function pad(n) {
  return String(n).padStart(2, "0");
}

function formatDate(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
}

// 今日の日付。テスト用に dayOffset 日ぶん進められる
function todayString() {
  const d = new Date();
  d.setDate(d.getDate() + (userData.dayOffset || 0));
  return formatDate(d);
}

function addDays(dateStr, days) {
  const parts = dateStr.split("-").map(Number);
  const date = new Date(parts[0], parts[1] - 1, parts[2]);
  date.setDate(date.getDate() + days);
  return formatDate(date);
}

// 2つの日付の差(日数)
function diffDays(fromStr, toStr) {
  const a = fromStr.split("-").map(Number);
  const b = toStr.split("-").map(Number);
  const da = new Date(a[0], a[1] - 1, a[2]);
  const db = new Date(b[0], b[1] - 1, b[2]);
  return Math.round((db - da) / 86400000);
}

function shuffle(array) {
  const a = array.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i];
    a[i] = a[j];
    a[j] = tmp;
  }
  return a;
}

// 実際の時刻から、いまの時間帯を求める(時間外は null)
function realSlot() {
  const h = new Date().getHours();
  if (h >= SLOTS.am.start && h < SLOTS.am.end) return "am";
  if (h >= SLOTS.pm.start && h < SLOTS.pm.end) return "pm";
  return null;
}

// いまの時間帯(テスト用の固定があればそちらを優先)
function currentSlot() {
  if (userData.testSlot === "am" || userData.testSlot === "pm") {
    return userData.testSlot;
  }
  return realSlot();
}

// 時間外のときに、次の学習時間を案内する文
function nextSlotText() {
  const h = new Date().getHours();
  if (h < SLOTS.am.start) {
    return SLOTS.am.start + ":00から(" + SLOTS.am.label + "・" + SLOTS.am.kind + ")";
  }
  return SLOTS.pm.start + ":00から(" + SLOTS.pm.label + "・" + SLOTS.pm.kind + ")";
}

// ============================================================
// 画面切り替え
// ============================================================

// すべての画面を非表示にする
function hideAllScreens() {
  userScreen.hidden = true;
  subjectScreen.hidden = true;
  courseScreen.hidden = true;
  learningScreen.hidden = true;
  detailScreen.hidden = true;
  vocabularyScreen.hidden = true;
  targetScreen.hidden = true;
  wordsScreen.hidden = true;
  quizScreen.hidden = true;
  setResultScreen.hidden = true;
}

// 最初の画面
function showSubjects() {
  hideAllScreens();
  subjectScreen.hidden = false;
  window.scrollTo(0, 0);
}

// 科目選択画面
function showCourses(subject) {
  selectedSubject = subject;

  hideAllScreens();
  courseScreen.hidden = false;

  courseTitle.textContent = subject + "の科目を選択";
  courseList.innerHTML = "";

  courses[subject].forEach((course) => {
    const button = document.createElement("button");

    button.className = "subject";
    button.innerHTML = `
      <span class="subject-icon">📘</span>
      <span></span>
      <small></small>
    `;

    button.querySelector("span:nth-child(2)").textContent = course;
    button.querySelector("small").textContent = subject;

    button.addEventListener("click", () => {
      selectedCourse = course;

      if (subject === "英語") {
        showLearningMenu();
      } else {
        alert(subject + "・" + course + "を選択しました！");
      }
    });

    courseList.appendChild(button);
  });

  window.scrollTo(0, 0);
}

// 英語の学習メニュー
function showLearningMenu() {
  hideAllScreens();
  learningScreen.hidden = false;

  learningSubjectLabel.textContent = selectedSubject;
  learningTitle.textContent = selectedCourse;

  window.scrollTo(0, 0);
}

// 教科書対策の詳細
function showDetail(menu) {
  hideAllScreens();
  detailScreen.hidden = false;

  detailSubjectLabel.textContent = selectedCourse + " ＞ " + menu;
  detailTitle.textContent = menu;
  detailDescription.textContent = menu;

  window.scrollTo(0, 0);
}

// 単語帳一覧画面(returnTo: 戻るボタンで戻る先の関数)
function showVocabulary(returnTo) {
  if (returnTo) {
    vocabularyReturnTo = returnTo;
  }

  hideAllScreens();
  vocabularyScreen.hidden = false;
  window.scrollTo(0, 0);
}

// ============================================================
// ユーザー管理
// ============================================================

function updateUserBar() {
  if (currentUser) {
    currentUserLabel.textContent = currentUser;
    userBar.hidden = false;
  } else {
    userBar.hidden = true;
  }
}

function showUserScreen() {
  hideAllScreens();
  userScreen.hidden = false;

  userBackButton.hidden = !currentUser;
  userMessage.textContent = "";
  userNameInput.value = "";

  renderUserList();
  updateUserBar();
  window.scrollTo(0, 0);
}

function renderUserList() {
  userList.innerHTML = "";

  users.forEach((name) => {
    const row = document.createElement("div");
    row.className = "user-row";

    const selectButton = document.createElement("button");
    selectButton.className = "user-select-button" + (name === currentUser ? " active" : "");
    selectButton.textContent = "👤 " + name;
    selectButton.addEventListener("click", () => selectUser(name));

    const deleteButton = document.createElement("button");
    deleteButton.className = "user-delete-button";
    deleteButton.textContent = "🗑";
    deleteButton.title = "このユーザーを削除";
    deleteButton.addEventListener("click", () => deleteUser(name));

    row.appendChild(selectButton);
    row.appendChild(deleteButton);
    userList.appendChild(row);
  });
}

function selectUser(name) {
  currentUser = name;
  setCurrentUserName(name);
  userData = loadUserData(name);
  updateUserBar();
  showSubjects();
}

function addUser() {
  const name = userNameInput.value.trim();

  if (name === "") {
    userMessage.textContent = "名前を入力してください。";
    return;
  }

  if (users.includes(name)) {
    userMessage.textContent = "その名前はすでに使われています。";
    return;
  }

  users.push(name);
  writeJSON(STORAGE_USERS_KEY, users);
  selectUser(name);
}

function deleteUser(name) {
  const ok = confirm("「" + name + "」の学習記録をすべて削除します。よろしいですか？");
  if (!ok) return;

  users = users.filter((u) => u !== name);
  writeJSON(STORAGE_USERS_KEY, users);

  try {
    localStorage.removeItem(STORAGE_DATA_PREFIX + name);
  } catch (e) {
    console.error(e);
  }

  if (currentUser === name) {
    currentUser = null;
    userData = null;
    setCurrentUserName(null);
  }

  showUserScreen();
}

// ============================================================
// 忘却曲線と苦手度
// ============================================================

// 結果を単語の記録に反映する
// success: 最初の回答で正解できたか
function applyResult(id, success) {
  const t = userData.target1900;
  const today = todayString();

  const s = t.words[id] || {
    level: 0,   // 連続正解の回数(復習間隔の段階)
    weak: 0,    // 苦手度
    correct: 0,
    wrong: 0,
    due: today,
    last: today
  };

  const before = s.weak;
  let days;

  if (success) {
    s.level = Math.min(s.level + 1, INTERVALS.length);
    s.weak = Math.max(0, s.weak - WEAK_DOWN);
    s.correct += 1;

    // 基本の間隔を、苦手度に応じた倍率で広げる
    // (苦手でなければ1.25倍、苦手なら1倍)
    const scale = s.weak >= WEAK_THRESHOLD ? WEAK_INTERVAL_SCALE : INTERVAL_SCALE;
    days = Math.max(1, Math.round(INTERVALS[s.level - 1] * scale));
  } else {
    // 全部は戻さず、LEVEL_DROP 段階だけ戻す
    s.level = Math.max(0, s.level - LEVEL_DROP);
    s.weak = Math.min(MAX_WEAK, s.weak + WEAK_UP);
    s.wrong += 1;

    // 間違えた単語は翌日(翌日の午前)に出す
    days = 1;
  }

  s.due = addDays(today, days);
  s.last = today;
  t.words[id] = s;

  return { before: before, after: s.weak, days: days };
}

// 4択でも間違えたときに、苦手度をさらに上げる(新しい苦手度を返す)
function bumpWeak(id, amount) {
  const s = userData.target1900.words[id];
  s.weak = Math.min(MAX_WEAK, s.weak + amount);
  saveUserData();
  return s.weak;
}

// ============================================================
// 今日の出題計画(午前=復習 / 夕方=新単語)
// ============================================================

// 残っている復習待ちの数から、夕方に学ぶ新単語の数(上限)を決める
function newTargetFor(backlog) {
  for (let i = 0; i < NEW_TIERS.length; i++) {
    if (backlog <= NEW_TIERS[i].max) {
      return NEW_TIERS[i].count;
    }
  }
  return NEW_WHEN_OVERLOADED;
}

// 時間帯ごとの出題リストを作る
function buildSession(slot) {
  const t = userData.target1900;
  const today = todayString();
  const allIds = TARGET1900_WORDS.map((w) => w.id);

  // 復習が必要な単語(苦手度が高い順。同じ苦手度ならランダム)
  const dueIds = shuffle(allIds.filter((id) => t.words[id] && t.words[id].due <= today));
  dueIds.sort((a, b) => t.words[b].weak - t.words[a].weak);

  // まだ学習していない単語(本の順番どおり)
  const newIds = allIds.filter((id) => !t.words[id]);

  const backlog = dueIds.length;
  let reviews = [];
  let news = [];

  if (slot === "am") {
    // 午前: 復習だけ。苦手度が高いものから最大30問
    reviews = dueIds.slice(0, DAILY_MAX);
  } else {
    // 夕方: 新単語。数は、残っている復習待ちの数に応じて調整する
    const newCount = Math.min(newIds.length, newTargetFor(backlog));
    news = newIds.slice(0, newCount);

    // 新単語を出せない日(復習が多すぎる日・単語を学び終えた日)は復習にあてる
    if (news.length === 0) {
      reviews = dueIds.slice(0, DAILY_MAX);
    }
  }

  return {
    slot: slot,
    queue: reviews.concat(news), // 復習は苦手度の高い順、新単語は本の順番
    index: 0,
    log: [],
    reviewCount: reviews.length,
    newCount: news.length,
    backlog: backlog              // 作成時点の復習待ちの数
  };
}

// 今日の計画(日付が変わったら作り直す)
function ensureDay() {
  const t = userData.target1900;
  const today = todayString();

  if (!t.plan || t.plan.date !== today || !t.plan.sessions) {
    t.plan = { date: today, sessions: { am: null, pm: null } };
    saveUserData();
  }
  return t.plan;
}

// 時間帯の出題リスト(まだなければ、その時点の状況で作る)
function ensureSession(slot) {
  const plan = ensureDay();
  if (!plan.sessions[slot]) {
    plan.sessions[slot] = buildSession(slot);
    saveUserData();
  }
  return plan.sessions[slot];
}

// 出題中の時間帯のリスト
function getSession() {
  return userData.target1900.plan.sessions[activeSlot];
}

// ============================================================
// 意味欄の伏字
// ============================================================

// 意味の欄に単語そのもの(deal in など)が含まれているときは、伏字にする
function maskMeaning(word) {
  const escaped = word.word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp("\\b" + escaped + "(?:s|es|ed|d|ing)?\\b", "gi");
  return word.ja.replace(re, "＿＿＿");
}

// ============================================================
// ターゲット1900 ホーム
// ============================================================

function showTargetHome() {
  hideAllScreens();
  targetScreen.hidden = false;
  renderTargetHome();
  window.scrollTo(0, 0);
}

function testSlotLabel() {
  if (userData.testSlot === "am") return "午前に固定";
  if (userData.testSlot === "pm") return "夕方に固定";
  return "自動(実際の時刻)";
}

function sessionProgressText(plan, slot) {
  const info = SLOTS[slot];
  const s = plan.sessions[slot];
  const progress = s ? s.index + " / " + s.queue.length + " 問" : "まだ始めていません";
  return info.label + "(" + info.kind + "): " + progress;
}

function renderTargetHome() {
  const t = userData.target1900;
  const plan = ensureDay();
  const today = todayString();
  const slot = currentSlot();

  let dateText = "今日: " + today;
  if (userData.dayOffset > 0) {
    dateText += "(テスト: +" + userData.dayOffset + "日)";
  }
  targetDateLabel.textContent = dateText;
  toggleSlotButton.textContent = "時間帯: " + testSlotLabel();

  sessionOverview.textContent =
    "今日の進み具合　" + sessionProgressText(plan, "am") + "　/　" + sessionProgressText(plan, "pm");

  if (!slot) {
    // 学習時間外
    slotBanner.textContent = "いまは学習時間外です";
    slotBanner.className = "slot-banner slot-closed";
    todaySummary.textContent = "次の学習は " + nextSlotText();
    todayDetail.textContent =
      SLOTS.am.label + " " + SLOTS.am.range + ": " + SLOTS.am.kind + "　/　" +
      SLOTS.pm.label + " " + SLOTS.pm.range + ": " + SLOTS.pm.kind;
    todayProgressBar.style.width = "0%";
    startQuizButton.textContent = "学習時間外";
    startQuizButton.disabled = true;
  } else {
    const info = SLOTS[slot];
    const session = ensureSession(slot);

    slotBanner.textContent = "いまは「" + info.label + "の" + info.kind + "」の時間です(" + info.range + ")";
    slotBanner.className = "slot-banner slot-" + slot;

    const total = session.queue.length;
    const done = session.index;
    const setCount = Math.ceil(total / SET_SIZE);

    if (total === 0) {
      if (slot === "am") {
        todaySummary.textContent = "午前の復習はありません";
        todayDetail.textContent =
          "復習が必要な単語はありません。" + SLOTS.pm.start + ":00からは新しい単語を学べます。";
      } else {
        todaySummary.textContent = "夕方の出題はありません";
        todayDetail.textContent = "新しい単語も、復習が必要な単語もありません。";
      }
      todayProgressBar.style.width = "0%";
      startQuizButton.textContent = "出題なし";
      startQuizButton.disabled = true;
    } else {
      todaySummary.textContent = done + " / " + total + " 問 完了";

      let detail;
      if (slot === "am") {
        detail =
          "午前の復習: 復習待ち " + session.backlog + " 問のうち " + total +
          " 問を、苦手度の高い順に出題します(" + setCount + " セット)。";
        if (session.backlog > total) {
          detail += " 残り " + (session.backlog - total) + " 問は、夕方以降の復習待ちとして残ります。";
        }
      } else if (session.newCount > 0) {
        detail = "夕方の新単語: " + session.newCount + " 問(" + setCount + " セット)。";
        if (session.backlog > 0) {
          detail += " 未消化の復習が " + session.backlog + " 問あるため、新単語の数を調整しています。";
        }
      } else {
        detail =
          "復習待ちが " + session.backlog + " 問あるため、今夜は復習を優先します(" +
          total + " 問・" + setCount + " セット)。";
      }
      todayDetail.textContent = detail;

      todayProgressBar.style.width = (done / total * 100) + "%";

      if (done >= total) {
        startQuizButton.textContent = info.label + "の学習は完了!";
        startQuizButton.disabled = true;
      } else {
        const setNo = Math.floor(done / SET_SIZE) + 1;
        startQuizButton.textContent =
          done % SET_SIZE === 0 ? "セット" + setNo + "を始める" : "セット" + setNo + "の続きから";
        startQuizButton.disabled = false;
      }
    }
  }

  // 単語の状況
  const ids = Object.keys(t.words);
  statLearned.textContent = ids.length + " / " + TARGET1900_WORDS.length;
  statMastered.textContent = ids.filter((id) => t.words[id].level >= MASTERED_LEVEL).length;
  statWeak.textContent = ids.filter((id) => t.words[id].weak >= WEAK_THRESHOLD).length;
  statDue.textContent = ids.filter((id) => t.words[id].due <= today).length;
}

// ============================================================
// 単語の状況(一覧)
// ============================================================

// 単語ひとつぶんの状況
function statusOf(id, today) {
  const s = userData.target1900.words[id];

  if (!s) {
    return {
      learned: false, learning: false, mastered: false, weak: false, due: false,
      level: 0, weakValue: 0, nextDue: null, correct: 0, wrong: 0
    };
  }

  return {
    learned: true,
    learning: s.level < MASTERED_LEVEL,
    mastered: s.level >= MASTERED_LEVEL,
    weak: s.weak >= WEAK_THRESHOLD,
    due: s.due <= today,
    level: s.level,
    weakValue: s.weak,
    nextDue: s.due,
    correct: s.correct,
    wrong: s.wrong
  };
}

function matchesFilter(st, filter) {
  switch (filter) {
    case "new": return !st.learned;
    case "learned": return st.learned;
    case "learning": return st.learning;
    case "mastered": return st.mastered;
    case "weak": return st.weak;
    case "due": return st.due;
    default: return true;
  }
}

function createTag(text, className) {
  const span = document.createElement("span");
  span.className = "tag " + className;
  span.textContent = text;
  return span;
}

function showWordStatus(filter) {
  wordFilter = filter || "all";

  hideAllScreens();
  wordsScreen.hidden = false;
  renderWordList();
  window.scrollTo(0, 0);
}

function renderWordList() {
  const today = todayString();

  const rows = TARGET1900_WORDS.map((w) => ({ word: w, st: statusOf(w.id, today) }));

  // 絞り込みボタンに、該当する単語数を表示する
  wordFilterBar.querySelectorAll(".chip").forEach((chip) => {
    const f = chip.dataset.filter;
    const count = rows.filter((r) => matchesFilter(r.st, f)).length;
    chip.textContent = chip.dataset.label + " " + count;
    chip.classList.toggle("active", f === wordFilter);
  });

  const shown = rows.filter((r) => matchesFilter(r.st, wordFilter));

  // 「苦手」「復習待ち」は、苦手度の高い順に並べる
  if (wordFilter === "weak" || wordFilter === "due") {
    shown.sort((a, b) => b.st.weakValue - a.st.weakValue || a.word.id - b.word.id);
  }

  wordCountLabel.textContent = shown.length + " 語を表示中";
  wordListEl.innerHTML = "";

  if (shown.length === 0) {
    const empty = document.createElement("li");
    empty.className = "word-empty";
    empty.textContent = "該当する単語はありません。";
    wordListEl.appendChild(empty);
    return;
  }

  shown.forEach((r) => {
    const w = r.word;
    const st = r.st;

    const li = document.createElement("li");
    li.className = "word-row";

    const no = document.createElement("span");
    no.className = "word-no";
    no.textContent = w.id;

    const main = document.createElement("div");
    main.className = "word-main";

    const en = document.createElement("strong");
    en.textContent = w.word;

    const ja = document.createElement("small");
    ja.textContent = w.ja;

    main.appendChild(en);
    main.appendChild(ja);

    const tags = document.createElement("div");
    tags.className = "word-tags";

    if (!st.learned) {
      tags.appendChild(createTag("未学習", "tag-new"));
    } else {
      tags.appendChild(
        st.mastered
          ? createTag("定着", "tag-mastered")
          : createTag("学習中 Lv." + st.level, "tag-learning")
      );
      tags.appendChild(createTag("苦手度 " + st.weakValue, st.weak ? "tag-weak" : "tag-plain"));
      if (st.due) {
        tags.appendChild(createTag("復習待ち", "tag-due"));
      }
    }

    main.appendChild(tags);

    li.appendChild(no);
    li.appendChild(main);

    if (st.learned) {
      const next = document.createElement("small");
      next.className = "word-next";

      if (st.due) {
        next.textContent = "次: 今日";
      } else {
        const d = diffDays(today, st.nextDue);
        next.textContent = "次: " + d + "日後";
      }
      next.textContent += "　○" + st.correct + " ×" + st.wrong;
      li.appendChild(next);
    }

    wordListEl.appendChild(li);
  });
}

// ============================================================
// クイズ
// ============================================================

// 例文を描画する(___ の部分を置き換える)
function renderSentence(container, ex, replacement, isAnswer) {
  container.textContent = "";

  const parts = ex.split("___");
  container.appendChild(document.createTextNode(parts[0]));

  const span = document.createElement("span");
  span.className = isAnswer ? "answer-word" : "blank";
  span.textContent = replacement;
  container.appendChild(span);

  container.appendChild(document.createTextNode(parts.slice(1).join("___")));
}

function startQuiz() {
  const slot = currentSlot();

  if (!slot) {
    alert("いまは学習時間外です。次の学習は " + nextSlotText() + " です。");
    showTargetHome();
    return;
  }

  activeSlot = slot;
  const session = ensureSession(slot);
  if (session.index >= session.queue.length) {
    showTargetHome();
    return;
  }

  hideAllScreens();
  quizScreen.hidden = false;
  loadQuestion();
  window.scrollTo(0, 0);
}

function loadQuestion() {
  const t = userData.target1900;
  const session = getSession();
  const id = session.queue[session.index];
  const word = wordsById[id];
  const info = SLOTS[activeSlot];

  const setIndex = Math.floor(session.index / SET_SIZE);
  const setStart = setIndex * SET_SIZE;
  const setLen = Math.min(SET_SIZE, session.queue.length - setStart);
  const posInSet = session.index - setStart;

  current = {
    word: word,
    isNew: !t.words[id],
    phase: "input", // input → choice → result
    firstTryOk: null,
    choiceWrong: false,
    weakBefore: 0,
    weakAfter: 0,
    days: 1
  };

  quizProgressText.textContent =
    info.label + "(" + info.kind + ")　" +
    "セット " + (setIndex + 1) + " / " + Math.ceil(session.queue.length / SET_SIZE) +
    "　" + (posInSet + 1) + " / " + setLen + " 問";
  quizProgressBar.style.width = (posInSet / setLen * 100) + "%";

  quizBadge.textContent = current.isNew ? "NEW" : "復習";
  quizBadge.className = "badge " + (current.isNew ? "badge-new" : "badge-review");

  // 意味の欄に単語そのものが含まれているときは伏字にする
  quizMeaning.textContent = "【" + word.pos + "】" + maskMeaning(word);

  // 頭文字だけを見せる
  const initial = word.word.charAt(0);
  renderSentence(quizSentence, word.ex, initial + " ＿＿＿＿", false);

  quizInput.value = "";
  quizInput.placeholder = "「" + initial + "」で始まる英単語";

  quizInputArea.hidden = false;
  quizChoiceArea.hidden = true;
  quizFeedback.hidden = true;

  quizInput.focus();
}

// 結果を記録して、次の問題へ進める準備をする
function recordResult(success) {
  const session = getSession();
  const id = current.word.id;

  const result = applyResult(id, success);
  session.log.push({ id: id, ok: success });
  session.index += 1;
  saveUserData();

  current.firstTryOk = success;
  current.weakBefore = result.before;
  current.weakAfter = result.after;
  current.days = result.days;
}

// 入力して「答える」
function submitTyped() {
  if (!current || current.phase !== "input") return;

  const typed = quizInput.value.trim().toLowerCase();
  if (typed === "") return;

  if (typed === current.word.word.toLowerCase()) {
    recordResult(true);
    current.phase = "result";
    showFeedback(true, false);
  } else {
    recordResult(false);
    showChoices("惜しい！ 4択から選んでください。(苦手度が上がりました)");
  }
}

// 「わからない」
function giveUp() {
  if (!current || current.phase !== "input") return;

  recordResult(false);
  showChoices("わからない場合は4択です。(苦手度が上がりました)");
}

// 4択の選択肢を作る(正解の単語と同じ頭文字の単語から選ぶ)
// 同じ頭文字の単語が3つに満たないときは、ほかの頭文字の単語で補う
function buildChoices(word) {
  const correct = word.word;
  const initial = correct.charAt(0).toLowerCase();

  const others = CHOICE_POOL.filter((w) => w !== correct);
  const sameInitial = shuffle(others.filter((w) => w.charAt(0).toLowerCase() === initial));

  let distractors = sameInitial.slice(0, 3);

  if (distractors.length < 3) {
    const rest = shuffle(others.filter((w) => w.charAt(0).toLowerCase() !== initial));
    distractors = distractors.concat(rest.slice(0, 3 - distractors.length));
  }

  return shuffle([correct].concat(distractors));
}

function showChoices(message) {
  current.phase = "choice";

  quizInputArea.hidden = true;
  quizChoiceMessage.textContent = message;
  quizChoices.innerHTML = "";

  buildChoices(current.word).forEach((choiceWord) => {
    const button = document.createElement("button");
    button.className = "choice-button";
    button.textContent = choiceWord;
    button.dataset.word = choiceWord;
    button.addEventListener("click", () => pickChoice(choiceWord));
    quizChoices.appendChild(button);
  });

  quizChoiceArea.hidden = false;
}

function pickChoice(pickedWord) {
  if (!current || current.phase !== "choice") return;
  current.phase = "result";

  const correctWord = current.word.word;
  const isCorrect = pickedWord === correctWord;

  quizChoices.querySelectorAll(".choice-button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.word === correctWord) {
      button.classList.add("correct");
    } else if (button.dataset.word === pickedWord) {
      button.classList.add("wrong");
    }
  });

  // 4択でも間違えたら、苦手度をさらに上げる
  if (!isCorrect) {
    current.choiceWrong = true;
    current.weakAfter = bumpWeak(current.word.id, WEAK_UP_CHOICE_WRONG);
  }

  showFeedback(isCorrect, true);
}

function showFeedback(isCorrect, fromChoice) {
  const word = current.word;

  quizInputArea.hidden = true;
  quizFeedback.hidden = false;

  if (!fromChoice) {
    quizFeedbackTitle.textContent = "⭕ 正解！";
  } else if (isCorrect) {
    quizFeedbackTitle.textContent = "⭕ 4択は正解";
  } else {
    quizFeedbackTitle.textContent = "❌ 不正解";
  }
  quizFeedbackTitle.className = "feedback-title " + (isCorrect ? "ok" : "ng");

  // 答え合わせのときは、伏字にせず意味をそのまま見せる
  let wordText = word.word + "（" + word.ja + "）";
  if (word.ref) {
    wordText += "　" + word.ref;
  }
  quizFeedbackWord.textContent = wordText;

  renderSentence(quizFeedbackSentence, word.ex, word.word, true);
  quizFeedbackSentenceJa.textContent = word.exJa;

  const next = current.days === 1 ? "明日" : current.days + "日後";
  let weakText = "苦手度 " + current.weakBefore + " → " + current.weakAfter + "　次に出る日: " + next;
  if (current.choiceWrong) {
    weakText += "(4択でも間違えたため、苦手度がさらに上がりました)";
  } else if (!current.firstTryOk) {
    weakText += "(最初の回答でできなかったため、復習します)";
  }
  quizFeedbackWeak.textContent = weakText;

  quizFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// 「次へ」
function goNext() {
  if (!current || current.phase !== "result") return;

  const session = getSession();
  const finishedSet = session.index >= session.queue.length || session.index % SET_SIZE === 0;

  if (finishedSet) {
    showSetResult();
  } else {
    loadQuestion();
  }
}

// ============================================================
// セット結果
// ============================================================

function showSetResult() {
  const session = getSession();
  const info = SLOTS[activeSlot];

  const end = session.index;
  const start = Math.floor((end - 1) / SET_SIZE) * SET_SIZE;
  const entries = session.log.slice(start, end);
  const okCount = entries.filter((e) => e.ok).length;
  const setNo = start / SET_SIZE + 1;
  const setCount = Math.ceil(session.queue.length / SET_SIZE);
  const allDone = session.index >= session.queue.length;

  hideAllScreens();
  setResultScreen.hidden = false;

  setResultLabel.textContent = info.label + "(" + info.kind + ")　セット " + setNo + " / " + setCount;
  setResultTitle.textContent = allDone ? info.label + "の学習は完了！" : "セット完了";
  setResultScore.textContent = okCount + " / " + entries.length + " 問 正解";

  setResultList.innerHTML = "";
  entries.forEach((entry) => {
    const word = wordsById[entry.id];
    const li = document.createElement("li");

    const mark = document.createElement("span");
    mark.className = "result-mark " + (entry.ok ? "ok" : "ng");
    mark.textContent = entry.ok ? "⭕" : "❌";

    const w = document.createElement("span");
    w.className = "result-word";
    w.textContent = word.word;

    const ja = document.createElement("span");
    ja.className = "result-ja";
    ja.textContent = word.ja;

    li.appendChild(mark);
    li.appendChild(w);
    li.appendChild(ja);
    setResultList.appendChild(li);
  });

  setNextButton.hidden = allDone;
  current = null;
  window.scrollTo(0, 0);
}

// ============================================================
// イベント登録
// ============================================================

// 教科選択
document.querySelectorAll(".subject[data-subject]").forEach((button) => {
  button.addEventListener("click", () => {
    const subject = button.dataset.subject;

    if (courses[subject]) {
      showCourses(subject);
    } else {
      alert(subject + "を選択しました！");
    }
  });
});

// 教科選択に戻る
document.getElementById("back-button").addEventListener("click", showSubjects);

// 英語の学習メニュー
document.querySelectorAll("[data-menu]").forEach((button) => {
  button.addEventListener("click", () => {
    const menu = button.dataset.menu;

    if (menu === "単語帳") {
      showVocabulary(showLearningMenu);
    } else {
      showDetail(menu);
    }
  });
});

// 科目選択に戻る
document.getElementById("learning-back-button").addEventListener("click", () => {
  showCourses(selectedSubject);
});

// 学習メニューに戻る
document.getElementById("detail-back-button").addEventListener("click", showLearningMenu);

// 最初の画面から単語帳を開く
mainVocabularyButton.addEventListener("click", () => showVocabulary(showSubjects));

// 単語帳画面から戻る
vocabularyBackButton.addEventListener("click", () => vocabularyReturnTo());

// 単語帳を選択
document.querySelectorAll("[data-vocabulary]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.vocabulary === "ターゲット1900") {
      showTargetHome();
    } else {
      alert(button.dataset.vocabulary + "を選択しました！");
    }
  });
});

// ユーザー
switchUserButton.addEventListener("click", showUserScreen);
userBackButton.addEventListener("click", showSubjects);
userAddButton.addEventListener("click", addUser);
userNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.isComposing) {
    addUser();
  }
});

// ターゲット1900ホーム
targetBackButton.addEventListener("click", () => showVocabulary());
startQuizButton.addEventListener("click", startQuiz);

// 単語の状況: 数字のボタンから、その項目の一覧を開く
document.querySelectorAll(".stat[data-filter]").forEach((button) => {
  button.addEventListener("click", () => showWordStatus(button.dataset.filter));
});
openWordsButton.addEventListener("click", () => showWordStatus("all"));

// 単語の状況(一覧)
wordsBackButton.addEventListener("click", showTargetHome);
wordFilterBar.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    wordFilter = chip.dataset.filter;
    renderWordList();
  });
});

// テスト用
advanceDayButton.addEventListener("click", () => {
  userData.dayOffset = (userData.dayOffset || 0) + 1;
  saveUserData();
  renderTargetHome();
});

toggleSlotButton.addEventListener("click", () => {
  // 自動 → 午前 → 夕方 → 自動
  if (userData.testSlot === "am") {
    userData.testSlot = "pm";
  } else if (userData.testSlot === "pm") {
    userData.testSlot = null;
  } else {
    userData.testSlot = "am";
  }
  saveUserData();
  renderTargetHome();
});

resetTargetButton.addEventListener("click", () => {
  const ok = confirm("ターゲット1900の学習記録をリセットします。よろしいですか？");
  if (!ok) return;

  userData.target1900 = defaultTargetData();
  userData.dayOffset = 0;
  userData.testSlot = null;
  saveUserData();
  renderTargetHome();
});

// クイズ
quizQuitButton.addEventListener("click", showTargetHome);
quizSubmitButton.addEventListener("click", submitTyped);
quizUnknownButton.addEventListener("click", giveUp);
quizNextButton.addEventListener("click", goNext);

// セット結果
setNextButton.addEventListener("click", startQuiz);
setHomeButton.addEventListener("click", showTargetHome);

// Enterキー(入力中は「答える」、結果表示中は「次へ」)
document.addEventListener("keydown", (e) => {
  if (quizScreen.hidden || !current) return;
  if (e.key !== "Enter" || e.isComposing) return;
  if (e.target.tagName === "BUTTON") return;

  if (current.phase === "input") {
    e.preventDefault();
    submitTyped();
  } else if (current.phase === "result") {
    e.preventDefault();
    goNext();
  }
});

// ============================================================
// 起動
// ============================================================

function init() {
  users = readJSON(STORAGE_USERS_KEY, []);
  const savedUser = getCurrentUserName();

  if (savedUser && users.includes(savedUser)) {
    currentUser = savedUser;
    userData = loadUserData(currentUser);
    updateUserBar();
    showSubjects();
  } else {
    currentUser = null;
    userData = null;
    showUserScreen();
  }
}

init();
