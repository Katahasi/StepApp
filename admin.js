// ============================================================
// StepApp - admin.js(管理者機能)
//
// ・app.js のあとに読み込みます(index.html の最後)。app.js は書き換えなくて大丈夫です。
// ・できること: ユーザーごとのデータリセット / ユーザー削除 / この端末の全データ消去
// ・パスワードを知っている人だけが使えます。
//
// 【最初に1回だけ】管理者パスワードを決めて、ハッシュ値を ADMIN_PASSWORD_HASH に貼ります。
//   1. サイトをブラウザで開き、F12(開発者ツール)→「コンソール」を開く
//   2. 次を入力して Enter(「ここにパスワード」を自分で決めた文字に変える)
//        makeAdminHash("ここにパスワード").then(console.log)
//   3. 表示された長い英数字を、下の ADMIN_PASSWORD_HASH の "" の中に貼る
//   ※ パスワードそのものはファイルに書かないでください。
//
// 【注意】このアプリはサーバーがなく、データは各端末のブラウザに保存されます。
//   ・リセットできるのは「いま使っている端末」のデータだけです。
//   ・パスワードのチェックもブラウザの中で行うため、JavaScriptを読める人には回避できます。
//     うっかり操作や、ふつうの利用者が触ってしまうのを防ぐための鍵です。
// ============================================================

const ADMIN_PASSWORD_HASH = "8e74f6835bd73e3a04faf43cc5d21b744b11f7e3a448853f2bbff02c0f2d7bbf";               // ← ここに makeAdminHash で作った値を貼る
const ADMIN_SALT = "stepapp-admin-v1";        // ハッシュの材料(変えたらハッシュも作り直し)
const ADMIN_MAX_FAILS = 5;                    // この回数まちがえるとしばらくロック
const ADMIN_LOCK_MS = 30000;                  // ロックする時間(ミリ秒)

(function () {

  // ---------- ハッシュ ----------
  async function sha256Hex(text) {
    const bytes = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  // コンソールから使うための関数(window に公開)
  window.makeAdminHash = function (password) {
    return sha256Hex(ADMIN_SALT + password);
  };

  // ---------- 画面要素 ----------
  const adminScreen = document.getElementById("admin-screen");
  const adminOpenButton = document.getElementById("admin-open-button");
  const adminBackButton = document.getElementById("admin-back-button");
  const adminLogin = document.getElementById("admin-login");
  const adminPanel = document.getElementById("admin-panel");
  const adminPasswordInput = document.getElementById("admin-password-input");
  const adminLoginMessage = document.getElementById("admin-login-message");
  const adminLoginButton = document.getElementById("admin-login-button");
  const adminUserSelect = document.getElementById("admin-user-select");
  const adminUserSummary = document.getElementById("admin-user-summary");
  const adminResetTarget = document.getElementById("admin-reset-target");
  const adminResetKobun = document.getElementById("admin-reset-kobun");
  const adminResetWorkbook = document.getElementById("admin-reset-workbook");
  const adminResetAll = document.getElementById("admin-reset-all");
  const adminDeleteUser = document.getElementById("admin-delete-user");
  const adminWipeAll = document.getElementById("admin-wipe-all");
  const adminLogoutButton = document.getElementById("admin-logout-button");

  // ユーザー選択画面にある管理者ログイン欄
  const userAdminInput = document.getElementById("user-admin-password-input");
  const userAdminMessage = document.getElementById("user-admin-message");
  const userAdminLoginButton = document.getElementById("user-admin-login-button");

  // ---------- 状態 ----------
  let adminUnlocked = false;   // 画面を離れる・再読み込みで、ロックに戻ります
  let adminFails = 0;
  let adminLockUntil = 0;
  let adminSelected = "";

  // ---------- app.js の関数を、管理者機能に合わせて差し替える ----------

  // 画面を切り替えるとき、管理者画面も閉じる
  const originalHideAllScreens = hideAllScreens;
  hideAllScreens = function () {
    originalHideAllScreens();
    adminScreen.hidden = true;
  };

  // ユーザー選択画面を開くとき、管理者ログイン欄をからにする
  const originalShowUserScreen = showUserScreen;
  showUserScreen = function () {
    originalShowUserScreen();
    userAdminInput.value = "";
    userAdminMessage.textContent = "";
  };

  // ユーザー一覧の🗑ボタン(ユーザー削除)は、管理者だけが使えるようにする
  const originalDeleteUser = deleteUser;
  deleteUser = function (name) {
    if (!adminUnlocked) {
      alert("ユーザーの削除は管理者のみができます。画面下の「管理者」からログインしてください。");
      return;
    }
    originalDeleteUser(name);
  };

  // ---------- データの読み書き ----------

  // ユーザーのデータを取り出す(いま使っているユーザーは、メモリ上のものを使う)
  function getDataFor(name) {
    return name === currentUser ? userData : loadUserData(name);
  }

  function saveDataFor(name, data) {
    if (name === currentUser) {
      saveUserData();
    } else {
      writeJSON(STORAGE_DATA_PREFIX + name, data);
    }
  }

  // ---------- 画面の表示 ----------

  function openAdmin() {
    hideAllScreens();
    adminScreen.hidden = false;
    renderAdmin();
    window.scrollTo(0, 0);
  }

  function leaveAdmin() {
    adminUnlocked = false;
    adminPasswordInput.value = "";
    if (currentUser) {
      showSubjects();
    } else {
      showUserScreen();
    }
  }

  function summaryOf(name) {
    const data = getDataFor(name);
    const learned = Object.keys(data.target1900.words || {}).length;
    const kobunLearned = Object.keys((data.kobun315 && data.kobun315.words) || {}).length;

    let workbookDone = 0;
    Object.keys(data.workbook || {}).forEach((wbId) => {
      const items = (data.workbook[wbId] && data.workbook[wbId].items) || {};
      Object.keys(items).forEach((pid) => {
        if (items[pid] && items[pid].done) workbookDone += 1;
      });
    });

    return "ターゲット1900: " + learned + " 語を学習済み　/　古文単語315: " + kobunLearned +
      " 語を学習済み　/　ワークブック: " + workbookDone + " 問を完了";
  }

  function renderAdmin() {
    adminLogin.hidden = adminUnlocked;
    adminPanel.hidden = !adminUnlocked;
    adminLoginMessage.textContent = "";

    if (!adminUnlocked) {
      if (!ADMIN_PASSWORD_HASH) {
        adminLoginMessage.textContent =
          "管理者パスワードがまだ設定されていません。admin.js の冒頭の手順で設定してください。";
        adminLoginButton.disabled = true;
      } else {
        adminLoginButton.disabled = false;
      }
      return;
    }

    // ユーザー一覧
    adminUserSelect.innerHTML = "";
    users.forEach((name) => {
      const option = document.createElement("option");
      option.value = name;
      option.textContent = name + (name === currentUser ? "(いま使用中)" : "");
      adminUserSelect.appendChild(option);
    });

    const hasUsers = users.length > 0;
    if (!users.includes(adminSelected)) {
      adminSelected = hasUsers ? users[0] : "";
    }
    adminUserSelect.value = adminSelected;

    [adminResetTarget, adminResetKobun, adminResetWorkbook, adminResetAll, adminDeleteUser].forEach((b) => {
      b.disabled = !hasUsers;
    });

    adminUserSummary.textContent = hasUsers ? summaryOf(adminSelected) : "ユーザーがまだいません。";
  }

  // ---------- ログイン ----------

  // inputEl: パスワード欄 / messageEl: メッセージを出す場所
  // 成功したら true を返す
  async function checkPassword(inputEl, messageEl) {
    const now = Date.now();
    if (now < adminLockUntil) {
      const sec = Math.ceil((adminLockUntil - now) / 1000);
      messageEl.textContent = "まちがいが続いたため、あと " + sec + " 秒ほど待ってください。";
      return false;
    }

    if (!ADMIN_PASSWORD_HASH) {
      messageEl.textContent =
        "管理者パスワードがまだ設定されていません。admin.js の冒頭の手順で設定してください。";
      return false;
    }

    if (!(window.crypto && window.crypto.subtle)) {
      messageEl.textContent =
        "このページの開き方ではログインできません。https:// か localhost で開いてください。";
      return false;
    }

    const typed = inputEl.value;
    if (typed === "") {
      messageEl.textContent = "パスワードを入力してください。";
      return false;
    }

    const hash = await window.makeAdminHash(typed);
    inputEl.value = "";

    if (hash === ADMIN_PASSWORD_HASH) {
      adminFails = 0;
      messageEl.textContent = "";
      return true;
    }

    adminFails += 1;
    if (adminFails >= ADMIN_MAX_FAILS) {
      adminFails = 0;
      adminLockUntil = Date.now() + ADMIN_LOCK_MS;
      messageEl.textContent = "パスワードがちがいます。しばらくロックします。";
    } else {
      messageEl.textContent = "パスワードがちがいます。";
    }
    return false;
  }

  // 管理者画面のログイン欄から
  async function tryLogin() {
    if (await checkPassword(adminPasswordInput, adminLoginMessage)) {
      adminUnlocked = true;
      renderAdmin();
    }
  }

  // ユーザー選択画面のログイン欄から(成功したら管理者メニューを開く)
  async function tryLoginFromUserScreen() {
    if (await checkPassword(userAdminInput, userAdminMessage)) {
      adminUnlocked = true;
      openAdmin();
    }
  }

  // ---------- リセット ----------

  function resetFor(kind) {
    if (!adminUnlocked) return;

    const name = adminSelected;
    if (!name) return;

    const labels = {
      target: "単語帳(ターゲット1900)の記録",
      kobun: "古文単語315の記録(テスト範囲を含む)",
      workbook: "ワークブックの記録",
      all: "学習記録のすべて"
    };

    const ok = confirm("「" + name + "」の" + labels[kind] + "をリセットします。元に戻せません。よろしいですか？");
    if (!ok) return;

    const data = getDataFor(name);

    if (kind === "target" || kind === "all") {
      resetBookRecords(data, "target1900", "all");
    }
    if (kind === "kobun" || kind === "all") {
      resetBookRecords(data, "kobun315", "all");
    }
    if (kind === "all") {
      // 学習記録をすべて消すときは、日付・時間帯のテスト設定も確実に戻す
      data.dayOffset = 0;
      data.testSlot = null;
    }
    if (kind === "workbook" || kind === "all") {
      data.workbook = {};
      data.practice = defaultPractice();
    }

    saveDataFor(name, data);
    renderAdmin();
    alert("「" + name + "」の" + labels[kind] + "をリセットしました。");
  }

  function deleteSelectedUser() {
    if (!adminUnlocked || !adminSelected) return;

    // 確認のダイアログは originalDeleteUser の中で出ます
    originalDeleteUser(adminSelected);

    // originalDeleteUser はユーザー選択画面に移るので、管理者画面に戻る
    openAdmin();
  }

  function wipeAll() {
    if (!adminUnlocked) return;

    const typed = prompt(
      "この端末のすべてのユーザーと学習記録を削除します。元に戻せません。\n" +
      "続けるには「全消去」と入力してください。"
    );
    if (typed !== "全消去") return;

    try {
      users.forEach((name) => localStorage.removeItem(STORAGE_DATA_PREFIX + name));
      localStorage.removeItem(STORAGE_USERS_KEY);
      localStorage.removeItem(STORAGE_CURRENT_KEY);
    } catch (e) {
      console.error(e);
    }

    users = [];
    currentUser = null;
    userData = null;
    adminUnlocked = false;

    alert("この端末のデータをすべて消去しました。");
    showUserScreen();
  }

  // ---------- イベント登録 ----------

  adminOpenButton.addEventListener("click", openAdmin);
  adminBackButton.addEventListener("click", leaveAdmin);
  adminLogoutButton.addEventListener("click", leaveAdmin);
  adminLoginButton.addEventListener("click", tryLogin);
  userAdminLoginButton.addEventListener("click", tryLoginFromUserScreen);

  userAdminInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      tryLoginFromUserScreen();
    }
  });

  adminPasswordInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.isComposing) {
      e.preventDefault();
      tryLogin();
    }
  });

  adminUserSelect.addEventListener("change", () => {
    adminSelected = adminUserSelect.value;
    renderAdmin();
  });

  adminResetTarget.addEventListener("click", () => resetFor("target"));
  adminResetKobun.addEventListener("click", () => resetFor("kobun"));
  adminResetWorkbook.addEventListener("click", () => resetFor("workbook"));
  adminResetAll.addEventListener("click", () => resetFor("all"));
  adminDeleteUser.addEventListener("click", deleteSelectedUser);
  adminWipeAll.addEventListener("click", wipeAll);

})();
