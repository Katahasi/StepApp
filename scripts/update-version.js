// コミット名の先頭にある「ver.Beta26.33」を読み取って、version.json に書き込みます。
// GitHub Actions(.github/workflows/version.yml)から実行します。
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const PATTERN = /^ver\.Beta\d{2}\.\d+/;

// 新しい順に並んだコミット名から、最初に見つかったバージョンを返す(なければ null)
function findVersion(subjects) {
  for (const subject of subjects) {
    const match = subject.match(PATTERN);
    if (match) return match[0];
  }
  return null;
}

// 内容が変わったときだけ書き込んで true を返す
function writeVersion(file, version) {
  const text = JSON.stringify({ version }, null, 2) + "\n";
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === text) return false;
  fs.writeFileSync(file, text);
  return true;
}

if (require.main === module) {
  const root = path.join(__dirname, "..");
  const log = execFileSync("git", ["log", "-n", "50", "--format=%s"], { cwd: root, encoding: "utf8" });
  const version = findVersion(log.split("\n"));
  if (version) writeVersion(path.join(root, "version.json"), version);
  console.log(version || "バージョン表記のあるコミットがありません");
}

module.exports = { findVersion, writeVersion };
