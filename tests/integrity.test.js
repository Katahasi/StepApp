// app.js / admin.js が参照する DOM の ID が、すべて index.html にあるかを確かめる。
// (ID が1つ足りないだけで、画面を開いた瞬間に例外になるため)
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const read = (f) => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
const html = read("index.html");

function referencedIds(source) {
  const ids = new Set();
  for (const m of source.matchAll(/getElementById\(\s*["'`]([^"'`]+)["'`]\s*\)/g)) ids.add(m[1]);
  for (const m of source.matchAll(/querySelector(?:All)?\(\s*["'`]#([A-Za-z0-9_-]+)/g)) ids.add(m[1]);
  return [...ids];
}

for (const file of ["app.js", "admin.js"]) {
  test(file + " の getElementById は、すべて index.html に存在する", () => {
    const ids = referencedIds(read(file));
    assert.ok(ids.length > 10, "ID を抽出できていません");
    const missing = ids.filter((id) => !html.includes('id="' + id + '"'));
    assert.deepEqual(missing, [], "index.html に無い ID: " + missing.join(", "));
  });
}

test("index.html の id は重複していない", () => {
  const seen = {};
  for (const m of html.matchAll(/\sid="([^"]+)"/g)) seen[m[1]] = (seen[m[1]] || 0) + 1;
  const dup = Object.keys(seen).filter((k) => seen[k] > 1);
  assert.deepEqual(dup, []);
});

test("index.html が読み込む .js ファイルは、すべて実在する", () => {
  const srcs = [...html.matchAll(/<script\s+src="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(srcs.includes("app.js") && srcs.includes("admin.js"));
  for (const src of srcs) {
    assert.ok(fs.existsSync(path.join(__dirname, "..", src)), "ファイルがありません: " + src);
  }
});
