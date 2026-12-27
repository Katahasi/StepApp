const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

test("Vision Quest を開くと Lesson 2-2 の次に Build Up 1 があり、全26問を解ける", async () => {
  const a = await loadApp();
  a.addUser("bu");
  const cards = (list) => [...a.document.querySelectorAll(list + " .subject")];
  const card = (list, text) => a.click(cards(list).find((b) => b.textContent.includes(text)));

  a.click(a.document.querySelector('.subject[data-subject="英語"]'));
  card("#course-list", "論理・表現");
  card("#learning-list", "教科書・プリント");
  assert.ok(
    !cards("#list-items").some((b) => b.textContent.includes("Build Up 1")),
    "メニューに単独の Build Up 1 が残っています"
  );
  card("#list-items", "Vision Quest");

  // セクション一覧の並び: Lesson 2-2 → Build Up 1 → Lesson 8
  const titles = cards("#workbook-sections").map((b) => b.textContent);
  const at = titles.findIndex((t) => t.includes("Build Up 1"));
  assert.ok(at > 0, "Build Up 1 のセクションがありません");
  assert.ok(titles[at - 1].includes("Lesson 2-2"), "Lesson 2-2 の次ではありません");
  assert.ok(titles[at + 1].includes("Lesson 8"), "Lesson 8 の前ではありません");

  a.click(cards("#workbook-sections")[at]);
  const problems = a.ev('WORKBOOKS["vision-quest"].sections.find((s) => s.id === "bu1").problems');
  assert.equal(problems.length, 26);
  for (const p of problems) {
    for (const word of p.answer.split(" ")) {
      a.click([...a.$("reorder-pool").children].find((b) => b.textContent === word));
    }
    a.click("reorder-check-button");
    assert.match(a.$("reorder-feedback-title").textContent, /正解/, p.id);
    a.click("reorder-next-button");
  }
  assert.match(a.$("workbook-summary").textContent, /26 問が完了/);
  assert.deepEqual(a.errors, []);
  a.finish();
});
