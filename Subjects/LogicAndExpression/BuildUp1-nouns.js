// Build Up 1 名詞と冠詞(教科書 pp.16～17)の並べ替え問題
// 正解は公式の解答ではありません(問題文・絵・Hints をもとに作成)。
// LogicAndExpression-workbook.js のあとに読み込みます。
//
// Vision Quest WORKBOOK の「Lesson 2-2 動詞②」の次(Lesson 8 の前)に、
// 「Build Up 1 名詞と冠詞」という1つのセクションとして差し込みます。
// 大問ごとにセクションは分けず、ほかの問題と同じように1つのセクションにまとめています。
// 問題ID(BU1-1-1 など)は学習記録のキーなので、あとから変えないでください。
(function () {
  // [大問-番号, 日本語, 英文, ヒント, 解説, 別解]
  const data = [
    ["1-1", "水は0℃で氷になる。", "Water freezes into ice at zero degrees Celsius.", "「摂氏」Celsius", "water と ice は物質名詞なので無冠詞。0度でも degrees は複数形。"],
    ["1-2", "5つの家族がこのアパートに暮らしている。", "Five families live in this apartment building.", "family の複数形", "family は「子音字＋y」なので families。"],
    ["1-3", "3人の女性がパンを買いに来た。", "Three women came to buy bread.", "woman の複数形／パンは数えられない", "woman の複数形は women。bread は不可算名詞。"],
    ["1-4", "我々の仕事には改善の余地がある。", "There is room for improvement in our work.", "「余地」room", "「余地」の意味の room は不可算名詞。"],
    ["1-5", "彼の芸術作品はすばらしい。", "His works of art are wonderful.", "a work of art「芸術作品」", "「作品」の work は数えられる。複数なので works と are。"],
    ["1-6", "新しい情報をインターネットで見つけるつもりだ。", "I’ll find new information online.", "information は数えられない", "information に a や -s は付けない。"],
    ["1-7", "アドバイスを1つ差し上げてもよろしいですか。", "Could I give you a piece of advice?", "a piece of ～", "advice は不可算名詞。a piece of で数える。"],
    ["1-8", "テレビゲームをするのは楽しい。", "Playing video games is fun.", "「楽しみ」fun", "fun は不可算名詞。動名詞の主語は単数扱い。"],
    ["1-9", "どの家具も木でできている。", "All the furniture is made of wood.", "「家具」furniture", "furniture と wood は不可算名詞。動詞は is。"],
    ["1-10", "父は毎朝、新聞を読む。", "My father reads the newspaper every morning.", "read the newspaper", "毎日とっている新聞は the newspaper と言うことが多い(a newspaper も可)。"],
    ["2-1", "私はコンピューターが(1台)欲しい。", "I want a computer.", "1台なら a を付ける", "computer は可算名詞。"],
    ["2-2", "ソファに座ってください。", "Please have a seat on the sofa.", "「ソファ」sofa 「座る」have a seat", "have a seat で「座る」。"],
    ["2-3", "旅行の写真を見せてくれますか。", "Can you show me some pictures from your trip?", "some ＋ 複数形", "何枚かの写真は some pictures。"],
    ["2-4", "駅で先生に出会いました。", "I met my teacher at the station.", "どの駅か分かるときは the", "at the station で「駅で」。"],
    ["2-5", "鉛筆と消しゴムを持っていますか。", "Do you have a pencil and an eraser?", "母音の音の前は an", "eraser は母音で始まるので an。"],
    ["3-1", "(絵) 農場には羊が5匹います。", "There are five sheep on the farm.", "sheep の複数形", "sheep は単数と複数が同じ形。"],
    ["3-2", "(絵) 鶏肉と魚では、どちらがよろしいですか。", "Which would you like, chicken or fish?", "食材の肉・魚は無冠詞", "料理としての chicken と fish は不可算名詞。"],
    ["3-3", "(絵) 台風はその家に深刻な被害を与えた。", "The typhoon did some serious damage to the house.", "do damage to ～", "damage「被害」は不可算名詞。"],
    ["4-1", "食べ物は人が生きるために必要だ。", "Food is necessary for humans to live.", "be necessary for A to do", "food は不可算名詞。for humans が to live の意味上の主語。"],
    ["4-2", "紙を2枚とってくれますか。", "Can you pass me two pieces of paper?", "two pieces of ～", "paper は不可算名詞。複数は pieces にする。"],
    ["4-3", "寝る前に戸締まりを確実にしなさい。", "Make sure you lock the door before going to bed.", "「確実に…する」make sure that ...", "go to bed「寝る」は無冠詞。"],
    ["4-4", "ごみはそのビニール袋に入れてください。", "Please put the garbage into the plastic bag.", "「ビニール袋」plastic bag", "put A into B「AをBに入れる」。"],
    ["5-1", "お金を貸してくれますか。", "Can you lend me some money?", "lend＋人＋物", "money は不可算名詞。"],
    ["5-2", "お茶を1杯ください。", "Can I have a cup of tea?", "「～をください」Can I have ～?", "tea は a cup of で数える。"],
    ["5-3", "バターはミルクからできている。", "Butter is made from milk.", "「バター」butter／be made from ～", "原料の形が変わるときは from。"],
    ["5-4", "先生は私たちに宿題をたくさん出した。", "Our teacher gave us a lot of homework.", "give＋人＋物", "homework は不可算名詞。"]
  ];

  // label の「大問1-1」は、教科書のどの問題かを小さく表示するためのものです(セクションは分けません)。
  const section = {
    id: "bu1",
    title: "Build Up 1 名詞と冠詞",
    problems: data.map((d) => Object.assign(
      { id: "BU1-" + d[0], label: "大問" + d[0], ja: d[1], answer: d[2], hint: d[3], explain: d[4] },
      d[5] ? { alts: d[5] } : {}
    ))
  };

  // Lesson 2-2 の次に差し込む(見つからないときは最後に置く。順番はテストで確認しています)
  const sections = WORKBOOKS["vision-quest"].sections;
  const at = sections.findIndex((s) => s.id === "l2-2");
  sections.splice(at < 0 ? sections.length : at + 1, 0, section);
})();
