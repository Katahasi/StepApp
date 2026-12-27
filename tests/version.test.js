// version.json が、コミット名と同じ形式で書かれているかを確かめる。
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("version.json のバージョン表記が「ver.Beta26.33」の形式になっている", () => {
  const data = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "version.json"), "utf8"));
  assert.match(data.version, /^ver\.Beta\d{2}\.\d+$/);
});
