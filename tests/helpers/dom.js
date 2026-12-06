// jsdom で index.html を実際に読み込み、画面操作を再現するための補助。
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const crypto = require("node:crypto");
const { JSDOM } = require("jsdom");

const ROOT = path.join(__dirname, "..", "..");

async function loadApp(options = {}) {
  const errors = [];
  // index.html の <script src> を、書かれている順に同じ実行コンテキストで実行する
  // (トップレベルの const / let を app.js・admin.js が共有するため、vm.Script を使う)
  const rawHtml = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const scriptSrcs = [...rawHtml.matchAll(/<script\s+src="([^"]+)"\s*><\/script>/g)].map((m) => m[1]);
  const html = rawHtml.replace(/<script\s+src="[^"]+"\s*><\/script>/g, "");
  const dom = new JSDOM(html, {
    runScripts: "outside-only",
    pretendToBeVisual: true,
    url: "http://localhost/",
    beforeParse(window) {
      window.scrollTo = () => {};
      // admin.js が使う SHA-256 と TextEncoder(jsdom には無いので Node のものを渡す)
      Object.defineProperty(window, "crypto", { value: crypto.webcrypto, configurable: true });
      window.TextEncoder = TextEncoder;
      window.Element.prototype.scrollIntoView = () => {};
      window.__alerts = [];
      window.alert = (m) => window.__alerts.push(String(m));
      window.confirm = () => true;
      window.prompt = () => (options.promptAnswer === undefined ? null : options.promptAnswer);
      window.addEventListener("error", (e) => errors.push(e.error || new Error(e.message)));
      if (options.storage) {
        Object.entries(options.storage).forEach(([k, v]) => window.localStorage.setItem(k, v));
      }
    }
  });
  const { window } = dom;
  const context = dom.getInternalVMContext();
  const run = (code, filename) => new vm.Script(code, { filename }).runInContext(context);
  for (const src of scriptSrcs) {
    let code = fs.readFileSync(path.join(ROOT, src), "utf8");
    if (src === "admin.js" && options.adminPassword) {
      // 本物のパスワードハッシュは触らず、テスト実行中だけ読み込むコードのハッシュを差し替える
      const hash = crypto.createHash("sha256").update("stepapp-admin-v1" + options.adminPassword).digest("hex");
      code = code.replace(/const ADMIN_PASSWORD_HASH = "[0-9a-f]*";/, 'const ADMIN_PASSWORD_HASH = "' + hash + '";');
    }
    run(code, src);
  }
  const document = window.document;

  const api = {
    dom, window, document, errors,
    $: (id) => document.getElementById(id),
    visible: (id) => !document.getElementById(id).hidden,
    click(target) {
      const el = typeof target === "string" ? document.getElementById(target) : target;
      if (!el) throw new Error("要素がありません: " + target);
      if (el.disabled) throw new Error("ボタンが無効です: " + (el.id || el.textContent));
      el.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
    },
    key(key, target) {
      (target || document.body).dispatchEvent(
        new window.KeyboardEvent("keydown", { key, bubbles: true, cancelable: true })
      );
    },
    ev: (code) => run(code, "eval"),
    shownScreens() {
      return [...document.querySelectorAll("main > section")].filter((s) => !s.hidden).map((s) => s.id);
    },
    addUser(name) {
      api.$("user-name-input").value = name;
      api.click("user-add-button");
    },
    openKobunFromTop() {
      api.click("main-vocabulary-button");
      api.click(document.querySelector('[data-vocabulary="重要古文単語315"]'));
    },
    openKobunTestRange() {
      api.click(document.querySelector('.subject[data-subject="国語"]'));
      [...document.querySelectorAll("#course-list .subject")].find((b) => b.textContent.includes("古典")).click();
      [...document.querySelectorAll("#learning-list .subject")].find((b) => b.textContent.includes("単語")).click();
      [...document.querySelectorAll("#list-items .subject")].find((b) => b.textContent.includes("テスト範囲")).click();
    },
    // 時間帯の固定ボタン(自動→午前→夕方)
    setSlot(slot) {
      for (let i = 0; i < 3 && api.ev("userData.testSlot") !== slot; i++) api.click("toggle-slot-button");
    },
    // クイズ画面で正解/不正解を選ぶ。古文は4択、Targetは入力。
    answerCurrent(correct) {
      const word = api.ev("current.word");
      const kobun = api.ev("isKobunBook()");
      if (!kobun) {
        api.$("quiz-input").value = correct ? word.word : "zzzz";
        api.click("quiz-submit-button");
        if (!correct) api.click([...document.querySelectorAll("#quiz-choices .choice-button")].find((b) => b.dataset.word !== word.word));
        return;
      }
      const buttons = [...document.querySelectorAll("#quiz-choices .choice-button")];
      const right = buttons.find((b) => b.dataset.word === word.ja || b.textContent === word.ja);
      const wrong = buttons.find((b) => b !== right);
      api.click(correct ? right : wrong);
    },
    flush: () => new Promise((resolve) => setTimeout(resolve, 20)),
    // 保存されている localStorage をそのまま取り出す(別の loadApp に引き継ぐ用)
    dumpStorage() {
      const out = {};
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        out[k] = window.localStorage.getItem(k);
      }
      return out;
    },
    stored: (user) => JSON.parse(window.localStorage.getItem("studyapp:data:" + user)),
    finish() { dom.window.close(); }
  };
  return api;
}

module.exports = { loadApp };
