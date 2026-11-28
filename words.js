// ターゲット1900 データ
//
// ・TARGET1900_WORDS: 出題する単語(現在は1〜50番)。id は本の見出し番号です。
//     ja  : 日本語の意味(出題時に表示)
//     ref : 類義語・対義語のメモ(答え合わせのときに表示)
//     ex  : 英文。"___" が穴あき部分(答えの単語が入ります)
// ・DISTRACTOR_WORDS: 4択の「まちがいの選択肢」専用の単語(51〜200番と、頭文字 b / l の補充分)。
//     4択は正解の単語と頭文字をそろえて作るため、出題する単語が少ない間の補充用です。
//     出題する単語を増やしたら、この一覧から該当の単語を消してください。
// ・TARGET1900_VERSION: 単語データを差し替えたら数字を上げてください。
//     古い学習記録は、別の単語に結びついてしまわないよう自動でリセットされます。

const TARGET1900_VERSION = 2;

const TARGET1900_WORDS = [
  { id: 1, word: "create", pos: "動詞", ja: "を創り出す；を引き起こす", ex: "The company wants to ___ a new kind of smartphone.", exJa: "その会社は新しい種類のスマートフォンを創り出したいと考えている。" },
  { id: 2, word: "increase", pos: "動詞", ja: "増加する；を増やす", ref: "⇔ decrease", ex: "The number of visitors will ___ in summer.", exJa: "夏には訪問者の数が増えるだろう。" },
  { id: 3, word: "improve", pos: "動詞", ja: "を向上させる；よくなる", ex: "I want to ___ my English by reading every day.", exJa: "私は毎日読書をして英語を上達させたい。" },
  { id: 4, word: "mean", pos: "動詞", ja: "を意味する；（...する）つもりである（to do）", ex: "What do you ___ by that word?", exJa: "その言葉でどういうことを言いたいのですか。" },
  { id: 5, word: "own", pos: "動詞", ja: "を所有している；（事実・罪など）を認める", ex: "My uncle does not ___ a car.", exJa: "私のおじは車を持っていない。" },
  { id: 6, word: "include", pos: "動詞", ja: "を含む", ref: "⇔ exclude", ex: "The price does not ___ tax.", exJa: "その価格には税金は含まれていない。" },
  { id: 7, word: "consider", pos: "動詞", ja: "を見なす；について考える", ex: "Many people ___ him a genius.", exJa: "多くの人が彼を天才だと見なしている。" },
  { id: 8, word: "allow", pos: "動詞", ja: "を許す；を与える；（～を）考慮に入れる（for）", ex: "The school does not ___ students to use phones in class.", exJa: "その学校は授業中に生徒が携帯電話を使うことを許さない。" },
  { id: 9, word: "suggest", pos: "動詞", ja: "を提案する；を暗示する", ex: "I ___ that we start the meeting now.", exJa: "今から会議を始めることを提案します。" },
  { id: 10, word: "produce", pos: "動詞", ja: "を生産する；を取り出す", ex: "This factory can ___ a thousand cars a month.", exJa: "この工場は月に1000台の車を生産できる。" },
  { id: 11, word: "decide", pos: "動詞", ja: "を決める；に決着をつける", ex: "We have to ___ where to go tomorrow.", exJa: "私たちは明日どこへ行くかを決めなければならない。" },
  { id: 12, word: "offer", pos: "動詞", ja: "を提供する，申し出る", ex: "The shop will ___ a discount to new customers.", exJa: "その店は新規の客に割引を提供する予定だ。" },
  { id: 13, word: "require", pos: "動詞", ja: "を要求する；を必要とする", ex: "This job will ___ a lot of patience.", exJa: "この仕事には多くの忍耐が必要になるだろう。" },
  { id: 14, word: "share", pos: "動詞", ja: "を共有する；を分担する", ex: "Let's ___ the cake with everyone.", exJa: "みんなでそのケーキを分けよう。" },
  { id: 15, word: "store", pos: "動詞", ja: "を保存する；を蓄える", ex: "You can ___ the data on a USB drive.", exJa: "そのデータはUSBメモリに保存できる。" },
  { id: 16, word: "tend", pos: "動詞", ja: "傾向がある；を世話する", ex: "Teenagers ___ to stay up late.", exJa: "10代の子は夜更かしをする傾向がある。" },
  { id: 17, word: "concern", pos: "動詞", ja: "〔受身形で〕心配している；〔受身形で〕（～に）関係する（with）；に関連する", ex: "These changes ___ every student in the school.", exJa: "これらの変更は学校のすべての生徒に関係する。" },
  { id: 18, word: "describe", pos: "動詞", ja: "について述べる，を説明する", ex: "Please ___ what happened in detail.", exJa: "何が起きたのかを詳しく説明してください。" },
  { id: 19, word: "involve", pos: "動詞", ja: "を関与させる；を伴う", ex: "The experiment will ___ more than fifty people.", exJa: "その実験には50人以上が関わることになる。" },
  { id: 20, word: "reduce", pos: "動詞", ja: "を減らす；を（～に）変える（to）", ex: "We should ___ the amount of plastic we use.", exJa: "私たちは使うプラスチックの量を減らすべきだ。" },
  { id: 21, word: "design", pos: "動詞", ja: "を設計する；を計画する", ex: "She wants to ___ clothes for children.", exJa: "彼女は子ども服をデザインしたいと思っている。" },
  { id: 22, word: "force", pos: "動詞", ja: "に強いる；を強要する", ex: "Nobody can ___ you to change your mind.", exJa: "誰もあなたに考えを変えるよう強いることはできない。" },
  { id: 23, word: "limit", pos: "動詞", ja: "を制限［規制］する", ex: "The city plans to ___ the number of cars downtown.", exJa: "市は中心街の車の台数を制限する予定だ。" },
  { id: 24, word: "bear", pos: "動詞", ja: "に耐える；を負う；を産む；を（心に）抱く", ref: "≒ endure", ex: "I cannot ___ this heat any longer.", exJa: "私はもうこの暑さに耐えられない。" },
  { id: 25, word: "affect", pos: "動詞", ja: "に影響を及ぼす；を感動させる", ref: "≒ influence", ex: "Stress can ___ your sleep.", exJa: "ストレスは睡眠に影響を及ぼすことがある。" },
  { id: 26, word: "deal", pos: "動詞", ja: "〔deal withで〕を処理する；〔deal inで〕を商う；を分配する", ex: "We must ___ with this problem quickly.", exJa: "私たちはこの問題を早急に処理しなければならない。" },
  { id: 27, word: "avoid", pos: "動詞", ja: "を避ける", ex: "You should ___ eating too much sugar.", exJa: "砂糖を取りすぎるのは避けるべきだ。" },
  { id: 28, word: "relate", pos: "動詞", ja: "を関連づける；（～に）関連する（to）", ex: "It is hard to ___ these two events to each other.", exJa: "この2つの出来事を互いに関連づけるのは難しい。" },
  { id: 29, word: "realize", pos: "動詞", ja: "に気づく；を実現する", ex: "I didn't ___ how late it was.", exJa: "私はそれがどれほど遅い時間か気づかなかった。" },
  { id: 30, word: "encourage", pos: "動詞", ja: "を奨励する；を励ます", ref: "⇔ discourage", ex: "Teachers should ___ students to ask questions.", exJa: "教師は生徒が質問するよう促すべきだ。" },
  { id: 31, word: "compare", pos: "動詞", ja: "を比較する；を（～に）たとえる（to）", ex: "Don't ___ yourself with others.", exJa: "自分を他人と比べてはいけない。" },
  { id: 32, word: "measure", pos: "動詞", ja: "を測る；を（比較して）評価する", ex: "Use a ruler to ___ the length of the desk.", exJa: "定規を使って机の長さを測りなさい。" },
  { id: 33, word: "exist", pos: "動詞", ja: "存在する；生存する", ex: "Do ghosts really ___?", exJa: "幽霊は本当に存在するのだろうか。" },
  { id: 34, word: "mark", pos: "動詞", ja: "に印をつける；を（記号で）示す；に汚れをつける", ex: "Please ___ the correct answer with a pencil.", exJa: "鉛筆で正しい答えに印をつけてください。" },
  { id: 35, word: "challenge", pos: "動詞", ja: "に異議を唱える；（人）に挑む", ex: "Some people ___ the new rule.", exJa: "その新しい規則に異議を唱える人もいる。" },
  { id: 36, word: "depend", pos: "動詞", ja: "頼る；～次第である", ex: "Success will ___ on your effort.", exJa: "成功はあなたの努力次第だ。" },
  { id: 37, word: "object", pos: "動詞", ja: "反対する；（...）と言って反対する（that節）", ex: "Many residents ___ to the plan.", exJa: "多くの住民がその計画に反対している。" },
  { id: 38, word: "demand", pos: "動詞", ja: "を要求する", ex: "The workers ___ higher wages.", exJa: "労働者たちはより高い賃金を要求している。" },
  { id: 39, word: "found", pos: "動詞", ja: "を設立する；（理論など）を（～に基づいて）築く（on）", ex: "He plans to ___ a new school next year.", exJa: "彼は来年、新しい学校を設立する予定だ。" },
  { id: 40, word: "complete", pos: "動詞", ja: "を完成させる，仕上げる", ex: "I need three more days to ___ this report.", exJa: "このレポートを仕上げるには、あと3日必要だ。" },
  { id: 41, word: "idea", pos: "名詞", ja: "考え，思いつき；理解；見解；概念", ex: "That is a great ___!", exJa: "それはすばらしい考えだ！" },
  { id: 42, word: "accord", pos: "名詞", ja: "一致；合意，協定", ex: "The two countries reached an ___ on trade.", exJa: "両国は貿易について合意に達した。" },
  { id: 43, word: "company", pos: "名詞", ja: "会社；〔集合的に〕仲間；（仲間と）一緒にいること；一座", ex: "My sister works for a large ___.", exJa: "私の姉は大きな会社で働いている。" },
  { id: 44, word: "interest", pos: "名詞", ja: "興味；利子；利害", ex: "He has a strong ___ in music.", exJa: "彼は音楽に強い興味を持っている。" },
  { id: 45, word: "research", pos: "名詞", ja: "（～についての）研究，調査（into / on / in）", ex: "Scientists are doing ___ on climate change.", exJa: "科学者たちは気候変動について研究をしている。" },
  { id: 46, word: "cause", pos: "名詞", ja: "原因；理由；大義", ref: "⇔ effect", ex: "What was the ___ of the fire?", exJa: "その火事の原因は何だったのですか。" },
  { id: 47, word: "reason", pos: "名詞", ja: "理由；（...する）根拠（to do）；理性；分別", ex: "Please tell me the ___ for your decision.", exJa: "あなたの決定の理由を教えてください。" },
  { id: 48, word: "effect", pos: "名詞", ja: "影響，効果；結果", ex: "The medicine had a good ___ on her.", exJa: "その薬は彼女によく効いた。" },
  { id: 49, word: "influence", pos: "名詞", ja: "影響（力）", ex: "Friends have a strong ___ on teenagers.", exJa: "友人は10代の若者に強い影響を与える。" },
  { id: 50, word: "situation", pos: "名詞", ja: "状況；（人の置かれた）立場", ex: "The ___ is getting worse every day.", exJa: "状況は日に日に悪化している。" }
];

// 4択のまちがいの選択肢専用(ターゲット1900の51〜200番の英単語)
const DISTRACTOR_WORDS = [
  "environment", "skill", "matter", "view", "value", "species", "thought", "knowledge", "memory", "practice",
  "benefit", "theory", "issue", "experiment", "article", "focus", "subject", "project", "quality", "role",
  "term", "statement", "material", "evidence", "source", "community", "technology", "culture", "appropriate", "likely",
  "possible", "individual", "public", "common", "certain", "similar", "recent", "major", "patient", "particular",
  "physical", "various", "available", "native", "political", "due", "blank", "ancient", "correct", "despite",
  "notice", "refer", "approach", "wonder", "imagine", "recognize", "solve", "occur", "argue", "claim",
  "express", "draw", "waste", "advance", "spread", "prepare", "gain", "achieve", "establish", "supply",
  "suppose", "perform", "prefer", "determine", "treat", "prove", "apply", "mention", "communicate", "contain",
  "contact", "regard", "respect", "search", "connect", "decline", "prevent", "suffer", "survive", "publish",
  "opportunity", "task", "industry", "medium", "economy", "policy", "account", "trade", "model", "figure",
  "cell", "image", "emotion", "stress", "decade", "range", "character", "advantage", "phrase", "damage",
  "impact", "method", "resource", "region", "medicine", "detail", "feature", "function", "access", "item",
  "income", "attitude", "site", "aspect", "structure", "habit", "link", "instance", "positive", "negative",
  "complex", "current", "mental", "specific", "significant", "essential", "official", "financial", "academic", "aware",
  "worth", "potential", "active", "digital", "mobile", "novel", "plastic", "chemical", "necessary", "eventually",
  // 頭文字 b / l の補充(ターゲット1900の201番以降から)
  "balance", "basis", "bill", "budget", "barrier", "legal", "lecture", "lawyer", "loan", "laboratory"
];
