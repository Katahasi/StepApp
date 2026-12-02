const test = require("node:test");
const assert = require("node:assert/strict");
const words = require("../kobun315-words.js");
const app = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "app.js"), "utf8");
const html = require("node:fs").readFileSync(require("node:path").join(__dirname, "..", "index.html"), "utf8");

test("315語を重複なく収録している", () => {
  assert.equal(words.length, 315);
  assert.equal(new Set(words.map(w => w.id)).size, 315);
  for (const w of words) {
    assert.match(w.id, /^kobun-\d{3}$/);
    assert.ok(w.word.trim());
    assert.ok(w.meaning.trim());
  }
});

test("期末範囲は41〜80番と290〜315番の合計66語", () => {
  const range = words.filter((w, i) => (i >= 40 && i <= 79) || (i >= 289 && i <= 314));
  assert.equal(range.length, 66);
  assert.equal(range[0].id, "kobun-041");
  assert.equal(range[39].id, "kobun-080");
  assert.equal(range[40].id, "kobun-290");
  assert.equal(range[65].id, "kobun-315");
});

test("PDF掲載番号の代表語が一致する", () => {
  assert.equal(words[40].word, "ありがたし");
  assert.equal(words[79].word, "ゆくりなし");
  assert.equal(words[289].word, "のたまふ、のたまはす");
  assert.equal(words[314].word, "御覧ず");
});

test("画面・イベント・記録の接続点が存在する", () => {
  for (const id of ["kobun-screen","kobun-quiz-screen","kobun-list-screen","kobun-start-all","kobun-start-weak","kobun-choices","kobun-feedback","kobun-next","kobun-word-filters","kobun-stat-due"]) {
    assert.ok(html.includes('id="' + id + '"'), "missing HTML id: " + id);
  }
  for (const name of ["showKobunHome","startKobunQuiz","pickKobunChoice","applyKobunResult","renderKobunList","kobunBuildSession","kobunEnsureSession"]) {
    assert.ok(app.includes(name), "missing app integration: " + name);
  }
});

test("古文単語帳は4択とターゲット式の復習記録を使う", () => {
  assert.match(app, /KOBUN_INTERVALS = INTERVALS/);
  assert.match(app, /newTargetFor\(backlog\)/);
  assert.match(app, /WEAK_THRESHOLD/);
  assert.match(app, /kobunBuildChoices/);
  assert.match(html, /kobun-choices/);
  assert.match(html, /kobun-word-filters/);
});
