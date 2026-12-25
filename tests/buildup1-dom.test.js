const test = require("node:test");
const assert = require("node:assert/strict");
const { loadApp } = require("./helpers/dom.js");

test("メニューから Build Up 1 を開き、全26問を解ける", async () => {
  const a = await loadApp();
  a.addUser("bu");
  const card = (list, text) => a.click([...a.document.querySelectorAll(list + " .subject")].find((b) => b.textContent.includes(text)));
  a.click(a.document.querySelector('.subject[data-subject="英語"]'));
  card("#course-list", "論理・表現");
  card("#learning-list", "教科書・プリント");
  card("#list-items", "Build Up 1");
  const sections = a.ev('WORKBOOKS["build-up-1"].sections');
  for (let s = 0; s < sections.length; s++) {
    a.click(a.document.querySelectorAll("#workbook-sections .subject")[s]);
    for (const p of sections[s].problems) {
      for (const word of p.answer.split(" ")) {
        a.click([...a.$("reorder-pool").children].find((b) => b.textContent === word));
      }
      a.click("reorder-check-button");
      assert.match(a.$("reorder-feedback-title").textContent, /正解/, p.id);
      a.click("reorder-next-button");
    }
  }
  assert.match(a.$("workbook-summary").textContent, /26 問が完了/);
  assert.deepEqual(a.errors, []);
});
