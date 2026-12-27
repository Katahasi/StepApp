// コミット名からバージョンを読み取り、version.json に書き込む処理を確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { findVersion, writeVersion } = require("../scripts/update-version.js");

test("コミット名の先頭のバージョンを読み取る", () => {
  assert.equal(findVersion(["ver.Beta26.34 テストの追加。"]), "ver.Beta26.34");
});

test("バージョンのないコミット(マージや自動更新)は飛ばして、直近の表記を使う", () => {
  assert.equal(
    findVersion(["version.json を自動更新", "Merge pull request #1", "ver.Beta26.35 修正", "ver.Beta26.34 追加"]),
    "ver.Beta26.35"
  );
  assert.equal(findVersion(["修正 ver.Beta26.1", ""]), null);
});

test("version.json は、内容が変わるときだけ書き換える", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "ver-"));
  const file = path.join(dir, "version.json");
  assert.equal(writeVersion(file, "ver.Beta26.34"), true);
  assert.equal(writeVersion(file, "ver.Beta26.34"), false);
  assert.deepEqual(JSON.parse(fs.readFileSync(file, "utf8")), { version: "ver.Beta26.34" });
  fs.rmSync(dir, { recursive: true });
});
