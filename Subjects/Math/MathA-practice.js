// 数学A 練習問題(3TRIALの単元をもとにしたオリジナル)と、毎日の出題・忘却曲線の処理。
// 問題ID(MAP-単元-番号)は学習記録のキー。型や数値は末尾に足し、並べ替えないでください。
const PRACTICE_ID = "math-a-practice";
const LEVEL_NAMES = ["基本", "応用", "発展"];
const LEVEL_UP = 3;    // 今のレベルで連続正解すると次へ
const LEVEL_DOWN = 2;  // 連続で間違えると1つ戻る

(function () {
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const C = (n, r) => fact(n) / fact(r) / fact(n - r);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const frac = (a, b) => (b / gcd(a, b) === 1 ? String(a / gcd(a, b)) : a / gcd(a, b) + "/" + b / gcd(a, b));
  const divisors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0).length;

  // 型: [レベル, 数値の組, (…数値) => [問題, 答え, ヒント, 解説]]
  const units = [
    ["count", "場合の数", [
      [0, [[5,3],[6,2],[7,3],[8,2]], (n,r) => [n+"人から"+r+"人を選んで1列に並べる方法は何通り？", fact(n)/fact(n-r), "順列 nPr", n+"から"+r+"個の数を順に掛けます。"]],
      [0, [[6,2],[7,3],[8,3],[9,2]], (n,r) => [n+"人から"+r+"人を選ぶ方法は何通り？", C(n,r), "組合せ nCr", n+"C"+r+"="+C(n,r)]],
      [1, [[5],[6],[7],[8]], (n) => [n+"人が1列に並ぶとき、特定の2人が隣り合うのは何通り？", fact(n-1)*2, "2人を1まとめにします。", "("+n+"−1)!×2"]],
      [1, [[4,3],[5,3],[5,4]], (a,b) => ["東へ"+a+"区画、北へ"+b+"区画の最短経路は何通り？", C(a+b,a), "北へ進む順番を選びます。", (a+b)+"C"+b]],
      [2, [[6,3],[8,4],[10,5]], (n,r) => [n+"人を"+r+"人ずつの2組に分ける方法は何通り？(組は区別しない)", C(n,r)/2, "区別しないので2!で割ります。", n+"C"+r+"÷2"]],
      [2, [[3,6],[3,8]], (k,n) => ["x+y+z="+n+" を満たす0以上の整数の組は何組？", C(n+k-1,k-1), "○と仕切りで考えます。", (n+2)+"C2"]]]],
    ["prob", "確率", [
      [0, [[5],[6],[7],[8]], (s) => ["2個のさいころの目の和が"+s+"になる確率は？", frac(6-Math.abs(s-7),36), "全部で36通り", "条件に合う目の組を数えます。"]],
      [0, [[2],[3],[4],[5]], (n) => ["硬貨を"+n+"枚投げて、少なくとも1枚が表の確率は？", frac(2**n-1,2**n), "余事象", "1−(1/2)^"+n]],
      [1, [[3,2],[4,2],[4,3],[5,3]], (r,w) => ["赤"+r+"個、白"+w+"個から同時に2個取る。色が異なる確率は？", frac(r*w,C(r+w,2)), "組合せで数えます。", r+"×"+w+"÷"+(r+w)+"C2"]],
      [1, [[3,1],[4,2],[5,2]], (n,k) => ["硬貨を"+n+"回投げて、表がちょうど"+k+"回の確率は？", frac(C(n,k),2**n), "反復試行", n+"C"+k+"÷2^"+n]],
      [2, [[10,3],[10,4],[9,3]], (n,w) => ["当たり"+w+"本を含む"+n+"本のくじを戻さず2本引く。2本目が当たりと分かったとき、1本目も当たりの確率は？", frac(w-1,n-1), "条件付き確率", "P(両方当たり)÷P(2本目が当たり)"]],
      [2, [[2],[4]], (k) => ["さいころを1回投げ、"+k+"以下なら0円、他は600円もらう。期待値は何円？", 600*(6-k)/6, "値×確率の和", "600×("+(6-k)+"/6)"]]]],
    ["tri", "三角形の性質", [
      [0, [[40],[50],[64],[72]], (a) => ["∠A="+a+"°の三角形の内心をIとする。∠BICは何度？", 90+a/2, "90°+A/2", "90+"+a/2]],
      [0, [[6],[9],[12],[15]], (m) => ["中線AM="+m+"の三角形の重心をGとする。AGは？", m*2/3, "重心は中線を2:1に分けます。", m+"×2/3"]],
      [1, [[6,4,5],[8,4,9],[9,6,10],[10,5,9]], (c,b,a) => ["AB="+c+"、AC="+b+"、BC="+a+"。∠Aの二等分線とBCの交点をDとする。BDは？", frac(a*c,b+c), "BD:DC=AB:AC", a+"×"+c+"/("+c+"+"+b+")"]],
      [1, [[35],[50],[70]], (a) => ["鋭角三角形の外心をO、∠A="+a+"°とする。∠OBCは何度？", 90-a, "∠BOC=2A、OB=OC", "(180−2×"+a+")/2"]],
      [2, [[2,3,1,2],[3,4,2,5],[1,2,3,4]], (p,q,r,s) => ["三角形ABCでAD,BE,CFが1点で交わる。AF:FB="+p+":"+q+"、BD:DC="+r+":"+s+"。CE÷EAは？", frac(q*s,p*r), "チェバの定理", "3つの比の積が1"]],
      [2, [[1,2,3,1],[2,3,2,1]], (p,q,r,s) => ["直線が辺AB、辺CAと点F、Eで、辺BCの延長と点Dで交わる。AF:FB="+p+":"+q+"、BD:DC="+r+":"+s+"。CE÷EAは？", frac(q*s,p*r), "メネラウスの定理", "3つの比の積が1"]]]],
    ["circle", "円の性質", [
      [0, [[70],[85],[95],[110]], (a) => ["円に内接する四角形ABCDで∠A="+a+"°。∠Cは何度？", 180-a, "対角の和は180°", "180−"+a]],
      [0, [[40],[55],[65],[72]], (a) => ["接線と弦ABのなす角が"+a+"°。その角内の弧ABに対する円周角は何度？", a, "接弦定理", "接線と弦のなす角に等しい。"]],
      [1, [[3,8,4],[4,6,3],[5,6,3],[2,9,3]], (a,b,c) => ["円の2弦AB,CDが点Pで交わる。PA="+a+"、PB="+b+"、PC="+c+"。PDは？", frac(a*b,c), "方べきの定理", "PA×PB=PC×PD"]],
      [1, [[4,9],[2,8],[3,12]], (a,b) => ["円外の点Pから接線PTと割線PABを引く。PA="+a+"、PB="+b+"。PTは？", Math.sqrt(a*b), "PT²=PA×PB", "√("+a+"×"+b+")"]],
      [2, [[5,2,5],[8,3,13],[9,4,13]], (r,s,d) => ["半径"+r+"と"+s+"の円の中心間距離が"+d+"。共通外接線の接点間の距離は？", Number.isInteger(Math.sqrt(d*d-(r-s)**2)) ? Math.sqrt(d*d-(r-s)**2) : "√"+(d*d-(r-s)**2), "√(d²−(半径の差)²)", "直角三角形を作ります。"]],
      [2, [[4,9],[2,8]], (r,s) => ["半径"+r+"と"+s+"の円が外接する。共通外接線の接点間の距離は？", 2*Math.sqrt(r*s), "中心間距離は半径の和", "2√(r×s)"]]]],
    ["div", "約数と倍数", [
      [0, [[72],[120],[200],[360]], (n) => [n+"の正の約数は何個？", divisors(n), "素因数分解", "(指数+1)を掛けます。"]],
      [0, [[84,126],[96,144],[75,120],[108,180]], (a,b) => [a+"と"+b+"の最大公約数は？", gcd(a,b), "素因数分解か互除法", "共通の素因数を掛けます。"]],
      [1, [[12,18],[24,36],[15,40],[28,42]], (a,b) => [a+"と"+b+"の最小公倍数は？", a*b/gcd(a,b), "積÷最大公約数", a+"×"+b+"÷"+gcd(a,b)]],
      [1, [[150,6],[84,21],[360,10]], (m,n) => ["√("+m+"×n) が自然数になる最小の自然数nは？", n, "素因数の指数を偶数にします。", m+"を素因数分解します。"]],
      [2, [[899,493],[1073,527],[1517,1147]], (a,b) => [a+"と"+b+"の最大公約数は？", gcd(a,b), "ユークリッドの互除法", "余りが0になるまで割ります。"]],
      [2, [[6,72,18],[5,60,15]], (g,l,a) => ["最大公約数"+g+"、最小公倍数"+l+"で、"+g+"<a<b を満たすaは？", a, "a="+g+"a′, b="+g+"b′(互いに素)", "a′b′="+l/g]]]],
    ["int", "割り算と記数法", [
      [0, [[100,7],[250,9],[365,11],[500,13]], (a,m) => [a+"を"+m+"で割った余りは？", a%m, "a=mq+r", a+"="+m+"×"+Math.floor(a/m)+"+"+(a%m)]],
      [0, [[11],[13],[22],[29]], (n) => ["2進数 "+n.toString(2)+" を10進法で表すと？", n, "各位は1,2,4,8,…", "1の位の重みを足します。"]],
      [1, [[7,3,5],[5,3,4],[9,4,7],[11,6,9]], (m,a,b) => ["aを"+m+"で割ると"+a+"余り、bは"+b+"余る。abを"+m+"で割った余りは？", a*b%m, "余りどうしを掛けます。", a+"×"+b+"="+a*b]],
      [1, [[25,3],[47,5],[100,7]], (n,k) => ["10進数"+n+"を"+k+"進法で表すと？", n.toString(k), k+"で割り続けます。", "余りを下から読みます。"]],
      [2, [[2,100,7],[3,50,7],[2,80,11]], (a,n,m) => [a+"^"+n+" を"+m+"で割った余りは？", Array.from({length:n}).reduce((x) => x*a%m, 1), "余りの周期を探します。", "何乗かで余りが1になります。"]],
      [2, [[5,3],[7,4]], (a,b) => [a+"x+"+b+"y=1 の整数解で最小の正のxは？", Array.from({length:b},(_, i) => i+1).find((x) => (a*x-1)%b===0), "xに1から順に代入", a+"x−1が"+b+"の倍数"]]]]
  ];

  WORKBOOKS[PRACTICE_ID] = {
    title: "数学A 練習問題",
    answerMode: "physics",
    sections: units.map(([key, title, types]) => {
      const problems = [];
      types.forEach(([level, sets, make]) => sets.forEach((set) => {
        const [ja, answer, hint, explain] = make(...set);
        problems.push({
          id: "MAP-" + key + "-" + (problems.length + 1), unit: key, level, type: "math",
          label: title + "・" + LEVEL_NAMES[level], ja, answer: String(answer), hint, explain
        });
      }));
      return { id: key, title, problems };
    })
  };
})();

function defaultPractice(saved) {
  return Object.assign({ units: {}, items: {}, plan: null, count: 10, selected: null }, saved);
}

function unitState(practice, key) {
  if (!practice.units[key]) practice.units[key] = { level: 0, ok: 0, ng: 0 };
  return practice.units[key];
}

// 1問の結果: 復習日は単語帳と同じ忘却曲線、レベルは今のレベルの問題だけで判定
function recordPractice(practice, problem, ok, today) {
  const again = !!practice.items[problem.id] && practice.items[problem.id].last === today; // 同じ日の解き直し
  practice.items[problem.id] = scheduleResult(practice.items[problem.id], ok, today, false).record;
  const u = unitState(practice, problem.unit);
  if (again || problem.level !== u.level) return;
  u.ok = ok ? u.ok + 1 : 0;
  u.ng = ok ? 0 : u.ng + 1;
  if (u.ok >= LEVEL_UP && u.level < 2) { u.level += 1; u.ok = 0; }
  if (u.ng >= LEVEL_DOWN && u.level > 0) { u.level -= 1; u.ng = 0; }
}

// 今日の出題: 復習日が来た問題を先に、残りは新しい問題。レベルが低い単元ほど多く配る
function buildPracticeQueue(practice, sections, today, count) {
  const items = practice.items;
  const queue = dueOrder(
    sections.flatMap((s) => s.problems.map((p) => p.id)).filter((id) => items[id] && items[id].due <= today), items
  ).slice(0, count);
  const pools = sections.map((s) => {
    const level = unitState(practice, s.id).level;
    return {
      weight: 3 - level, taken: 0,
      // 今のレベル → 下のレベルの順(上のレベルはまだ出さない)
      ids: s.problems.filter((p) => !items[p.id] && p.level <= level)
        .sort((a, b) => b.level - a.level).map((p) => p.id)
    };
  });
  while (queue.length < count) {
    const rest = pools.filter((p) => p.ids.length);
    if (!rest.length) break;
    const pool = rest.sort((a, b) => a.taken / a.weight - b.taken / b.weight)[0];
    queue.push(pool.ids.shift());
    pool.taken += 1;
  }
  return queue;
}

// ---------- 画面 ----------
function selectedSections() {
  const keys = userData.practice.selected;
  return WORKBOOKS[PRACTICE_ID].sections.filter((s) => !keys || keys.includes(s.id));
}

function todayPractice() {
  const practice = userData.practice;
  const today = todayString();
  if (!practice.plan || practice.plan.date !== today) {
    practice.plan = { date: today, ids: buildPracticeQueue(practice, selectedSections(), today, practice.count) };
    saveUserData();
  }
  const left = practice.plan.ids.filter((id) => !(practice.items[id] && practice.items[id].last === today));
  return { total: practice.plan.ids.length, left };
}

function renderPracticePanel() {
  const panel = document.getElementById("practice-panel");
  panel.hidden = activeWorkbookId !== PRACTICE_ID;
  if (panel.hidden) return;
  const practice = userData.practice;
  const { total, left } = todayPractice();
  document.getElementById("practice-summary").textContent =
    "今日: " + (total - left.length) + " / " + total + " 問　" +
    WORKBOOKS[PRACTICE_ID].sections.map((s) => s.title + "=" + LEVEL_NAMES[unitState(practice, s.id).level]).join("、");
  document.getElementById("practice-start").disabled = left.length === 0;
  document.getElementById("practice-count").value = String(practice.count);
  const box = document.getElementById("practice-units");
  box.innerHTML = "";
  WORKBOOKS[PRACTICE_ID].sections.forEach((s) => {
    const on = selectedSections().includes(s);
    const chip = document.createElement("button");
    chip.className = "chip" + (on ? " active" : "");
    chip.textContent = s.title;
    chip.addEventListener("click", () => {
      const keys = selectedSections().map((x) => x.id);
      const next = on ? keys.filter((k) => k !== s.id) : keys.concat(s.id);
      if (!next.length) return;
      practice.selected = next;
      practice.plan = null;
      renderPracticePanel();
    });
    box.appendChild(chip);
  });
}

function startPractice() {
  const all = WORKBOOKS[PRACTICE_ID].sections.flatMap(sectionProblems);
  const problems = todayPractice().left.map((id) => all.find((p) => p.id === id));
  if (problems.length) beginPhysics(problems, "今日の練習", "section", 0);
}

document.getElementById("practice-start").addEventListener("click", startPractice);
document.getElementById("practice-count").addEventListener("change", (e) => {
  userData.practice.count = Number(e.target.value);
  userData.practice.plan = null;
  saveUserData();
  renderPracticePanel();
});
