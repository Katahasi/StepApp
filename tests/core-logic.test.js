// tests/core-logic.test.js
// 依存パッケージなし。index.html の <script> を順に読み込み、簡易DOMで動かします。
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const IDS = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const SCRIPTS = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map(
  (m) => new vm.Script(fs.readFileSync(path.join(ROOT, m[1]), "utf8"), { filename: m[1] })
);
const plain = (v) => JSON.parse(JSON.stringify(v));

function element() {
  let children = [];
  const classes = new Set();
  return {
    hidden: false, disabled: false, value: "", textContent: "", className: "",
    dataset: {}, style: {},
    get children() { return children; },
    set innerHTML(v) { children = []; },
    appendChild(c) { children.push(c); return c; },
    append(...c) { children.push(...c); },
    addEventListener() {}, setAttribute() {}, removeAttribute() {},
    focus() {}, scrollIntoView() {},
    querySelectorAll() { return children; },
    classList: {
      add: (c) => classes.add(c), remove: (c) => classes.delete(c),
      contains: (c) => classes.has(c),
      toggle: (c, on) => (on ? classes.add(c) : classes.delete(c))
    }
  };
}

// now: テスト内の「現在時刻」
function load(now = new Date(2026, 0, 15, 8, 0)) {
  const store = new Map();
  const elements = new Map();
  const clock = { now };
  class FakeDate extends Date {
    constructor(...a) { if (a.length) super(...a); else super(clock.now.getTime()); }
    static now() { return clock.now.getTime(); }
  }
  const ctx = vm.createContext({
    console, Date: FakeDate, TextEncoder,
    document: {
      getElementById(id) {
        if (!IDS.has(id)) return null;
        if (!elements.has(id)) elements.set(id, element());
        return elements.get(id);
      },
      createElement: element,
      createTextNode: (text) => ({ textContent: text }),
      querySelectorAll: () => [],
      addEventListener() {}
    },
    localStorage: {
      getItem: (k) => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: (k) => store.delete(k)
    },
    window: { scrollTo() {} },
    alert() {}, confirm: () => true, prompt: () => null
  });
  SCRIPTS.forEach((s) => s.runInContext(ctx));
  const run = (code) => vm.runInContext(code, ctx);
  return { run, store, clock };
}

function loadWithUser() {
  const app = load();
  app.run('userNameInput.value = "テスト"; addUser();');
  return app;
}

test("新単語の数: 復習待ちの境界値で切り替わる", () => {
  const { run } = load();
  const got = [0, 10, 11, 20, 21, 40, 41, 60, 61].map((n) => run(`newTargetFor(${n})`));
  assert.deepEqual(got, [20, 20, 15, 15, 10, 10, 5, 5, 0]);
});

test("時間帯: 6・12・17時の境目が正しい", () => {
  const { run, clock } = load();
  const cases = [[5, null], [6, "am"], [11, "am"], [12, null], [16, null], [17, "pm"], [23, "pm"]];
  for (const [hour, expected] of cases) {
    clock.now = new Date(2026, 0, 15, hour, 0);
    assert.equal(run("realSlot()"), expected, hour + "時");
  }
});

test("日付計算: 年またぎ・うるう日", () => {
  const { run } = load();
  assert.equal(run('addDays("2026-12-31", 1)'), "2027-01-01");
  assert.equal(run('addDays("2028-02-28", 1)'), "2028-02-29");
  assert.equal(run('diffDays("2026-12-31", "2027-01-02")'), 2);
});

test("単語データのバージョン違い: ターゲットだけ初期化し、他の記録は残す", () => {
  const { run, store } = load();
  store.set("studyapp:data:a", JSON.stringify({
    target1900: { version: -1, words: { 1: { level: 3 } } },
    kobun315: { words: { 1: { level: 1 } } },
    workbook: { w: { items: {} } }
  }));
  const data = plain(run('loadUserData("a")'));
  assert.deepEqual(data.target1900.words, {});
  assert.equal(data.kobun315.words[1].level, 1);
  assert.deepEqual(data.workbook, { w: { items: {} } });
});

test("数式の読み取り: 有効な式と無効な式", () => {
  const { run } = load();
  const parse = (s) => run(`parsePhysicsExpression(${JSON.stringify(s)})`);
  assert.equal(parse("4.8×10^2"), 480);
  assert.equal(parse("10³"), 1000);
  assert.equal(parse("2^3^2"), 512);
  assert.equal(parse("√4"), 2);
  assert.equal(parse("３＋２"), 5);
  for (const bad of ["", "2+", "(1", "1/0", "alert(1)"]) assert.equal(parse(bad), null, bad);
});

test("数式の読み取り: -2^2 は -4", { todo: "符号より累乗を先に計算する" }, () => {
  const { run } = load();
  assert.equal(run('parsePhysicsExpression("-2^2")'), -4);
});

test("並べ替え: 正しい順は苦手度0、ヒント後のギブアップは2", () => {
  const { run } = loadWithUser();
  run('activeWorkbookId = "vision-quest";');
  const start = (id) => run(
    `beginReorder([{pid:"${id}", ja:"j", answer:"I am here", hint:"h"}], "t", "section", 0)`
  );
  const item = (id) => plain(run(`getWorkbookRecord(activeWorkbookId).items["${id}"]`));

  start("T1");
  run("[0,1,2].forEach(pickChip); checkReorder();");
  assert.equal(item("T1").firstTry, true);
  assert.equal(item("T1").weak, 0);

  start("T2");
  run("giveUpReorder(); giveUpReorder();");
  assert.equal(item("T2").gaveUp, true);
  assert.equal(item("T2").weak, 2);
});

test("物理: 1回間違えてから正解すると苦手度+1", () => {
  const { run } = loadWithUser();
  run('activeWorkbookId = "physics-prints";');
  run('beginPhysics([{pid:"T", type:"math", ja:"j", answer:"5"}], "t", "section", 0)');
  run('physicsAnswerInput.value = "4"; checkPhysicsAnswer();');
  assert.equal(run("physicsQuiz.phase"), "answer");
  run('physicsAnswerInput.value = "10/2"; checkPhysicsAnswer();');
  assert.equal(run('getWorkbookRecord(activeWorkbookId).items.T.weak'), 1);
});

test("英単語クイズ: 入力も4択も間違えると苦手度が3になる", () => {
  const { run } = loadWithUser();
  run('userData.testSlot = "pm"; startQuiz();');
  const id = run("current.word.id");
  run('quizInput.value = "zzzz"; submitTyped();');
  assert.equal(run("current.phase"), "choice");
  const choices = plain(run("quizChoices.children.map((b) => b.dataset.word)"));
  assert.equal(new Set(choices).size, 4);
  assert.ok(choices.includes(run("current.word.word")));
  run(`pickChoice(${JSON.stringify(choices)}.find((w) => w !== current.word.word))`);
  assert.equal(run(`userData.target1900.words[${id}].weak`), 3);
});

test("管理者でなければユーザーを削除できない", () => {
  const { run } = loadWithUser();
  run('deleteUser("テスト")');
  assert.deepEqual(plain(run("users")), ["テスト"]);
});
