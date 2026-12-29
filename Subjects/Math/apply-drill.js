// stepapp のフォルダ直下で: node apply-drill.js
const fs = require("node:fs");
function edit(file, mark, run) {
  const lines = fs.readFileSync(file, "utf8").split("\n");
  const hits = lines.flatMap((l, i) => (l.includes(mark) ? [i] : []));
  if (hits.length !== 1) throw new Error(`${file}: 目印「${mark}」が ${hits.length} 件のため中止`);
  console.log(`${file} ${run(lines, hits[0])}`);
  fs.writeFileSync(file, lines.join("\n"));
}
if (!fs.readFileSync("index.html", "utf8").includes("Math2-drill.js"))
  edit("index.html", '<script src="admin.js">', (l, i) => {
    l.splice(i, 0, '  <script src="Subjects/Math/Math2-drill.js"></script>' + (l[i].endsWith("\r") ? "\r" : ""));
    return `${i + 1} 行目に挿入`;
  });
if (!fs.readFileSync("app.js", "utf8").includes('course === "数学Ⅱ"'))
  edit("app.js", 'course === "数学C")', (l, i) => {
    l[i] = l[i].replace('course === "数学C")', '(course === "数学C" || course === "数学Ⅱ"))');
    return `${i + 1} 行目を変更`;
  });
