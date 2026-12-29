// ============================================================
// StudyApp - app.js
// ============================================================

// ---------- 画面要素 ----------
const userScreen = document.getElementById("user-screen");
const subjectScreen = document.getElementById("subject-screen");
const courseScreen = document.getElementById("course-screen");
const learningScreen = document.getElementById("learning-screen");
const listScreen = document.getElementById("list-screen");
const detailScreen = document.getElementById("detail-screen");
const workbookScreen = document.getElementById("workbook-screen");
const reorderScreen = document.getElementById("reorder-screen");
const vocabularyScreen = document.getElementById("vocabulary-screen");
const targetScreen = document.getElementById("target-screen");
const wordsScreen = document.getElementById("words-screen");
const quizScreen = document.getElementById("quiz-screen");
const setResultScreen = document.getElementById("set-result-screen");

const courseTitle = document.getElementById("course-title");
const courseList = document.getElementById("course-list");

const learningTitle = document.getElementById("learning-title");
const learningSubjectLabel = document.getElementById("learning-subject-label");
const learningList = document.getElementById("learning-list");

const listLabel = document.getElementById("list-label");
const listTitle = document.getElementById("list-title");
const listItems = document.getElementById("list-items");
const listBackButton = document.getElementById("list-back-button");

const detailTitle = document.getElementById("detail-title");
const detailSubjectLabel = document.getElementById("detail-subject-label");
const detailDescription = document.getElementById("detail-description");
const detailBackButton = document.getElementById("detail-back-button");

const mainVocabularyButton = document.getElementById("main-vocabulary-button");
const vocabularyBackButton = document.getElementById("vocabulary-back-button");

// ワークブック(セクション一覧・苦手特訓)
const workbookBackButton = document.getElementById("workbook-back-button");
const workbookLabel = document.getElementById("workbook-label");
const workbookTitle = document.getElementById("workbook-title");
const workbookSummary = document.getElementById("workbook-summary");
const workbookSections = document.getElementById("workbook-sections");
const workbookTraining = document.getElementById("workbook-training");
const workbookTrainingText = document.getElementById("workbook-training-text");
const workbookTrainingButton = document.getElementById("workbook-training-button");

// 並べ替え問題
const reorderQuitButton = document.getElementById("reorder-quit-button");
const reorderProgressText = document.getElementById("reorder-progress-text");
const reorderProgressBar = document.getElementById("reorder-progress-bar");
const reorderJa = document.getElementById("reorder-ja");
const reorderLabel = document.getElementById("reorder-label");
const reorderAnswerBox = document.getElementById("reorder-answer");
const reorderHelp = document.getElementById("reorder-help");
const reorderHelpText = document.getElementById("reorder-help-text");
const reorderInputArea = document.getElementById("reorder-input-area");
const reorderPool = document.getElementById("reorder-pool");
const reorderMessage = document.getElementById("reorder-message");
const reorderCheckButton = document.getElementById("reorder-check-button");
const reorderClearButton = document.getElementById("reorder-clear-button");
const reorderGiveUpButton = document.getElementById("reorder-giveup-button");
const reorderFeedback = document.getElementById("reorder-feedback");
const reorderFeedbackTitle = document.getElementById("reorder-feedback-title");
const reorderFeedbackAnswer = document.getElementById("reorder-feedback-answer");
const reorderExplain = document.getElementById("reorder-explain");
const reorderExplainText = document.getElementById("reorder-explain-text");
const reorderExplainButton = document.getElementById("reorder-explain-button");
const reorderFeedbackWeak = document.getElementById("reorder-feedback-weak");
const reorderFeedbackNote = document.getElementById("reorder-feedback-note");
const reorderNextButton = document.getElementById("reorder-next-button");

// 物理プリント（数式入力・選択・作図の自己採点）
const physicsScreen = document.getElementById("physics-screen");
const physicsQuitButton = document.getElementById("physics-quit-button");
const physicsProgressText = document.getElementById("physics-progress-text");
const physicsProgressBar = document.getElementById("physics-progress-bar");
const physicsPromptLabel = document.getElementById("physics-prompt-label");
const physicsQuestion = document.getElementById("physics-question");
const physicsFigureNote = document.getElementById("physics-figure-note");
const physicsFigureCard = document.getElementById("physics-figure-card");
const physicsFigurePreview = document.getElementById("physics-figure-preview");
const physicsFigureModal = document.getElementById("physics-figure-modal");
const physicsFigureLarge = document.getElementById("physics-figure-large");
const physicsFigureCloseButton = document.getElementById("physics-figure-close");
const physicsUnit = document.getElementById("physics-unit");
const physicsInputArea = document.getElementById("physics-input-area");
const physicsAnswerInput = document.getElementById("physics-answer");
const physicsKeypad = document.getElementById("physics-keypad");
const physicsChoicesArea = document.getElementById("physics-choices-area");
const physicsChoices = document.getElementById("physics-choices");
const physicsManualArea = document.getElementById("physics-manual-area");
const physicsManualDoneButton = document.getElementById("physics-manual-done");
const physicsCheckChoiceButton = document.getElementById("physics-check-choice-button");
const physicsGiveupChoiceButton = document.getElementById("physics-giveup-choice-button");
const physicsChoiceMessage = document.getElementById("physics-choice-message");
const physicsManualShowAnswerButton = document.getElementById("physics-manual-show-answer");
const physicsMessage = document.getElementById("physics-message");
const physicsCheckButton = document.getElementById("physics-check-button");
const physicsClearButton = document.getElementById("physics-clear-button");
const physicsGiveupButton = document.getElementById("physics-giveup-button");
const physicsHelp = document.getElementById("physics-help");
const physicsHelpText = document.getElementById("physics-help-text");
const physicsFeedback = document.getElementById("physics-feedback");
const physicsFeedbackTitle = document.getElementById("physics-feedback-title");
const physicsFeedbackAnswer = document.getElementById("physics-feedback-answer");
const physicsExplain = document.getElementById("physics-explain");
const physicsExplainText = document.getElementById("physics-explain-text");
const physicsFeedbackWeak = document.getElementById("physics-feedback-weak");
const physicsFeedbackNote = document.getElementById("physics-feedback-note");
const physicsNextButton = document.getElementById("physics-next-button");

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
const targetBookTitle = document.getElementById("target-book-title");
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
const resetDayButton = document.getElementById("reset-day-button");

const toggleSlotButton = document.getElementById("toggle-slot-button");
const resetTargetButton = document.getElementById("reset-target-button");
const backDayButton = document.getElementById("back-day-button");
const startWeakTrainingButton = document.getElementById("start-weak-training-button");
const masteryEstimate = document.getElementById("mastery-estimate");
const customRangePanel = document.getElementById("custom-range-panel");
const customRangeRows = document.getElementById("custom-range-rows");
const customRangeAdd = document.getElementById("custom-range-add");
const customRangeStart = document.getElementById("custom-range-start");
const customRangeExit = document.getElementById("custom-range-exit");
const customRangeMessage = document.getElementById("custom-range-message");
const customRangeToggle = document.getElementById("custom-range-toggle");
const customDeadlineInput = document.getElementById("custom-deadline-input");
const deadlineSummary = document.getElementById("deadline-summary");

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
const quizMeaningLabel = document.getElementById("quiz-meaning-label");
const quizSentenceLabel = document.getElementById("quiz-sentence-label");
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

// ---------- 設定(単語帳) ----------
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
const WEAK_UP_PRACTICE_WRONG = 1;                // 同じ日の2回目以降に間違えたときに上がる苦手度
const WEAK_THRESHOLD = 4;                        // 「苦手」とみなす苦手度
const MASTERED_LEVEL = 4;                        // 「定着」とみなすレベル

// ---------- 設定(ワークブックの苦手度) ----------
const WB_WEAK_GIVEUP = 2;      // 「わからない」で答えを見たときに上がる苦手度
const WB_WEAK_ASSISTED = 1;    // ヒントを使った・やり直した(でも解けた)ときに上がる苦手度
const WB_WEAK_DOWN = 1;        // ヒントなし・1回目で正解したときに下がる苦手度
const WB_WEAK_MAX = 10;        // 苦手度の上限
const WB_WEAK_THRESHOLD = 1;   // この値以上の問題を「苦手」とする(苦手特訓の対象)
const WB_TRAINING_SIZE = 10;   // 苦手特訓1回の最大問題数

// ---------- 保存キー ----------
const STORAGE_USERS_KEY = "studyapp:users";
const STORAGE_CURRENT_KEY = "studyapp:currentUser";
const STORAGE_DATA_PREFIX = "studyapp:data:";

// ---------- 状態 ----------
let selectedSubject = "";
let selectedCourse = "";
let detailReturnTo = showLearningMenu;   // 詳細画面の「戻る」で戻る先
let workbookReturnTo = showLearningMenu; // ワークブック画面の「戻る」で戻る先
let activeWorkbookId = null;             // 開いているワークブック
let reorder = null;                      // 並べ替え問題の状態
let physicsQuiz = null;                  // 物理プリントの学習状態

let users = [];
let currentUser = null;
let userData = null;

let current = null;      // 出題中の問題の状態
let activeSlot = null;   // 出題中の時間帯("am" / "pm")
let wordFilter = "all";  // 単語一覧の絞り込み
let activeVocabularyBook = "target1900";
let activeVocabularyRange = "all"; // "all" / "test"
let targetReturnTo = showVocabulary;
let activeSessionOverride = null; // 苦手特訓用の一時セッション
let activeTargetTab = "today";   // 単語帳ホームで開いているタブ("today" / "status" / "test")

// 古文単語をTarget 1900と同じデータ形式へ変換し、同じ学習エンジンを使用する。
const KOBUN315_BOOK_WORDS = KOBUN315_WORDS.map((source, index) => ({
  id: index + 1,
  sourceId: source.id,
  word: source.word,
  ja: source.meaning,
  pos: "古文",
  ex: "",
  exJa: "",
  ref: ""
}));
const kobunWordsById = {};
KOBUN315_BOOK_WORDS.forEach((w) => { kobunWordsById[w.id] = w; });

function isKobunBook() {
  return activeVocabularyBook === "kobun315";
}
function activeBookData() {
  return isKobunBook() ? userData.kobun315 : userData.target1900;
}
// 期末のテスト範囲(41〜80番と290〜315番の66語)
function kobunTestRangeWords() {
  return KOBUN315_BOOK_WORDS.filter((w) =>
    (w.id >= 41 && w.id <= 80) || (w.id >= 290 && w.id <= 315)
  );
}
function activeBookWords() {
  if (activeVocabularyRange === "custom") {
    const all = isKobunBook() ? KOBUN315_BOOK_WORDS : TARGET1900_WORDS;
    return all.filter((w) => inRanges(w.id, activeBookData().ranges));
  }
  if (!isKobunBook()) return TARGET1900_WORDS;
  return activeVocabularyRange === "test" ? kobunTestRangeWords() : KOBUN315_BOOK_WORDS;
}
function activePlanKey() {
  if (activeVocabularyRange === "custom") return "customPlan";
  return isKobunBook() && activeVocabularyRange === "test" ? "testPlan" : "plan";
}
// テスト特化モードで期限があるときだけ、その日付を返す
function activeDeadline() {
  if (activeVocabularyRange !== "custom") return null;
  const d = activeBookData().deadline;
  return typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : null;
}
function activeBookWordsById() {
  return isKobunBook() ? kobunWordsById : wordsById;
}
// 画面タイトル・確認ダイアログに使う、いまの単語帳の名前
function activeBookTitle() {
  if (activeVocabularyRange === "custom") return (isKobunBook() ? "重要古文単語315" : "ターゲット1900") + "（テスト特化）";
  if (!isKobunBook()) return "ターゲット1900";
  return activeVocabularyRange === "test" ? "重要古文単語315（テスト範囲）" : "重要古文単語315";
}
// 一覧画面などから単語帳ホームへ戻るボタンの文言
function activeBookBackLabel() {
  if (activeVocabularyRange === "custom") return "← テスト特化に戻る";
  if (!isKobunBook()) return "← ターゲット1900に戻る";
  return activeVocabularyRange === "test" ? "← テスト範囲に戻る" : "← 重要古文単語315に戻る";
}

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
  "社会": ["地理", "歴史", "公民"],
  "副教科": ["家庭科", "保健"],
};

// 英語の科目ごとの学習メニュー
// children がある項目は、押すと一覧画面が開く。ない項目は、そのまま詳細画面が開く。
// workbook がある項目は、LogicAndExpression-workbook.js の問題(並べ替え)が開く。
// メニューを増やす・名前を変えるときは、ここを書き換えます。
const learningMenus = {
  "英語コミュニケーション": [
    {
      title: "教科書対策",
      sub: "Textbook Study",
      icon: "📚"
    },
    {
      // 最初の画面の単語帳(ターゲット1900)とは別のものです
      title: "単語帳",
      sub: "Vocabulary",
      icon: "📖",
      children: [
        { title: "テスト範囲", sub: "Test Range", icon: "📝" }
      ]
    }
  ],
  "論理・表現": [
    {
      title: "教科書・プリント",
      sub: "Textbook & Prints",
      icon: "📚",
      children: [
        { title: "Vision Quest WORKBOOK", icon: "📕", workbook: "vision-quest" },
        { title: "View Point Basic", icon: "📗" },
        { title: "期末対策プリント", icon: "🗒️" }
      ]
    }
  ],
  "古典": [
    {
      title: "単語帳",
      sub: "Vocabulary",
      icon: "📖",
      children: [
        {
          title: "テスト範囲",
          sub: "重要古文単語315（41〜80番・290〜315番）",
          icon: "📜",
          vocabulary: "kobun315-test"
        }
      ]
    }
  ],
  "物理": [
    {
      title: "プリント",
      sub: "Physics Prints",
      icon: "📝",
      children: [
        {
          title: "確認テスト15〜19",
          sub: "熱・仕事・波",
          icon: "📄",
          physicsWorkbook: "physics-prints"
        }
      ]
    }
  ],
  "数学A": [
    {
      title: "教科書・プリント",
      sub: "Textbook & Prints",
      icon: "📚",
      children: [
        { title: "3TRIAL", sub: "練習問題(基本・応用・発展)", icon: "📘", workbook: "math-a-practice" }
      ]
    }
  ],
  "数学C": [
    {
      title: "プリント",
      sub: "Math C Prints",
      icon: "📝",
      children: [
        {
          title: "期末対策プリント",
          sub: "ベクトル",
          icon: "📄",
          workbook: "math-prints"
        }
      ]
    }
  ],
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

function defaultKobunData() {
  return { version: KOBUN315_VERSION, words: {}, plan: null, testPlan: null };
}

// 以前の古文単語版で保存された記録もTarget 1900と同じ形式へ移行する。
function normalizeKobunData(source, dayOffset) {
  if (!source || typeof source !== "object") return defaultKobunData();

  const todayDate = new Date();
  todayDate.setDate(todayDate.getDate() + (dayOffset || 0));
  const today = formatDate(todayDate);
  const words = {};

  Object.entries(source.words || {}).forEach(([oldId, old]) => {
    const match = String(oldId).match(/^kobun-(\d{3})$/);
    const id = match ? Number(match[1]) : Number(oldId);
    if (!Number.isInteger(id) || id < 1 || id > KOBUN315_BOOK_WORDS.length || !old || typeof old !== "object") return;

    const remembered = Number(old.remembered || old.correct || 0);
    const seen = Number(old.seen || 0);
    const level = old.level === undefined
      ? Math.min(remembered, INTERVALS.length)
      : Math.max(0, Math.min(INTERVALS.length, Number(old.level) || 0));

    words[id] = {
      level,
      weak: Math.max(0, Math.min(MAX_WEAK, Number(old.weak) || 0)),
      correct: Number(old.correct === undefined ? remembered : old.correct) || 0,
      wrong: Number(old.wrong === undefined ? Math.max(0, seen - remembered) : old.wrong) || 0,
      due: typeof old.due === "string" ? old.due : today,
      last: typeof old.last === "string" ? old.last.slice(0, 10) : today,
      credit: typeof old.credit === "string" ? old.credit.slice(0, 10) : null,
      practice: Number(old.practice) || 0    
    };
  });

  let plan = null;
  if (source.plan && source.plan.sessions && (!source.plan.mode || source.plan.mode === "all")) {
    const sessions = {};
    ["am", "pm"].forEach((slot) => {
      const oldSession = source.plan.sessions[slot];
      if (!oldSession) {
        sessions[slot] = null;
        return;
      }
      const convertId = (value) => {
        const match = String(value).match(/^kobun-(\d{3})$/);
        const id = match ? Number(match[1]) : Number(value);
        return Number.isInteger(id) && id >= 1 && id <= KOBUN315_BOOK_WORDS.length ? id : null;
      };
      sessions[slot] = {
        ...oldSession,
        queue: (oldSession.queue || []).map(convertId).filter((id) => id !== null),
        log: (oldSession.log || []).map((entry) => {
          const id = convertId(entry.id);
          return id === null ? null : { ...entry, id };
        }).filter(Boolean)
      };
    });
    plan = { date: source.plan.date, sessions };
  }
  const testPlan = source.testPlan && source.testPlan.sessions ? source.testPlan : null;
  return {
    version: KOBUN315_VERSION, words, plan, testPlan,
    ranges: source.ranges || [], customPlan: source.customPlan || null,
    deadline: source.deadline || null
  };
}

function defaultUserData() {
  return {
    dayOffset: 0,
    testSlot: null, // テスト用: null(自動) / "am" / "pm"
    target1900: defaultTargetData(),
    kobun315: defaultKobunData(),
    workbook: {},   // ワークブックの記録(ワークブックごと)
    practice: defaultPractice()
  };
}

function loadUserData(name) {
  const data = readJSON(STORAGE_DATA_PREFIX + name, null);
  if (!data) return defaultUserData();

  const t = data.target1900 || {};
  const kobun315 = normalizeKobunData(data.kobun315, data.dayOffset || 0);

  // Target 1900の単語データが変わっても、独立した古文単語の記録は保持する。
  if (t.version !== TARGET1900_VERSION) {
    const fresh = defaultUserData();
    fresh.workbook = data.workbook || {};
    fresh.practice = defaultPractice(data.practice);
    fresh.kobun315 = kobun315;
    return fresh;
  }

  return {
    dayOffset: data.dayOffset || 0,
    testSlot: data.testSlot || null,
    target1900: {
      version: TARGET1900_VERSION,
      words: t.words || {},
      plan: t.plan || null,
      ranges: t.ranges || [],
      customPlan: t.customPlan || null,
      deadline: t.deadline || null
    },
    kobun315,
    workbook: data.workbook || {},
    practice: defaultPractice(data.practice)
  };
}

// 学習記録のリセット(アプリ内のボタンと、管理者画面で共通に使う)
//   book : "target1900" / "kobun315"
//   range: "all"(その単語帳ぜんぶ) / "test"(古文のテスト範囲66語だけ)
// 日付・時間帯のテスト設定は2つの単語帳で共有しているため、
// 両方の単語帳が空になったときだけ元に戻す(片方を消しただけで、もう片方の復習日がずれないように)。
function resetBookRecords(data, book, range) {
  if (range === "custom") {
    // テスト特化: 指定範囲の記録だけを消す
    const target = data[book];
    Object.keys(target.words).forEach((id) => {
      if (inRanges(Number(id), target.ranges)) delete target.words[id];
    });
    target.customPlan = null;
  } else if (book === "kobun315") {
    if (range === "test") {
      kobunTestRangeWords().forEach((word) => { delete data.kobun315.words[word.id]; });
      data.kobun315.testPlan = null;
    } else {
      data.kobun315 = defaultKobunData();
    }
  } else {
    data.target1900 = defaultTargetData();
  }

  const empty = Object.keys(data.target1900.words || {}).length === 0 &&
    Object.keys(data.kobun315.words || {}).length === 0;
  if (empty) {
    data.dayOffset = 0;
    data.testSlot = null;
  }
}

// ---------- テスト特化モード(番号の範囲指定) ----------
function inRanges(id, ranges) {
  return (ranges || []).some(([from, to]) => id >= from && id <= to);
}

// 入力欄の [開始, 終了] の文字列を範囲に変換する。両方空の行は無視する。
function parseRanges(pairs, max) {
  const ranges = [];
  for (const pair of pairs) {
    const [a, b] = pair.map((v) => String(v).trim());
    if (a === "" && b === "") continue;
    const from = Number(a);
    const to = Number(b);
    if (a === "" || b === "" || !Number.isInteger(from) || !Number.isInteger(to) ||
        from < 1 || to > max || from > to) {
      return { error: "範囲は 1～" + max + " の番号で、「開始 ≦ 終了」になるように入力してください。" };
    }
    ranges.push([from, to]);
  }
  return ranges.length ? { ranges } : { error: "範囲を1つ以上入力してください。" };
}

function addRangeRow(from, to) {
  const row = document.createElement("div");
  row.className = "button-row range-row";
  [from, to].forEach((value, i) => {
    const input = document.createElement("input");
    input.type = "number";
    input.className = "text-input";
    input.placeholder = i === 0 ? "何番から" : "何番まで";
    input.value = value === undefined ? "" : String(value);
    input.style.flex = "1";
    input.style.minWidth = "0";
    row.appendChild(input);
  });
  customRangeRows.appendChild(row);
}

function renderRangePanel() {
  customRangeToggle.hidden = activeVocabularyRange === "test";
  customRangeToggle.textContent =
    activeVocabularyRange === "custom" ? "📝 テスト特化モード(ON)" : "📝 テスト特化モード";
  customRangeExit.hidden = activeVocabularyRange !== "custom";
  customRangeMessage.textContent = "";
  customRangeRows.innerHTML = "";
  const saved = activeBookData().ranges || [];
  saved.forEach(([from, to]) => addRangeRow(from, to));
  for (let i = saved.length; i < 2; i++) addRangeRow();
  customDeadlineInput.value = activeBookData().deadline || "";
}

function startCustomRange() {
  const pairs = Array.from(customRangeRows.children).map((row) =>
    Array.from(row.children).map((input) => input.value)
  );
  const max = isKobunBook() ? KOBUN315_BOOK_WORDS.length : TARGET1900_WORDS.length;
  const result = parseRanges(pairs, max);
  if (result.error) {
    customRangeMessage.textContent = result.error;
    return;
  }
  const deadline = customDeadlineInput.value.trim() || null;
  if (deadline && !(deadline > todayString())) {
    customRangeMessage.textContent = "期限は明日以降の日付にしてください(空欄なら期限なし)。";
    return;
  }
  const book = activeBookData();
  const sameRanges = JSON.stringify(book.ranges) === JSON.stringify(result.ranges);
  if (!sameRanges || (book.deadline || null) !== deadline) {
    book.ranges = result.ranges;
    book.deadline = deadline;
    book.customPlan = null;
  }
  activeVocabularyRange = "custom";
  saveUserData();
  showTargetHome();
}

// 1語ぶんの学習記録を消して未学習に戻す(消せたら true)
function resetWordRecord(book, id) {
  if (!book || !book.words || !book.words[id]) return false;
  delete book.words[id];
  return true;
}

// テスト用に進めた日付を実際の日付に戻す。
// 進めた日に付いた記録は、間隔を保ったまま今日にずらす。ずらした語数を返す。
function rewindTestDate(data, realToday) {
  if (!data || !data.dayOffset) return 0;
  let shifted = 0;
  [data.target1900, data.kobun315, { words: data.practice && data.practice.items }].forEach((book) => {
    Object.values((book && book.words) || {}).forEach((s) => {
      if (typeof s.credit === "string" && s.credit > realToday) s.credit = realToday;
      if (typeof s.last !== "string" || typeof s.due !== "string" || s.last <= realToday) return;
      const shift = diffDays(realToday, s.last);
      s.last = realToday;
      s.due = addDays(s.due, -shift);
      shifted += 1;
    });
  });
  data.dayOffset = 0;
  if (data.practice) data.practice.plan = null;
  return shifted;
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

// テスト用: 日付を1日戻す。その日に学習した記録も1日ずらす(間隔は保つ)
function shiftRecordsBack(words, day) {
  Object.keys(words || {}).forEach((id) => {
    const s = words[id];
    if (s && s.credit === day) s.credit = addDays(s.credit, -1);
    if (s && s.last === day && s.due) {
      s.last = addDays(s.last, -1);
      s.due = addDays(s.due, -1);
    }
  });
}

function stepBackOneDay() {
  if (!userData || (userData.dayOffset || 0) <= 0) return false;
  const day = todayString();
  shiftRecordsBack(userData.target1900.words, day);
  if (userData.kobun315) {
    shiftRecordsBack(userData.kobun315.words, day);
    userData.kobun315.plan = null;
    userData.kobun315.testPlan = null;
    userData.kobun315.customPlan = null;
  }
  shiftRecordsBack(userData.practice.items, day);
  userData.practice.plan = null;
  userData.dayOffset -= 1;
  userData.target1900.plan = null;
  userData.target1900.customPlan = null;
  saveUserData();
  return true;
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
  listScreen.hidden = true;
  detailScreen.hidden = true;
  workbookScreen.hidden = true;
  reorderScreen.hidden = true;
  physicsScreen.hidden = true;
  vocabularyScreen.hidden = true;
  targetScreen.hidden = true;
  wordsScreen.hidden = true;
  quizScreen.hidden = true;
  setResultScreen.hidden = true;
}

// メニュー用のカードボタンを作る(sub は省略できる)
function createMenuCard(title, sub, icon, onClick) {
  const button = document.createElement("button");
  button.className = "subject";

  const iconSpan = document.createElement("span");
  iconSpan.className = "subject-icon";
  iconSpan.textContent = icon;
  button.appendChild(iconSpan);

  const titleSpan = document.createElement("span");
  titleSpan.textContent = title;
  button.appendChild(titleSpan);

  if (sub) {
    const small = document.createElement("small");
    small.textContent = sub;
    button.appendChild(small);
  }

  button.addEventListener("click", onClick);
  return button;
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
    const card = createMenuCard(course, subject, "📘", () => {
      selectedCourse = course;

      if (subject === "英語" || (subject === "理科" && course === "物理") ||
         (subject === "国語" && course === "古典")||(subject === "数学" && course === "数学C")||(subject === "数学" && course === "数学A")) {
        showLearningMenu();
      } else {
        alert(subject + "・" + course + "を選択しました！");
      }
    });

    courseList.appendChild(card);
  });

  window.scrollTo(0, 0);
}

// 英語の学習メニュー(科目ごとに learningMenus から作る)
function showLearningMenu() {
  hideAllScreens();
  learningScreen.hidden = false;

  learningSubjectLabel.textContent = selectedSubject;
  learningTitle.textContent = selectedCourse;
  learningList.innerHTML = "";

  const menus = learningMenus[selectedCourse] || [];
  menus.forEach((item) => {
    const card = createMenuCard(item.title, item.sub, item.icon, () => openMenuItem(item));
    learningList.appendChild(card);
  });

  window.scrollTo(0, 0);
}

// 学習メニューの項目を開く
function openMenuItem(item) {
  if (item.children) {
    showList(item);
  } else {
    showDetail(item.title, [selectedCourse], showLearningMenu, "学習メニュー");
  }
}

// 一覧画面(単語帳のカテゴリ、教科書・プリントの一覧など)
function showList(parent) {
  hideAllScreens();
  listScreen.hidden = false;

  listLabel.textContent = selectedCourse;
  listTitle.textContent = parent.title;
  listItems.innerHTML = "";

  parent.children.forEach((child) => {
    const card = createMenuCard(child.title, child.sub, child.icon, () => {
      if (child.vocabulary === "kobun315-test") {
        activeVocabularyBook = "kobun315";
        activeVocabularyRange = "test";
        activeTargetTab = "today";
        targetReturnTo = () => showList(parent);
        showTargetHome();
      } else if (child.workbook || child.physicsWorkbook) {
        // ワークブック（英語の並べ替え / 物理の数式入力）
        showWorkbook(
          child.workbook || child.physicsWorkbook,
          [selectedCourse, parent.title],
          parent.title,
          () => showList(parent)
        );
      } else {
        showDetail(
          child.title,
          [selectedCourse, parent.title],
          () => showList(parent),
          parent.title
        );
      }
    });
    listItems.appendChild(card);
  });

  window.scrollTo(0, 0);
}

// 詳細画面
// trail: 上に表示する道筋 / returnTo: 戻る先の関数 / returnLabel: 戻るボタンの名前
function showDetail(title, trail, returnTo, returnLabel) {
  hideAllScreens();
  detailScreen.hidden = false;

  detailReturnTo = returnTo;
  detailBackButton.textContent = "← " + returnLabel + "に戻る";

  detailSubjectLabel.textContent = trail.join(" ＞ ");
  detailTitle.textContent = title;
  detailDescription.textContent = title;

  window.scrollTo(0, 0);
}

// 単語帳一覧画面(最初の画面の単語帳。ターゲット1900はここから開く)
function showVocabulary() {
  activeTargetTab = "today";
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
// 忘却曲線と苦手度(単語帳)
// ============================================================

// 苦手特訓中か(特訓は「練習」であり、成績にはあまり数えない)
function isWeakTraining() {
  return !!(activeSessionOverride && activeSessionOverride.slot === "weak");
}

// 結果を単語の記録に反映する
// success: 最初の回答で正解できたか
//   ・1語につき、成績として認めるのは1日1回(s.credit に日付を記録)
//   ・苦手特訓で、復習日が来ていない単語に正解しても、level・weak・復習日は変えない
//   ・間違いは、苦手特訓でも反映する(忘れかけている証拠なので)
function scheduleResult(known, success, today, weakTraining) {
  const s = known ? Object.assign({}, known) : {
    level: 0,   // 連続正解の回数(復習間隔の段階)
    weak: 0,    // 苦手度
    correct: 0,
    wrong: 0,
    due: today,
    last: today,
    credit: null, // 最後に成績として認めた日
    practice: 0   // 練習として正解した回数
  };

  const before = s.weak;
  // 古い記録には credit がないので、最後に答えた日を代わりに使う
  const creditedToday = !!known && (s.credit || s.last) === today;
  const isDue = !known || s.due <= today;
  const practiceOnly = creditedToday || (weakTraining && !isDue);

  // 練習としての正解: 記録は変えない
  if (practiceOnly && success) {
    s.practice = (s.practice || 0) + 1;
    return {
      record: s,
      before: before,
      after: s.weak,
      days: Math.max(1, diffDays(today, s.due)),
      practice: true
    };
  }

  // 同じ日の2回目以降の間違い: 軽く反映して、復習を翌日に引き戻す
  //   (復習日前の単語を特訓で初めて間違えた場合は、ここに入れず、下で通常の不正解として扱う)
  if (creditedToday && !success) {
    s.wrong += 1;
    s.weak = Math.min(MAX_WEAK, s.weak + WEAK_UP_PRACTICE_WRONG);
    const tomorrow = addDays(today, 1);
    if (s.due > tomorrow) s.due = tomorrow;
    s.last = today;
    return { record: s, before: before, after: s.weak, days: 1, practice: true };
  }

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
  s.credit = today;

  return { record: s, before: before, after: s.weak, days: days, practice: false };
}

function applyResult(id, success) {
  const t = activeBookData();
  const result = scheduleResult(t.words[id], success, todayString(), isWeakTraining());
  t.words[id] = result.record;
  return result;
}

// 4択でも間違えたときに、苦手度をさらに上げる(新しい苦手度を返す)
function bumpWeak(id, amount) {
  const s = activeBookData().words[id];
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
// records: 学習記録 / allIds: 対象の単語id(本の順)
function composeSession(records, allIds, slot, today, deadline) {  // 復習が必要な単語
  const dueIds = dueOrder(allIds.filter((id) => records[id] && records[id].due <= today), records);

  // まだ学習していない単語(本の順番どおり)
  const newIds = allIds.filter((id) => !records[id]);

  const backlog = dueIds.length;
  let reviews = [];
  let news = [];

  if (slot === "am") {
    // 午前: 復習だけ。苦手度が高いものから最大30問
    reviews = dueIds.slice(0, DAILY_MAX);
  } else {
    // 夕方: 新単語。数は、残っている復習待ちの数に応じて調整する
    let newCount = Math.min(newIds.length, newTargetFor(backlog));
    if (deadline && deadline >= today) {
      const plan = deadlinePlan(today, deadline, newIds.length);
      const quota = plan.perDay === null ? DAILY_MAX : plan.perDay;
      newCount = Math.min(newIds.length, DAILY_MAX, Math.max(newCount, quota));
    }
    news = newIds.slice(0, newCount);

    // 新単語を出せない日(復習が多すぎる日・単語を学び終えた日)は復習にあてる
    if (news.length === 0) {
      reviews = dueIds.slice(0, DAILY_MAX);
    }
  }

  return {
    slot: slot,
    queue: reviews.concat(news), // 復習は dueOrder の順、新単語は本の順番
    index: 0,
    log: [],
    reviewCount: reviews.length,
    newCount: news.length,
    backlog: backlog              // 作成時点の復習待ちの数
  };
}

// 復習の優先順: 苦手度が高い順 → 復習日が古い順 → 定着の段階が低い順。全部同じならランダム。
// この順番だと、定着までの日数がランダムに左右されず、画面の見積もりと一致します。
function dueOrder(ids, records) {
  return shuffle(ids).sort((a, b) =>
    records[b].weak - records[a].weak ||
    records[a].due.localeCompare(records[b].due) ||
    records[a].level - records[b].level
  );
}

function buildSession(slot) {
  const allIds = activeBookWords().map((w) => w.id);
  return composeSession(activeBookData().words, allIds, slot, todayString(), activeDeadline());}

// 今日の計画(日付が変わったら作り直す)
function ensureDay() {
  const t = activeBookData();
  const key = activePlanKey();
  const today = todayString();

  if (!t[key] || t[key].date !== today || !t[key].sessions) {
    t[key] = { date: today, sessions: { am: null, pm: null } };
    saveUserData();
  }
  return t[key];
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
  if (activeSessionOverride) return activeSessionOverride;
  return ensureDay().sessions[activeSlot];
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
const targetTabButtons = document.querySelectorAll("#target-tabs .tab");
const TARGET_TAB_PANELS = { today: "tab-today", status: "tab-status", test: "tab-test" };

function showTargetTab(name) {
  if (!TARGET_TAB_PANELS[name]) name = "today";
  activeTargetTab = name;
  targetTabButtons.forEach((button) => {
    const on = button.dataset.tab === name;
    button.classList.toggle("active", on);
    button.setAttribute("aria-selected", on ? "true" : "false");
  });
  Object.keys(TARGET_TAB_PANELS).forEach((key) => {
    document.getElementById(TARGET_TAB_PANELS[key]).hidden = key !== name;
  });
}

targetTabButtons.forEach((button) => {
  button.addEventListener("click", () => showTargetTab(button.dataset.tab));
});
customRangeToggle.addEventListener("click", () => {
  customRangePanel.hidden = !customRangePanel.hidden;
  if (!customRangePanel.hidden) customRangePanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

function showTargetHome() {
  activeSessionOverride = null;
  targetBackButton.textContent = activeVocabularyRange === "test"
    ? "← テスト範囲に戻る"
    : "← 単語帳に戻る";
  hideAllScreens();
  targetScreen.hidden = false;
  showTargetTab(activeTargetTab);
  customRangePanel.hidden = true;
  renderRangePanel();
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
  const t = activeBookData();
  const bookWords = activeBookWords();
  targetBookTitle.textContent = activeBookTitle();
  const plan = ensureDay();
  const today = todayString();
  const slot = currentSlot();

  let dateText = "今日: " + today;
  if (userData.dayOffset > 0) {
    dateText += "(テスト: +" + userData.dayOffset + "日)";
  }
  targetDateLabel.textContent = activeVocabularyRange === "test"
    ? "国語 ＞ 古典 ＞ 単語帳 ＞ テスト範囲　／　" + dateText
    : dateText;
  if (activeVocabularyRange === "custom") {
    targetDateLabel.textContent = "範囲: " + t.ranges.map(([a, b]) => a + "～" + b + "番").join("、") +
      "（" + bookWords.length + "語）　／　" + dateText;
  }
  toggleSlotButton.textContent = "時間帯: " + testSlotLabel();
  resetDayButton.disabled = !userData.dayOffset;
  backDayButton.disabled = !userData.dayOffset;
  resetDayButton.textContent = userData.dayOffset
    ? "日付を元に戻す(+" + userData.dayOffset + "日)"
    : "日付を元に戻す";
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
        if (activeDeadline() && session.newCount > newTargetFor(session.backlog)) {
          detail += " 期限に間に合わせるため、新単語を多めにしています。";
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

  // 単語の状況（テスト範囲では、その範囲に含まれる単語だけを集計）
  const activeIds = new Set(bookWords.map((w) => String(w.id)));
  const ids = Object.keys(t.words).filter((id) => activeIds.has(String(id)));
  const weakIds = bookWords
    .filter((w) => t.words[w.id] && t.words[w.id].weak >= WEAK_THRESHOLD)
    .sort((a, b) => t.words[b.id].weak - t.words[a.id].weak)
    .map((w) => w.id);
  statLearned.textContent = ids.length + " / " + bookWords.length;
  statMastered.textContent = ids.filter((id) => t.words[id].level >= MASTERED_LEVEL).length;
  statWeak.textContent = weakIds.length;
  statDue.textContent = ids.filter((id) => t.words[id].due <= today).length;
  startWeakTrainingButton.disabled = weakIds.length === 0;
  startWeakTrainingButton.textContent = weakIds.length
    ? "苦手特訓を始める（" + weakIds.length + "語）"
    : "苦手特訓（対象の単語はありません）";

  renderMasteryEstimate();
}

// 全部定着するまでの最短日数
function renderMasteryEstimate() {
  const t = activeBookData();
  const today = todayString();
  const plan = t[activePlanKey()];
  const ids = activeBookWords().map((w) => w.id);
  const options = {
    records: t.words,
    ids: ids,
    today: today,
    sessions: plan && plan.date === today ? plan.sessions : null,
    amAvailable: isMorningStillAvailable(userData.testSlot, new Date().getHours())
  };
  const allMastered = ids.every((id) => t.words[id] && t.words[id].level >= MASTERED_LEVEL);
  const scope = activeVocabularyRange === "all" ? "全" : "選んだ範囲の";
  const deadline = activeDeadline();
  const days = estimateMasteryDays(Object.assign({}, options, { deadline }));
  masteryEstimate.textContent = masteryText(scope + ids.length + "語", days, today, allMastered);
  deadlineSummary.textContent = deadline ? deadlineText(deadline, today, days, allMastered) : "";
}

// ============================================================
// 単語の状況(一覧)
// ============================================================

// 単語ひとつぶんの状況
function statusOf(id, today) {
  const s = activeBookData().words[id];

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
  activeTargetTab = "status";
  wordFilter = filter || "all";
  wordsBackButton.textContent = activeBookBackLabel();

  hideAllScreens();
  wordsScreen.hidden = false;
  renderWordList();
  window.scrollTo(0, 0);
}

function resetOneWord(w) {
  const ok = confirm("「" + w.word + "」の学習記録をリセットして、未学習に戻します。よろしいですか？");
  if (!ok) return;
  if (resetWordRecord(activeBookData(), w.id)) {
    saveUserData();
    renderWordList();
  }
}

function renderWordList() {
  const today = todayString();

  const rows = activeBookWords().map((w) => ({ word: w, st: statusOf(w.id, today) }));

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
      const resetButton = document.createElement("button");
      resetButton.className = "word-reset-button";
      resetButton.textContent = "リセット";
      resetButton.title = "この単語の学習記録をリセット";
      resetButton.addEventListener("click", () => resetOneWord(w));
      li.appendChild(resetButton);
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

function startWeakTraining() {
  const t = activeBookData();
  const queue = activeBookWords()
    .filter((word) => t.words[word.id] && t.words[word.id].weak >= WEAK_THRESHOLD)
    .sort((a, b) => t.words[b.id].weak - t.words[a.id].weak || a.id - b.id)
    .slice(0, DAILY_MAX)
    .map((word) => word.id);

  if (queue.length === 0) {
    alert("苦手特訓の対象となる単語はありません。");
    return;
  }

  activeSlot = currentSlot() || "am";
  activeSessionOverride = {
    slot: "weak",
    queue,
    index: 0,
    log: [],
    reviewCount: queue.length,
    newCount: 0,
    backlog: queue.length
  };
  startQuiz();
}

function startQuiz() {
  activeTargetTab = "today";
  let session;
  if (activeSessionOverride) {
    session = activeSessionOverride;
  } else {
    const slot = currentSlot();
    if (!slot) {
      alert("いまは学習時間外です。次の学習は " + nextSlotText() + " です。");
      showTargetHome();
      return;
    }
    activeSlot = slot;
    session = ensureSession(slot);
  }

  if (!session || session.index >= session.queue.length) {
    showTargetHome();
    return;
  }

  hideAllScreens();
  quizScreen.hidden = false;
  loadQuestion();
  window.scrollTo(0, 0);
}

function loadQuestion() {
  const t = activeBookData();
  const session = getSession();
  const id = session.queue[session.index];
  const word = activeBookWordsById()[id];
  const info = SLOTS[activeSlot];

  const setIndex = Math.floor(session.index / SET_SIZE);
  const setStart = setIndex * SET_SIZE;
  const setLen = Math.min(SET_SIZE, session.queue.length - setStart);
  const posInSet = session.index - setStart;

  current = {
    word: word,
    isNew: !t.words[id],
    phase: isKobunBook() ? "choice" : "input", // input → choice → result
    firstTryOk: null,
    choiceWrong: false,
    weakBefore: 0,
    weakAfter: 0,
    days: 1
  };

  quizProgressText.textContent =
    (activeSessionOverride ? "苦手特訓　" : info.label + "(" + info.kind + ")　") +
    "セット " + (setIndex + 1) + " / " + Math.ceil(session.queue.length / SET_SIZE) +
    "　" + (posInSet + 1) + " / " + setLen + " 問";
  quizProgressBar.style.width = (posInSet / setLen * 100) + "%";

  quizBadge.textContent = current.isNew ? "NEW" : "復習";
  quizBadge.className = "badge " + (current.isNew ? "badge-new" : "badge-review");

  quizFeedback.hidden = true;
  quizMeaningLabel.textContent = isKobunBook() ? "古文単語" : "日本語の意味";
  // 古文には例文データがないが、Targetと同じ領域・高さを保つ。
  quizSentenceLabel.hidden = false;
  quizSentence.hidden = false;
  quizFeedbackSentence.hidden = false;
  quizFeedbackSentenceJa.hidden = false;

  if (isKobunBook()) {
    quizMeaning.textContent = word.word;
    quizSentence.textContent = "例文データはありません。";
    quizInputArea.hidden = true;
    quizChoiceArea.hidden = true;
    showChoices("意味を選択してください。");
  } else {
    // 意味の欄に単語そのものが含まれているときは伏字にする
    quizMeaning.textContent = "【" + word.pos + "】" + maskMeaning(word);

    // 頭文字だけを見せる
    const initial = word.word.charAt(0);
    renderSentence(quizSentence, word.ex, initial + " ＿＿＿＿", false);

    quizInput.value = "";
    quizInput.placeholder = "「" + initial + "」で始まる英単語";

    quizInputArea.hidden = false;
    quizChoiceArea.hidden = true;
    quizInput.focus();
  }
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
  current.practice = !!result.practice;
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
  if (isKobunBook()) {
    const correct = word.ja;
    const uniqueMeanings = Array.from(new Set(
      KOBUN315_BOOK_WORDS.map((w) => w.ja.trim()).filter((meaning) => meaning && meaning !== correct)
    ));
    const distractors = shuffle(uniqueMeanings).slice(0, 3);
    return shuffle([correct].concat(distractors));
  }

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

  const correctWord = isKobunBook() ? current.word.ja : current.word.word;
  const isCorrect = pickedWord === correctWord;

  quizChoices.querySelectorAll(".choice-button").forEach((button) => {
    button.disabled = true;
    if (button.dataset.word === correctWord) {
      button.classList.add("correct");
    } else if (button.dataset.word === pickedWord) {
      button.classList.add("wrong");
    }
  });

  if (isKobunBook()) {
    // 古文は4択が最初の回答。Targetと同じ復習記録関数を一度だけ呼び出す。
    recordResult(isCorrect);
    current.phase = "result";
    showFeedback(isCorrect, true);
    return;
  }

  // Target 1900は入力回答の後の4択でも間違えた場合、苦手度をさらに上げる。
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
  quizFeedbackSentence.hidden = false;
  quizFeedbackSentenceJa.hidden = false;

  // 古文は4択が最初の回答なので、正解ならTargetの入力正解と同じ「正解！」を出す。
  const answeredFirstTry = !fromChoice || (isKobunBook() && current.firstTryOk);
  if (answeredFirstTry && isCorrect) {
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

  if (isKobunBook()) {
    quizFeedbackSentence.textContent = "例文データはありません。";
    quizFeedbackSentenceJa.textContent = "—";
  } else {
    renderSentence(quizFeedbackSentence, word.ex, word.word, true);
    quizFeedbackSentenceJa.textContent = word.exJa;
  }

  const next = current.days === 1 ? "明日" : current.days + "日後";
  let weakText = "苦手度 " + current.weakBefore + " → " + current.weakAfter + "　次に出る日: " + next;
  if (current.choiceWrong) {
    weakText += "(4択でも間違えたため、苦手度がさらに上がりました)";
  } else if (!current.firstTryOk) {
    weakText += "(最初の回答でできなかったため、復習します)";
  }
  if (current.practice && current.firstTryOk) {
    weakText = "練習として記録しました(復習日は変わりません)。次に出る日: " + next +
      "。その日に思い出せると、定着に進みます。";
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
  const resultLabel = activeSessionOverride ? "苦手特訓" : info.label + "(" + info.kind + ")";

  const end = session.index;
  const start = Math.floor((end - 1) / SET_SIZE) * SET_SIZE;
  const entries = session.log.slice(start, end);
  const okCount = entries.filter((e) => e.ok).length;
  const setNo = start / SET_SIZE + 1;
  const setCount = Math.ceil(session.queue.length / SET_SIZE);
  const allDone = session.index >= session.queue.length;

  hideAllScreens();
  setResultScreen.hidden = false;

  setResultLabel.textContent = resultLabel + "　セット " + setNo + " / " + setCount;
  setResultTitle.textContent = allDone
    ? (activeSessionOverride ? "苦手特訓完了！" : info.label + "の学習は完了！")
    : "セット完了";
  setNextButton.textContent = activeSessionOverride ? "苦手特訓を続ける" : "次のセットへ";
  setResultScore.textContent = okCount + " / " + entries.length + " 問 正解";

  setResultList.innerHTML = "";
  entries.forEach((entry) => {
    const word = activeBookWordsById()[entry.id];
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
// ワークブック(並べ替え問題)
// ============================================================

// ワークブックの学習記録(ユーザーごと)
// items[問題id] = {
//   done: 終えたか, firstTry: ヒントなしで1回目に正解したか, tries: 答えた回数,
//   weak: 苦手度, hintUsed: ヒントを使ったか, gaveUp: 答えを見たか
// }
function getWorkbookRecord(wbId) {
  if (!userData.workbook) {
    userData.workbook = {};
  }
  if (!userData.workbook[wbId]) {
    userData.workbook[wbId] = { items: {} };
  }
  return userData.workbook[wbId];
}

// セクションの問題(idがなければ「セクションid-番号」を付ける)
function sectionProblems(section) {
  return section.problems.map((p, i) =>
    Object.assign({}, p, {
      pid: p.id || section.id + "-" + (i + 1),
      sectionId: section.id,
      sectionTitle: section.title
    })
  );
}

function isProblemDone(rec, pid) {
  return !!(rec.items[pid] && rec.items[pid].done);
}

function weakOfItem(item) {
  return item && item.weak ? item.weak : 0;
}

function isWeakItem(item) {
  return !!(item && item.done && weakOfItem(item) >= WB_WEAK_THRESHOLD);
}

// ワークブック全体の「苦手な問題」
function collectWeakProblems() {
  const wb = WORKBOOKS[activeWorkbookId];
  const rec = getWorkbookRecord(activeWorkbookId);
  const list = [];

  wb.sections.forEach((section) => {
    sectionProblems(section).forEach((p) => {
      if (isWeakItem(rec.items[p.pid])) {
        list.push(p);
      }
    });
  });

  return list;
}

// セクション一覧画面
// trail: 上に表示する道筋 / returnLabel: 戻るボタンの名前 / returnTo: 戻る先の関数
function showWorkbook(wbId, trail, returnLabel, returnTo) {
  activeWorkbookId = wbId;

  if (returnTo) {
    workbookReturnTo = returnTo;
    workbookBackButton.textContent = "← " + returnLabel + "に戻る";
    workbookLabel.textContent = trail.join(" ＞ ");
  }

  hideAllScreens();
  workbookScreen.hidden = false;
  renderWorkbook();
  window.scrollTo(0, 0);
}

function renderWorkbook() {
  const wb = WORKBOOKS[activeWorkbookId];
  const rec = getWorkbookRecord(activeWorkbookId);

  renderPracticePanel();
  workbookTitle.textContent = wb.title;
  workbookSections.innerHTML = "";

  let total = 0;
  let done = 0;

  wb.sections.forEach((section) => {
    const problems = sectionProblems(section);
    const doneCount = problems.filter((p) => isProblemDone(rec, p.pid)).length;
    const weakCount = problems.filter((p) => isWeakItem(rec.items[p.pid])).length;

    total += problems.length;
    done += doneCount;

    let sub = doneCount + " / " + problems.length + " 問 完了";
    if (weakCount > 0) {
      sub += "　🔥 苦手 " + weakCount;
    }

    const card = createMenuCard(section.title, sub, "📖", () => {
      if (WORKBOOKS[activeWorkbookId].answerMode === "physics") {
        startPhysics(section.id);
      } else {
        startReorder(section.id);
      }
    });
    workbookSections.appendChild(card);
  });

  if (total === 0) {
    workbookSummary.textContent = "問題はまだ登録されていません。";
  } else {
    workbookSummary.textContent = "全 " + total + " 問のうち、" + done + " 問が完了しています。";
  }

  // 苦手特訓
  const weakList = collectWeakProblems();
  workbookTraining.hidden = total === 0;

  if (weakList.length === 0) {
    workbookTrainingText.textContent =
      "苦手な問題はまだありません。「わからない」を押した問題や、ヒントが必要だった問題、" +
      "何度も間違えた問題が、ここに集まります。";
    workbookTrainingButton.textContent = "苦手特訓を始める";
    workbookTrainingButton.disabled = true;
  } else {
    const n = Math.min(weakList.length, WB_TRAINING_SIZE);
    workbookTrainingText.textContent =
      "苦手な問題が " + weakList.length + " 問あります。苦手度の高い順に、1回で最大 " +
      WB_TRAINING_SIZE + " 問ずつ出題します。ヒントなしで1回で正解すると、苦手度が下がります。";
    workbookTrainingButton.textContent = "苦手特訓を始める(" + n + "問)";
    workbookTrainingButton.disabled = false;
  }
}

// セクションを始める(終えていない最初の問題から。全部終えていれば最初から)
function startReorder(sectionId) {
  const wb = WORKBOOKS[activeWorkbookId];
  const section = wb.sections.find((s) => s.id === sectionId);
  if (!section) return;

  const problems = sectionProblems(section);
  if (problems.length === 0) return;

  const rec = getWorkbookRecord(activeWorkbookId);
  let start = problems.findIndex((p) => !isProblemDone(rec, p.pid));
  if (start < 0) start = 0;

  beginReorder(problems, section.title, "section", start);
}

// 苦手特訓を始める(苦手度の高い順に、最大 WB_TRAINING_SIZE 問)
function startTraining() {
  const weakList = collectWeakProblems();
  if (weakList.length === 0) return;

  if (WORKBOOKS[activeWorkbookId].answerMode === "physics") {
    const physicsRec = getWorkbookRecord(activeWorkbookId);
    const physicsSorted = shuffle(weakList).sort(
      (a, b) => weakOfItem(physicsRec.items[b.pid]) - weakOfItem(physicsRec.items[a.pid])
    );
    beginPhysics(physicsSorted.slice(0, WB_TRAINING_SIZE), "苦手特訓", "training", 0);
    return;
  }

  const rec = getWorkbookRecord(activeWorkbookId);
  const sorted = shuffle(weakList).sort(
    (a, b) => weakOfItem(rec.items[b.pid]) - weakOfItem(rec.items[a.pid])
  );

  beginReorder(sorted.slice(0, WB_TRAINING_SIZE), "苦手特訓", "training", 0);
}

// 並べ替え問題を始める
// mode: "section"(セクション) / "training"(苦手特訓)
function beginReorder(problems, title, mode, startIndex) {
  reorder = {
    title: title,
    mode: mode,
    problems: problems,
    index: startIndex,
    firstTryCount: 0,   // 今回解いた中で、ヒントなし・1回目で正解した数
    answeredCount: 0,   // 今回解き終えた問題の数
    clearedCount: 0,    // 今回、苦手を克服した問題の数
    chips: [],          // 並べ替える語句(シャッフル済み)
    selected: [],       // 答えとして並べた語句のid
    attempts: 0,
    hintShown: false,
    hintUsed: false,
    phase: "answer"     // answer → result
  };

  hideAllScreens();
  reorderScreen.hidden = false;
  loadReorder();
  window.scrollTo(0, 0);
}

function loadReorder() {
  const p = reorder.problems[reorder.index];
  const total = reorder.problems.length;

  // 語句は words があればそれを、なければ answer をスペースで区切って使う
  const tokens = p.words ? p.words.slice() : p.answer.trim().split(/\s+/);
  const chips = tokens.map((text, i) => ({ id: i, text: text }));

  // 正解と同じ並びで出ないようにシャッフルする
  let order = shuffle(chips);
  for (let k = 0; k < 10 && chips.length > 1 && order.every((c, i) => c.id === i); k++) {
    order = shuffle(chips);
  }

  reorder.chips = order;
  reorder.selected = [];
  reorder.attempts = 0;
  reorder.hintShown = false;
  reorder.hintUsed = false;
  reorder.phase = "answer";

  reorderProgressText.textContent =
    reorder.title + "　" + (reorder.index + 1) + " / " + total + " 問";
  reorderProgressBar.style.width = (reorder.index / total * 100) + "%";

  reorderJa.textContent = p.ja;

  // ワークブックのどの問題か(苦手特訓では、どのセクションかも)
  const labelParts = [];
  if (reorder.mode === "training" && p.sectionTitle) labelParts.push(p.sectionTitle);
  if (p.label) labelParts.push(p.label);

  if (labelParts.length > 0) {
    reorderLabel.textContent = labelParts.join(" ・ ");
    reorderLabel.hidden = false;
  } else {
    reorderLabel.hidden = true;
  }

  reorderMessage.textContent = "";
  reorderAnswerBox.className = "reorder-answer";
  reorderHelp.hidden = true;
  reorderGiveUpButton.textContent = "わからない";
  reorderInputArea.hidden = false;
  reorderFeedback.hidden = true;
  reorderExplain.hidden = true;
  reorderExplainButton.hidden = true;

  renderReorder();
}

function chipTextById(id) {
  const chip = reorder.chips.find((c) => c.id === id);
  return chip ? chip.text : "";
}

// 並べた語句と、残りの語句を描画する
function renderReorder() {
  const locked = reorder.phase !== "answer";

  reorderAnswerBox.innerHTML = "";
  reorderAnswerBox.classList.toggle("has-chips", reorder.selected.length > 0);

  if (reorder.selected.length === 0) {
    const placeholder = document.createElement("span");
    placeholder.className = "reorder-placeholder";
    placeholder.textContent = "下の語句をタップして並べます";
    reorderAnswerBox.appendChild(placeholder);
  }

  reorder.selected.forEach((id) => {
    const button = document.createElement("button");
    button.className = "reorder-chip picked";
    button.textContent = chipTextById(id);
    button.disabled = locked;
    button.addEventListener("click", () => unpickChip(id));
    reorderAnswerBox.appendChild(button);
  });

  reorderPool.innerHTML = "";
  reorder.chips.forEach((chip) => {
    if (reorder.selected.includes(chip.id)) return;

    const button = document.createElement("button");
    button.className = "reorder-chip";
    button.textContent = chip.text;
    button.disabled = locked;
    button.addEventListener("click", () => pickChip(chip.id));
    reorderPool.appendChild(button);
  });
}

function pickChip(id) {
  if (!reorder || reorder.phase !== "answer") return;
  reorder.selected.push(id);
  reorderMessage.textContent = "";
  reorderAnswerBox.classList.remove("wrong");
  renderReorder();
}

function unpickChip(id) {
  if (!reorder || reorder.phase !== "answer") return;
  reorder.selected = reorder.selected.filter((x) => x !== id);
  reorderMessage.textContent = "";
  reorderAnswerBox.classList.remove("wrong");
  renderReorder();
}

function clearReorder() {
  if (!reorder || reorder.phase !== "answer") return;
  reorder.selected = [];
  reorderMessage.textContent = "";
  reorderAnswerBox.classList.remove("wrong");
  renderReorder();
}

// 大文字・小文字と余分なスペースの違いは、同じ答えとして扱う
function normalizeSentence(s) {
  return s.toLowerCase().replace(/\s+/g, " ").trim();
}

function checkReorder() {
  if (!reorder || reorder.phase !== "answer") return;

  if (reorder.selected.length < reorder.chips.length) {
    reorderMessage.textContent = "すべての語句を並べてください。";
    return;
  }

  const p = reorder.problems[reorder.index];
  const built = reorder.selected.map(chipTextById).join(" ");
  const answers = [p.answer].concat(p.alts || []);
  const ok = answers.some((a) => normalizeSentence(a) === normalizeSentence(built));

  reorder.attempts += 1;

  if (ok) {
    finishReorder(false);
  } else {
    reorderAnswerBox.classList.add("wrong");
    reorderMessage.textContent = "❌ おしい！ 語句を入れ替えて、もう一度答えてみましょう。";
  }
}

// 「わからない」
//   1回目: ヒント(重要な構文)を表示する
//   2回目: 答えと解説を表示する(その問題は「わからなかった」ことになる)
function giveUpReorder() {
  if (!reorder || reorder.phase !== "answer") return;

  const p = reorder.problems[reorder.index];

  if (!reorder.hintShown && p.hint) {
    reorder.hintShown = true;
    reorder.hintUsed = true;

    reorderHelpText.textContent = p.hint;
    reorderHelp.hidden = false;
    reorderGiveUpButton.textContent = "それでもわからない(解説を見る)";
    reorderMessage.textContent = "ヒントを見て、もう一度考えてみましょう。";
    return;
  }

  finishReorder(true);
}

// 1問を終えて、苦手度を記録して、答えを表示する
// gaveUp: 「わからない」で答えを見たか
function finishReorder(gaveUp) {
  const p = reorder.problems[reorder.index];
  const rec = getWorkbookRecord(activeWorkbookId);

  // 苦手度の変化
  //   答えを見た: 上がる / ヒントを使った・やり直した: 少し上がる / ヒントなしで1回で正解: 下がる
  const before = weakOfItem(rec.items[p.pid]);
  const clean = !gaveUp && !reorder.hintUsed && reorder.attempts === 1;

  let delta;
  if (gaveUp) {
    delta = WB_WEAK_GIVEUP;
  } else if (clean) {
    delta = -WB_WEAK_DOWN;
  } else {
    delta = WB_WEAK_ASSISTED;
  }
  const after = Math.max(0, Math.min(WB_WEAK_MAX, before + delta));

  rec.items[p.pid] = {
    done: true,
    firstTry: clean,
    tries: reorder.attempts,
    weak: after,
    hintUsed: reorder.hintUsed,
    gaveUp: gaveUp
  };
  saveUserData();

  reorder.phase = "result";
  reorder.answeredCount += 1;
  if (clean) reorder.firstTryCount += 1;
  if (before >= WB_WEAK_THRESHOLD && after < WB_WEAK_THRESHOLD) reorder.clearedCount += 1;

  reorderAnswerBox.classList.remove("wrong");
  reorderAnswerBox.classList.add(gaveUp ? "wrong" : "correct");

  reorderHelp.hidden = true;
  reorderInputArea.hidden = true;
  reorderFeedback.hidden = false;
  renderReorder();

  // タイトル
  if (gaveUp) {
    reorderFeedbackTitle.textContent = "❌ 答えはこちら";
    reorderFeedbackTitle.className = "feedback-title ng";
  } else {
    let title = "⭕ 正解！";
    if (reorder.hintUsed) {
      title += "(ヒントを使いました)";
    } else if (reorder.attempts > 1) {
      title += "(" + reorder.attempts + "回目)";
    }
    reorderFeedbackTitle.textContent = title;
    reorderFeedbackTitle.className = "feedback-title ok";
  }

  reorderFeedbackAnswer.textContent = p.answer;

  // 解説: 答えを見たときは自動で表示。それ以外はボタンで見られる
  reorderExplain.hidden = true;
  reorderExplainButton.hidden = true;
  if (p.explain) {
    reorderExplainText.textContent = p.explain;
    if (gaveUp) {
      reorderExplain.hidden = false;
    } else {
      reorderExplainButton.hidden = false;
    }
  }

  // 苦手度
  let weakText = "苦手度 " + before + " → " + after;
  if (after >= WB_WEAK_THRESHOLD) {
    weakText += "(苦手な問題として、苦手特訓に出ます)";
  } else if (before >= WB_WEAK_THRESHOLD) {
    weakText += "(苦手を克服しました！)";
  }
  reorderFeedbackWeak.textContent = weakText;

  // 最後の問題のときは、今回の結果をまとめる
  const isLast = reorder.index + 1 >= reorder.problems.length;
  let note = "";
  if (isLast) {
    if (reorder.mode === "training") {
      note =
        "苦手特訓の結果: 苦手を克服 " + reorder.clearedCount + " 問 / " +
        "ヒントなしで1回で正解 " + reorder.firstTryCount + " 問(全 " + reorder.answeredCount + " 問)";
    } else {
      note =
        "このセクションの結果: ヒントなしで1回で正解 " + reorder.firstTryCount +
        " / " + reorder.answeredCount + " 問";
    }
  }
  reorderFeedbackNote.textContent = note;

  if (isLast) {
    reorderNextButton.textContent =
      reorder.mode === "training" ? "苦手特訓を終える" : "セクション一覧に戻る";
  } else {
    reorderNextButton.textContent = "次へ";
  }

  reorderFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

// 「解説を見る」
function showReorderExplain() {
  if (!reorder || reorder.phase !== "result") return;
  reorderExplain.hidden = false;
  reorderExplainButton.hidden = true;
}

function nextReorder() {
  if (!reorder || reorder.phase !== "result") return;

  if (reorder.index + 1 < reorder.problems.length) {
    reorder.index += 1;
    loadReorder();
  } else {
    showWorkbook(activeWorkbookId);
  }
}

// ============================================================
// 物理プリント（数式入力・選択問題・作図の自己採点）
// ============================================================

const PHYSICS_KEYS = [
  "7", "8", "9", "÷", "×",
  "4", "5", "6", "+", "−",
  "1", "2", "3", "(", ")",
  "0", ".", "/", "^", "×10^",
  "√", "π", "²", "³", "=",
  "⌫"
];

function startPhysics(sectionId) {
  const wb = WORKBOOKS[activeWorkbookId];
  const section = wb.sections.find((s) => s.id === sectionId);
  if (!section) return;
  const problems = sectionProblems(section);
  if (problems.length === 0) return;
  const rec = getWorkbookRecord(activeWorkbookId);
  let start = problems.findIndex((p) => !isProblemDone(rec, p.pid));
  if (start < 0) start = 0;
  beginPhysics(problems, section.title, "section", start);
}

function beginPhysics(problems, title, mode, startIndex) {
  physicsQuiz = {
    title: title, mode: mode, problems: problems, index: startIndex,
    attempts: 0, selected: [], hintShown: false, hintUsed: false,
    phase: "answer", firstTryCount: 0, answeredCount: 0, clearedCount: 0
  };
  hideAllScreens();
  physicsScreen.hidden = false;
  loadPhysics();
  window.scrollTo(0, 0);
}

function loadPhysics() {
  const p = physicsQuiz.problems[physicsQuiz.index];
  const total = physicsQuiz.problems.length;
  physicsQuiz.attempts = 0;
  physicsQuiz.selected = [];
  physicsQuiz.hintShown = false;
  physicsQuiz.hintUsed = false;
  physicsQuiz.phase = "answer";

  physicsProgressText.textContent =
    physicsQuiz.title + "　" + (physicsQuiz.index + 1) + " / " + total + " 問";
  physicsProgressBar.style.width = (physicsQuiz.index / total * 100) + "%";
  physicsPromptLabel.textContent = p.label || "";
  physicsQuestion.textContent = p.ja;
  physicsFigureNote.textContent = p.figureNote || "";
  physicsFigureNote.hidden = !p.figureNote;
  physicsUnit.textContent = p.unit ? "答えの単位: " + p.unit + "（数値だけ入力）" : "";

  const figureSvg = p.figure ? PHYSICS_FIGURES[p.figure] : null;
  physicsFigureCard.hidden = !figureSvg;
  physicsFigureModal.hidden = true;
  if (figureSvg) {
    const figureUrl = figureSvg.startsWith("data:") ? figureSvg : "data:image/svg+xml;charset=utf-8," + encodeURIComponent(figureSvg);    physicsFigurePreview.src = figureUrl;
    physicsFigurePreview.alt = (p.label || "問題") + "の図。タップすると拡大表示します。";
    physicsFigureLarge.src = figureUrl;
    physicsFigureLarge.alt = (p.label || "問題") + "の拡大図";
  } else {
    physicsFigurePreview.removeAttribute("src");
    physicsFigureLarge.removeAttribute("src");
  }

  physicsMessage.textContent = "";
  physicsChoiceMessage.textContent = "";
  physicsAnswerInput.value = "";
  physicsChoices.innerHTML = "";
  physicsHelp.hidden = true;
  physicsInputArea.hidden = p.type !== "math";
  physicsChoicesArea.hidden = p.type !== "choice";
  physicsManualArea.hidden = p.type !== "manual";
  physicsFeedback.hidden = true;
  physicsGiveupButton.textContent = "わからない";
  physicsGiveupChoiceButton.textContent = "わからない";

  if (p.type === "math") renderPhysicsKeypad();
  else if (p.type === "choice") renderPhysicsChoices();
  window.scrollTo(0, 0);
}

function renderPhysicsKeypad() {
  physicsKeypad.innerHTML = "";
  PHYSICS_KEYS.forEach((key) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "physics-key";
    button.textContent = key;
    button.addEventListener("click", () => {
      if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
      if (key === "⌫") physicsAnswerInput.value = physicsAnswerInput.value.slice(0, -1);
      else physicsAnswerInput.value += key;
    });
    physicsKeypad.appendChild(button);
  });
  const clearButton = document.createElement("button");
  clearButton.type = "button";
  clearButton.className = "physics-key physics-key-wide";
  clearButton.textContent = "すべて消去";
  clearButton.addEventListener("click", () => {
    if (physicsQuiz && physicsQuiz.phase === "answer") physicsAnswerInput.value = "";
  });
  physicsKeypad.appendChild(clearButton);
}

function renderPhysicsChoices() {
  const p = physicsQuiz.problems[physicsQuiz.index];
  physicsChoices.innerHTML = "";
  (p.choices || []).forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "physics-option";
    button.textContent = choice;
    button.setAttribute("aria-pressed", physicsQuiz.selected.includes(choice) ? "true" : "false");
    if (physicsQuiz.selected.includes(choice)) button.classList.add("selected");
    button.addEventListener("click", () => {
      if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
      if (p.multi) {
        if (physicsQuiz.selected.includes(choice)) {
          physicsQuiz.selected = physicsQuiz.selected.filter((x) => x !== choice);
        } else physicsQuiz.selected.push(choice);
      } else physicsQuiz.selected = [choice];
      physicsChoiceMessage.textContent = "";
      renderPhysicsChoices();
    });
    physicsChoices.appendChild(button);
  });
}

function parsePhysicsExpression(raw) {
  let source = String(raw || "").trim();
  if (!source) return null;
  source = source
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
    .replace(/．/g, ".")
    .replace(/[＋]/g, "+")
    .replace(/[−－]/g, "-")
    .replace(/[×＊]/g, "*")
    .replace(/[÷／]/g, "/")
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => "^" + "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c))
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt")
    .replace(/\s+/g, "");

  if (!/^[0-9.+\-*/^()pisqrt]+$/i.test(source)) return null;
  const tokens = source.match(/\d+(?:\.\d*)?|\.\d+|pi|sqrt|[()+\-*/^]/gi);
  if (!tokens || tokens.join("") !== source) return null;

  let at = 0;
  function peek() { return tokens[at]; }
  function take() { return tokens[at++]; }
  function expression() {
    let value = term();
    while (peek() === "+" || peek() === "-") {
      const op = take(), right = term();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  function term() {
    let value = unary();
    while (peek() === "*" || peek() === "/") {
      const op = take(), right = unary();
      value = op === "*" ? value * right : value / right;
    }
    return value;
  }
  function power() {
    const value = primary();
    if (peek() === "^") { take(); return Math.pow(value, unary()); }
    return value;
  }
  function unary() {
    if (peek() === "+") { take(); return unary(); }
    if (peek() === "-") { take(); return -unary(); }
    return power();
  }
  function primary() {
    const token = take();
    if (token === "pi") return Math.PI;
    if (token === "sqrt") {
      const v = primary();
      return v < 0 ? NaN : Math.sqrt(v);
    }
    if (token === "(") {
      const value = expression();
      if (take() !== ")") throw new Error("括弧が閉じていません");
      return value;
    }
    const number = Number(token);
    if (!Number.isFinite(number)) throw new Error("数式を確認してください");
    return number;
  }
  try {
    const result = expression();
    if (at !== tokens.length || !Number.isFinite(result)) return null;
    return result;
  } catch (e) {
    return null;
  }
}

function physicsMathIsCorrect(input, p) {
  const candidate = String(input || "").split("=").pop();
  const typed = parsePhysicsExpression(candidate);
  if (typed === null) return false;
  const expected = [p.answer].concat(p.alts || []);
  return expected.some((answer) => {
    const value = parsePhysicsExpression(answer);
    return value !== null && Math.abs(typed - value) <= Math.max(1e-9, Math.abs(value) * 1e-6);
  });
}

function physicsChoiceIsCorrect(selected, p) {
  const expected = (p.answerChoices || []).slice().sort();
  const actual = selected.slice().sort();
  return expected.length === actual.length && expected.every((x, i) => x === actual[i]);
}

function checkPhysicsAnswer() {
  if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
  const p = physicsQuiz.problems[physicsQuiz.index];
  let ok = false;
  if (p.type === "math") {
    if (!physicsAnswerInput.value.trim()) {
      physicsMessage.textContent = "数式キーを使って答えを入力してください。";
      return;
    }
    ok = physicsMathIsCorrect(physicsAnswerInput.value, p);
  } else if (p.type === "choice") {
    if (physicsQuiz.selected.length === 0) {
      physicsChoiceMessage.textContent = "選択肢をタップしてください。";
      return;
    }
    ok = physicsChoiceIsCorrect(physicsQuiz.selected, p);
  }

  physicsQuiz.attempts += 1;
  if (ok) finishPhysics(false, false);
  else if (p.type === "choice") {
    physicsChoiceMessage.textContent = "まだ正解ではありません。選択肢を見直して、もう一度答えてみましょう。";
  } else {
    physicsMessage.textContent = "まだ正解ではありません。式を見直して、もう一度答えてみましょう。";
  }
}

function giveUpPhysics() {
  if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
  const p = physicsQuiz.problems[physicsQuiz.index];
  if (!physicsQuiz.hintShown && p.hint) {
    physicsQuiz.hintShown = true;
    physicsQuiz.hintUsed = true;
    physicsHelpText.textContent = p.hint;
    physicsHelp.hidden = false;
    physicsGiveupButton.textContent = "それでもわからない（答えを見る）";
    physicsGiveupChoiceButton.textContent = "それでもわからない（答えを見る）";
    physicsMessage.textContent = "ヒントを見て、もう一度考えてみましょう。";
    physicsChoiceMessage.textContent = "ヒントを見て、もう一度考えてみましょう。";
    return;
  }
  finishPhysics(true, false);
}

function finishPhysics(gaveUp, selfChecked) {
  if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
  const p = physicsQuiz.problems[physicsQuiz.index];
  const rec = getWorkbookRecord(activeWorkbookId);
  const before = weakOfItem(rec.items[p.pid]);
  const clean = !gaveUp && !physicsQuiz.hintUsed && physicsQuiz.attempts <= 1;

  let delta;
  if (gaveUp) delta = WB_WEAK_GIVEUP;
  else if (clean) delta = -WB_WEAK_DOWN;
  else delta = WB_WEAK_ASSISTED;
  const after = Math.max(0, Math.min(WB_WEAK_MAX, before + delta));

  rec.items[p.pid] = {
    done: true, firstTry: clean, tries: physicsQuiz.attempts,
    weak: after, hintUsed: physicsQuiz.hintUsed,
    gaveUp: gaveUp, selfChecked: !!selfChecked
  };
  if (activeWorkbookId === PRACTICE_ID) recordPractice(userData.practice, p, clean, todayString());
  saveUserData();

  physicsQuiz.phase = "result";
  physicsQuiz.answeredCount += 1;
  if (clean) physicsQuiz.firstTryCount += 1;
  if (before >= WB_WEAK_THRESHOLD && after < WB_WEAK_THRESHOLD) physicsQuiz.clearedCount += 1;

  physicsInputArea.hidden = true;
  physicsChoicesArea.hidden = true;
  physicsManualArea.hidden = true;
  physicsHelp.hidden = true;
  physicsFeedback.hidden = false;

  if (gaveUp) {
    physicsFeedbackTitle.textContent = "答え・解説を確認しましょう";
    physicsFeedbackTitle.className = "feedback-title ng";
  } else if (selfChecked) {
    physicsFeedbackTitle.textContent = "⭕ 自力でできたと記録しました";
    physicsFeedbackTitle.className = "feedback-title ok";
  } else {
    let title = "⭕ 正解！";
    if (physicsQuiz.hintUsed) title += "（ヒントを使いました）";
    else if (physicsQuiz.attempts > 1) title += "（" + physicsQuiz.attempts + "回目）";
    physicsFeedbackTitle.textContent = title;
    physicsFeedbackTitle.className = "feedback-title ok";
  }

  physicsFeedbackAnswer.textContent = p.unit ? p.answer + " " + p.unit : p.answer;
  physicsExplainText.textContent = p.explain || "";
  physicsExplain.hidden = !p.explain;

  let weakText = "苦手度 " + before + " → " + after;
  if (after >= WB_WEAK_THRESHOLD) weakText += "（苦手特訓の対象です）";
  else if (before >= WB_WEAK_THRESHOLD) weakText += "（苦手を克服しました！）";
  physicsFeedbackWeak.textContent = weakText;

  const isLast = physicsQuiz.index + 1 >= physicsQuiz.problems.length;
  if (isLast) {
    physicsFeedbackNote.textContent = physicsQuiz.mode === "training"
      ? "苦手特訓の結果: 苦手を克服 " + physicsQuiz.clearedCount + " 問 / ヒントなしで1回で正解 " +
        physicsQuiz.firstTryCount + " 問（全 " + physicsQuiz.answeredCount + " 問）"
      : "このプリントの結果: ヒントなしで1回で正解 " + physicsQuiz.firstTryCount +
        " / " + physicsQuiz.answeredCount + " 問";
    physicsNextButton.textContent = physicsQuiz.mode === "training" ? "苦手特訓を終える" : "プリント一覧に戻る";
  } else {
    physicsFeedbackNote.textContent = "";
    physicsNextButton.textContent = "次へ";
  }
  physicsFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function finishPhysicsManual(gaveUp) {
  if (!physicsQuiz || physicsQuiz.phase !== "answer") return;
  physicsQuiz.attempts = gaveUp ? 0 : 1;
  finishPhysics(gaveUp, !gaveUp);
}

function closePhysicsFigure() {
  physicsFigureModal.hidden = true;
}
physicsFigurePreview.addEventListener("click", () => {
  if (!physicsFigureCard.hidden) physicsFigureModal.hidden = false;
});
physicsFigureCloseButton.addEventListener("click", closePhysicsFigure);
physicsFigureModal.addEventListener("click", (event) => {
  if (event.target === physicsFigureModal) closePhysicsFigure();
});

function nextPhysics() {
  if (!physicsQuiz || physicsQuiz.phase !== "result") return;
  if (physicsQuiz.index + 1 < physicsQuiz.problems.length) {
    physicsQuiz.index += 1;
    loadPhysics();
  } else showWorkbook(activeWorkbookId);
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

// 科目選択に戻る
document.getElementById("learning-back-button").addEventListener("click", () => {
  showCourses(selectedSubject);
});

// 一覧画面から学習メニューに戻る
listBackButton.addEventListener("click", showLearningMenu);

// 詳細画面から戻る(戻る先は、開いたときに決まる)
detailBackButton.addEventListener("click", () => detailReturnTo());

// ワークブック
workbookBackButton.addEventListener("click", () => workbookReturnTo());
workbookTrainingButton.addEventListener("click", startTraining);
reorderQuitButton.addEventListener("click", () => showWorkbook(activeWorkbookId));
reorderCheckButton.addEventListener("click", checkReorder);
reorderClearButton.addEventListener("click", clearReorder);
reorderGiveUpButton.addEventListener("click", giveUpReorder);
reorderExplainButton.addEventListener("click", showReorderExplain);
reorderNextButton.addEventListener("click", nextReorder);

// 物理プリント
physicsQuitButton.addEventListener("click", () => showWorkbook(activeWorkbookId));
physicsCheckButton.addEventListener("click", checkPhysicsAnswer);
physicsCheckChoiceButton.addEventListener("click", checkPhysicsAnswer);
physicsClearButton.addEventListener("click", () => {
  if (physicsQuiz && physicsQuiz.phase === "answer") physicsAnswerInput.value = "";
});
physicsGiveupButton.addEventListener("click", giveUpPhysics);
physicsGiveupChoiceButton.addEventListener("click", giveUpPhysics);
physicsManualDoneButton.addEventListener("click", () => finishPhysicsManual(false));
physicsManualShowAnswerButton.addEventListener("click", () => finishPhysicsManual(true));
physicsNextButton.addEventListener("click", nextPhysics);

// 最初の画面から単語帳(ターゲット1900)を開く
mainVocabularyButton.addEventListener("click", showVocabulary);

// 単語帳画面から最初の画面に戻る
vocabularyBackButton.addEventListener("click", showSubjects);

// 単語帳を選択
document.querySelectorAll("[data-vocabulary]").forEach((button) => {
  button.addEventListener("click", () => {
    activeVocabularyBook = button.dataset.vocabulary === "重要古文単語315" ? "kobun315" : "target1900";
    activeVocabularyRange = "all";
    targetReturnTo = showVocabulary;
    activeTargetTab = "today";
    showTargetHome();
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
targetBackButton.addEventListener("click", () => targetReturnTo());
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

backDayButton.addEventListener("click", () => {
  if (stepBackOneDay()) renderTargetHome();
});

resetDayButton.addEventListener("click", () => {
  if (!userData.dayOffset) return;
  const ok = confirm(
    "テスト用に進めた日付(+" + userData.dayOffset + "日)を実際の日付に戻します。" +
    "進めた日に付いた学習記録は、実際の今日にずらします。よろしいですか？"
  );
  if (!ok) return;
  rewindTestDate(userData, formatDate(new Date()));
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

startWeakTrainingButton.addEventListener("click", startWeakTraining);
customRangeAdd.addEventListener("click", () => addRangeRow());
customRangeStart.addEventListener("click", startCustomRange);
customRangeExit.addEventListener("click", () => {
  activeVocabularyRange = "all";
  showTargetHome();
});

resetTargetButton.addEventListener("click", () => {
  const ok = confirm(activeBookTitle() + "の学習記録をリセットします。よろしいですか？");
  if (!ok) return;

  resetBookRecords(userData, activeVocabularyBook, activeVocabularyRange);
  saveUserData();
  renderTargetHome();
});

targetTabButtons.forEach((button) => {
  button.addEventListener("click", () => showTargetTab(button.dataset.tab));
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
  if (e.key !== "Enter" || e.isComposing) return;
  if (e.target.tagName === "BUTTON") return;

  // 単語のクイズ
  if (!quizScreen.hidden && current) {
    if (current.phase === "input") {
      e.preventDefault();
      submitTyped();
    } else if (current.phase === "result") {
      e.preventDefault();
      goNext();
    }
    return;
  }

  // 並べ替え問題
  if (!reorderScreen.hidden && reorder) {
    if (reorder.phase === "answer") {
      e.preventDefault();
      checkReorder();
    } else if (reorder.phase === "result") {
      e.preventDefault();
      nextReorder();
    }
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
