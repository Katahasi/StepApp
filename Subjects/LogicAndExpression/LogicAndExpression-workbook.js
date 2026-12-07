// ワークブック(並べ替え問題)のデータ
//
// WORKBOOKS["vision-quest"] が「論理・表現 ＞ 教科書・プリント ＞ Vision Quest WORKBOOK」の問題です。
// 「ワークブック解答（2学期期末）」の Exercises を、並べ替え問題にしてあります。
//   ・答えの英文は、解答に書かれている英文です(解答に「[ ]」で別の言い方が書かれている問題は、先頭の言い方にしています)。
//   ・日本語の問題文は、解答集に載っていなかったため、答えの英文に合わせて付けたものです。
//   ・hint(重要な構文)と explain(解説)は、解答集の【解説】をもとに短くまとめたものです。
//
// 問題の書き方:
//   {
//     id: "L11-E1-1a",               // 問題の番号(学習記録のキーなので、あとから変えないでください)
//     label: "Exercises 1 - 1a",     // ワークブックのどの問題か(問題文の下に小さく表示)
//     ja: "日本語の問題文",
//     answer: "正しい英文",          // 語句はスペースで区切られ、シャッフルして表示されます
//     hint: "重要な構文など",        // 「わからない」を1回押したときに表示
//     explain: "解説",               // 「わからない」を2回押したとき(または答えのあと)に表示
//     words: ["...", "..."],        // (省略可) 表示する語句を自分で指定したいとき(余分な語句を入れたいときなど)
//     alts: ["...", "..."]          // (省略可) ほかにも正解にしたい英文(同じ語句の並べ替えのみ)
//   }

const WORKBOOKS = {
  "vision-quest": {
    title: "Vision Quest WORKBOOK",
    sections: [

      // ===== Lesson 1-1 主語①(ワークブック本体 pp.6～7) =====
      {
        id: "l1-1",
        title: "Lesson 1-1 主語①",
        problems: [
          {
            id: "L11-E1-1a", label: "Exercises 1 - 1a　人(she)を主語にして",
            ja: "彼女は青い目をしている。",
            answer: "She has blue eyes.",
            hint: "人(she)を主語にして〈S have[has] ～〉「～を持っている」",
            explain: "体の特徴を表すときは、人を主語にして has（持っている）を使うことが多い。目は2つなので eyes と複数形にする。"
          },
          {
            id: "L11-E1-1b", label: "Exercises 1 - 1b　「彼女の目」を主語にして",
            ja: "彼女の目は青い。",
            answer: "Her eyes are blue.",
            hint: "「彼女の目」を主語にする（名詞＋be動詞＋形容詞）",
            explain: "「彼女の目」を主語にした文。eyes は複数形なので be 動詞は are になる。"
          },
          {
            id: "L11-E1-2a", label: "Exercises 1 - 2a　人(we)を主語にして",
            ja: "私たちの家にはテレビが2台ある。",
            answer: "We have two TVs in our house.",
            hint: "人(we)を主語にして〈S have ～〉",
            explain: "「(我が家の主である)私たちが2台のテレビを持っている」と考える。人を主語にして have を使う。"
          },
          {
            id: "L11-E1-2b", label: "Exercises 1 - 2b　There are ～ を使って",
            ja: "私たちの家にはテレビが2台ある。",
            answer: "There are two TVs in our house.",
            hint: "〈There＋be動詞＋主語〉「～がある」",
            explain: "〈There＋be 動詞＋主語〉で「我が家には2台のテレビがある」。主語 two TVs が複数なので be 動詞は are。"
          },
          {
            id: "L11-E1-3a", label: "Exercises 1 - 3a　「このクラス」を主語にして",
            ja: "このクラスには男の子が数人いる。",
            answer: "This class has a few boys.",
            hint: "集団や場所を主語に〈S have[has] ～〉「Sに～がいる」",
            explain: "「このクラス」を主語にして、〈S has ～〉で「～がいる」を表せる。This class は単数なので has。"
          },
          {
            id: "L11-E1-3b", label: "Exercises 1 - 3b　There are ～ を使って",
            ja: "このクラスには男の子が数人いる。",
            answer: "There are a few boys in this class.",
            hint: "〈There＋be動詞＋主語〉「～がいる[ある]」",
            explain: "〈There＋be 動詞＋主語〉の文。主語 a few boys が複数なので are。"
          },
          {
            id: "L11-E1-3c", label: "Exercises 1 - 3c",
            ja: "このクラスの男の子の数は少ない。",
            answer: "The number of boys in this class is small.",
            hint: "the number of ～「～の数」を主語にする",
            explain: "「男の子の数」を主語にした、やや硬い書き言葉の表現。主語は the number（単数）なので動詞は is。"
          },
          {
            id: "L11-E2-1", label: "Exercises 2 - 1",
            ja: "昨夜、私は悪い夢を見た。",
            answer: "I had a bad dream last night.",
            hint: "日本語で省略された主語を補う（自分のことなら I）",
            explain: "日本語は自分のことを述べるときに主語を省略しがちだが、英語は主語が必要。この文の主語は I。"
          },
          {
            id: "L11-E2-2", label: "Exercises 2 - 2",
            ja: "(人は)他人を変えることはできない。",
            answer: "You can’t change others.",
            hint: "一般の人々を表す you（または we）を主語にする",
            explain: "一般の人々を示す you が主語。相手に助言する場合は you を使う。"
          },
          {
            id: "L11-E2-3", label: "Exercises 2 - 3",
            ja: "私たちは法律に従わなければならない。",
            answer: "We must obey the law.",
            hint: "自分を含めた一般の人々は we を主語にする",
            explain: "自分を含めて言う場合は we。obey は「～に従う」。"
          },
          {
            id: "L11-E2-4", label: "Exercises 2 - 4",
            ja: "タイでは4月に新年を祝う。",
            answer: "They celebrate the New Year in April in Thailand.",
            hint: "外国の人々のことを話すときは they を主語にする",
            explain: "外国のことを日本人が話すときは、その国の一般の人々を they で表す。"
          },
          {
            id: "L11-E2-5", label: "Exercises 2 - 5",
            ja: "まっすぐ行けば、そのショッピングモールが見つかりますよ。",
            answer: "Go straight, and you’ll find the mall.",
            hint: "〈命令文＋and ...〉「～しなさい、そうすれば...」",
            explain: "モールを見つけるのは道を尋ねている相手なので主語は you。命令文のあとに and で結果を続ける。"
          },
          {
            id: "L11-E3-1", label: "Exercises 3 - 1",
            ja: "昨日は月曜日でした。",
            answer: "It was Monday yesterday.",
            hint: "時間・曜日を表す it（日本語には訳さない）",
            explain: "時間（曜日）を表す it の文。昨日のことなので be 動詞は過去形の was。"
          },
          {
            id: "L11-E3-2", label: "Exercises 3 - 2",
            ja: "今日はあまり暑くありませんよね。",
            answer: "It isn’t very hot today, is it?",
            hint: "寒暖を表す it ＋ 付加疑問文",
            explain: "寒暖を表す it が主語。否定文のあとに肯定形の付加疑問（is it?）を付けて同意を求める。"
          },
          {
            id: "L11-E3-3", label: "Exercises 3 - 3",
            ja: "市役所まで遠いですか。",
            answer: "Is it far to City Hall?",
            hint: "距離を表す it",
            explain: "距離を表す it の疑問文。be 動詞を文の先頭に出す。"
          },
          {
            id: "L11-E3-4", label: "Exercises 3 - 4",
            ja: "あなたの番です。",
            answer: "It’s your turn.",
            hint: "状況を表す it（turn は「順番」）",
            explain: "漠然とした状況を表す it を主語にして「あなたの番です」。"
          },
          {
            id: "L11-E3-5", label: "Exercises 3 - 5",
            ja: "暗くなってきています。",
            answer: "It’s getting dark.",
            hint: "明暗を表す it ＋ get「～になる」の現在進行形",
            explain: "明暗を表す it が主語。変化を表す get を現在進行形で使うと「～になってきている」。"
          },
          {
            id: "L11-E3-6", label: "Exercises 3 - 6",
            ja: "明日は忙しくなるでしょう。",
            answer: "It will be busy tomorrow.",
            hint: "状況を表す it ＋ will（未来）",
            explain: "tomorrow があるので未来の will を使う。状況を表す it が主語。"
          },
          {
            id: "L11-E4-1", label: "Exercises 4 (Description) - 1",
            ja: "昨日、雨がたくさん降った。",
            answer: "It rained a lot yesterday.",
            hint: "「雨」を主語にせず、天候を表す it を主語にする",
            explain: "rain は自動詞で「雨が降る」。a lot は副詞で「たくさん」。"
          },
          {
            id: "L11-E4-2", label: "Exercises 4 (Description) - 2",
            ja: "彼らは全力を尽くした。",
            answer: "They did their best.",
            hint: "自分と相手を含まない人たちは they で表す",
            explain: "3人称複数の they を主語にする。do one’s best は「全力を尽くす」。"
          },
          {
            id: "L11-E4-3", label: "Exercises 4 (Description) - 3",
            ja: "ブラジルではポルトガル語が話されている。",
            answer: "They speak Portuguese in Brazil.",
            hint: "外国の人々のことは they を主語に（能動態で）",
            explain: "「ポルトガル語が話されている」を、they を主語にした能動態で表す。"
          },
          {
            id: "L11-E5-1", label: "Exercises 5 (Expressions) - 1",
            ja: "外国で勉強している学生の数が減ってきている。",
            answer: "The number of students studying abroad is decreasing.",
            hint: "the number of ～「～の数」を主語に（動詞は単数扱い）",
            explain: "日本語で「数」と言わなくても、英語では the number of ～ を主語にする。主語は the number なので is。"
          },
          {
            id: "L11-E5-2", label: "Exercises 5 (Expressions) - 2",
            ja: "犬が好きな人もいれば、猫のほうが好きな人もいる。",
            answer: "Some people like dogs, and others prefer cats.",
            hint: "〈Some (people) ～, others ...〉「～する人もいれば...する人もいる」",
            explain: "Some ～, others ... で対比を表す。prefer は「～をより好む」。"
          },
          {
            id: "L11-E5-3", label: "Exercises 5 (Expressions) - 3",
            ja: "猫を飼う人の数が増えている。",
            answer: "The number of cat owners is increasing.",
            hint: "the number of ～ を主語にする",
            explain: "「猫を飼う人の数」を主語にする。the number が主語なので動詞は is。"
          },
          {
            id: "L11-E5-4", label: "Exercises 5 (Expressions) - 4",
            ja: "私のスマートフォンは調子が悪い。",
            answer: "There is something wrong with my smartphone.",
            hint: "〈There is something wrong with ～〉「～の調子が悪い」",
            explain: "something は単数扱いなので is。この形で「～の調子が悪い」を表す。"
          },
          {
            id: "L11-E6-1", label: "Exercises 6 (英作文) - 1",
            ja: "今夜は雪が降るでしょう。",
            answer: "It will snow tonight.",
            hint: "天候を表す it を主語に（「今夜は」を主語にしない）",
            explain: "snow は動詞で「雪が降る」。tonight を主語にしないこと。"
          },
          {
            id: "L11-E6-2", label: "Exercises 6 (英作文) - 2",
            ja: "今日、私はレストランで昼食を食べた。",
            answer: "I ate lunch at a restaurant today.",
            hint: "自分のことは主語 I（「今日」を主語にしない）",
            explain: "自分のことを述べた文なので主語は I。today を主語にしないこと。"
          },
          {
            id: "L11-E6-3", label: "Exercises 6 (英作文) - 3",
            ja: "公園にはとても人気のある木がある。",
            answer: "There is a very popular tree in the park.",
            hint: "〈There＋be動詞＋主語〉「～がある」",
            explain: "〈There＋be 動詞＋主語〉で表す。場所の the park を主語にした文でも表せる。"
          },
          {
            id: "L11-E6-4", label: "Exercises 6 (英作文) - 4",
            ja: "私たちは地震を予知できない。",
            answer: "We can’t predict earthquakes.",
            hint: "一般の人々を表す we（または you）を主語にする",
            explain: "一般の人々を示す we が主語。predict は「～を予測する」。"
          },
        ]
      },

      // ===== Lesson 1-2 主語②(ワークブック本体 pp.9～10) =====
      {
        id: "l1-2",
        title: "Lesson 1-2 主語②",
        problems: [
          {
            id: "L12-E1-1", label: "Exercises 1 - 1",
            ja: "テーブルの下のバッグは彼女のものです。",
            answer: "The bag under the table is hers.",
            hint: "名詞を後ろから修飾する語句がつく名詞句が主語",
            explain: "「テーブルの下のバッグ」が主語。日本語と語順が逆で、under the table が bag を後ろから修飾する。"
          },
          {
            id: "L12-E1-2", label: "Exercises 1 - 2",
            ja: "太陽から3番目の惑星は地球です。",
            answer: "The third planet from the sun is the earth.",
            hint: "「太陽から3番目の惑星」という名詞句が主語",
            explain: "序数 third と from the sun を使った名詞句が主語になる。"
          },
          {
            id: "L12-E1-3", label: "Exercises 1 - 3",
            ja: "愛することは生きることだ。",
            answer: "To love is to live.",
            hint: "不定詞の名詞的用法（～すること）が主語になる",
            explain: "「愛すること」を不定詞 to love で表し、「生きること」も to live で表す。"
          },
          {
            id: "L12-E1-4", label: "Exercises 1 - 4",
            ja: "ペットボトルをリサイクルすることは環境にとって重要だ。",
            answer: "Recycling plastic bottles is important for the environment.",
            hint: "動名詞（doing）が主語になる",
            explain: "「ペットボトルをリサイクルすること」を動名詞句で表す。動名詞句は単数扱いなので is。"
          },
          {
            id: "L12-E1-5", label: "Exercises 1 - 5",
            ja: "英語で映画を見ることは勉強のよい方法だ。",
            answer: "Watching movies in English is a good way to study.",
            hint: "動名詞が主語。「～する方法」は a way to do",
            explain: "主語になる名詞句を動名詞で表す。注意して見る場合は see より watch を使う。"
          },
          {
            id: "L12-E2-1", label: "Exercises 2 - 1",
            ja: "その夜、彼がそこへ行くのは不可能だった。",
            answer: "It was impossible for him to go there that night.",
            hint: "〈It is ... for A to do〉「Aが～するのは...だ」（形式主語 it）",
            explain: "形式主語 it を使い、真主語は to go there that night。不定詞の意味上の主語は for him。"
          },
          {
            id: "L12-E2-2", label: "Exercises 2 - 2",
            ja: "彼が彼女を愛していることは明らかだ。",
            answer: "It is clear that he loves her.",
            hint: "〈It is ... that S’＋V’〉「S’がV’するのは...だ」",
            explain: "真主語は名詞節 that he loves her。形式主語 it で文頭を軽くする。"
          },
          {
            id: "L12-E2-3", label: "Exercises 2 - 3",
            ja: "彼女がコンテストに勝つかどうかは確かではない。",
            answer: "It’s not certain whether she will win the contest.",
            hint: "〈It is ... whether S’＋V’〉「～かどうかは...だ」",
            explain: "真主語は whether 節。主語になる名詞節では if ではなく whether を使う。"
          },
          {
            id: "L12-E2-4", label: "Exercises 2 - 4",
            ja: "小さな子どもが一人で外出するのは危険だ。",
            answer: "It’s dangerous for little children to go out alone.",
            hint: "〈It is ... for A to do〉",
            explain: "It’s は It is の短縮形。真主語は to go out alone。"
          },
          {
            id: "L12-E2-5", label: "Exercises 2 - 5",
            ja: "ここに招いてくれて、たいへんありがとうございます。",
            answer: "It’s very kind of you to invite me here.",
            hint: "〈It is ... of A to do〉（人の性質を表す形容詞は of を使う）",
            explain: "kind のように人の性質を表す形容詞のときは、意味上の主語を for ではなく of＋人 で表す。"
          },
          {
            id: "L12-E3-1a", label: "Exercises 3 - 1a",
            ja: "今あなたは東京に住んでいます。",
            answer: "Now, you live in Tokyo.",
            hint: "副詞 Now のあとにコンマ。主語は you",
            explain: "ふつうの文。次の文（What brought you here?）が無生物主語の文になる。"
          },
          {
            id: "L12-E3-1b", label: "Exercises 3 - 1b",
            ja: "どうしてここに来ましたか。",
            answer: "What brought you here?",
            hint: "無生物主語：what（何が）を主語に「何があなたをここに連れて来たか」",
            explain: "主語 what から「何があなたをここに連れて来たのか」と考える。Why did you come here? と同じ意味。"
          },
          {
            id: "L12-E3-2", label: "Exercises 3 - 2",
            ja: "ネットショッピングで20ドル節約できるでしょう。",
            answer: "Shopping online will save you 20 dollars.",
            hint: "〈S save＋人＋金・時間〉「Sが(人)に～を節約させる」",
            explain: "無生物主語の文。「ネットショッピングがあなたに20ドルを節約させる」と考える。"
          },
          {
            id: "L12-E3-3", label: "Exercises 3 - 3",
            ja: "その報告書によると、2歳の子どもでさえタブレットパソコンを使うことができる。",
            answer: "The report shows even two-year-old children can use a tablet PC.",
            hint: "〈S show (that) ～〉「Sによると～」",
            explain: "「その報告書は～を示す」→「報告書によると～」。show の目的語は that 節（that は省略されている）。"
          },
          {
            id: "L12-E3-4", label: "Exercises 3 - 4",
            ja: "大雨のため、昨夜、電車は出発できなかった。",
            answer: "The heavy rain prevented the train from leaving last night.",
            hint: "〈S prevent O from doing〉「SはOが～するのを妨げる」",
            explain: "「大雨が電車の出発を妨げた」と考える無生物主語の文。from のあとは動名詞。"
          },
          {
            id: "L12-E3-5", label: "Exercises 3 - 5",
            ja: "このソフトのおかげで、より簡単にほかの人たちとコミュニケーションがとれる。",
            answer: "This software enables us to communicate with others more easily.",
            hint: "〈S enable O to do〉「SはOが～するのを可能にする」",
            explain: "「このソフトが私たちが～するのを可能にする」→「このソフトのおかげで～できる」。"
          },
          {
            id: "L12-E3-6", label: "Exercises 3 - 6",
            ja: "地球温暖化のせいで、極地の氷の多くが溶けるだろう。",
            answer: "Global warming will cause much of the polar ice to melt.",
            hint: "〈S cause O to do〉「SのせいでOは～する」",
            explain: "「地球温暖化が極地の氷の多くを溶けさせる」と考える。cause O to do の形。"
          },
          {
            id: "L12-E4-1", label: "Exercises 4 (Description) - 1",
            ja: "新聞によると、大統領は日本を訪問する。",
            answer: "The newspaper says the President will visit Japan.",
            hint: "〈S say (that) ...〉「Sによると...」",
            explain: "「新聞は～と言っている」→「新聞によると～」。say の目的語は that 節（that は省略可）。"
          },
          {
            id: "L12-E4-2", label: "Exercises 4 (Description) - 2",
            ja: "彼女は誕生日カードを喜んだ。",
            answer: "The birthday card made her glad.",
            hint: "〈S make O＋C〉「SはOを～にする」",
            explain: "「誕生日カードが彼女をうれしくさせた」と考える。make O C の形。"
          },
          {
            id: "L12-E4-3", label: "Exercises 4 (Description) - 3",
            ja: "このバスで駅に行けます。",
            answer: "This bus will take you to the station.",
            hint: "「このバスがあなたを駅へ連れて行く」と考える",
            explain: "this bus を主語にした無生物主語の文。take＋人＋to ～ で「(人)を～へ連れて行く」。"
          },
          {
            id: "L12-E5-1", label: "Exercises 5 (Expressions) - 1",
            ja: "そのジグソーパズルを完成させるのに2週間かかった。",
            answer: "It took me two weeks to complete the jigsaw puzzle.",
            hint: "〈It takes＋人＋時間＋to do〉「(人)が～するのに...かかる」",
            explain: "時間がかかるときは It takes ～。過去の文なので took になる。"
          },
          {
            id: "L12-E5-2", label: "Exercises 5 (Expressions) - 2",
            ja: "彼女が賛成するかどうかは重要ではない。",
            answer: "It doesn’t matter whether she agrees or not.",
            hint: "形式主語 it ＋ whether ～ or not",
            explain: "真主語は whether she agrees or not。matter は自動詞で「重要である」。"
          },
          {
            id: "L12-E5-3", label: "Exercises 5 (Expressions) - 3",
            ja: "電子辞書を修理するのに5,000円かかった。",
            answer: "It cost me 5,000 yen to repair my electronic dictionary.",
            hint: "〈It costs＋人＋費用＋to do〉「(人)が～するのに...の費用がかかる」",
            explain: "費用がかかるときは It costs ～。過去の文でも cost の形は変わらない（cost-cost-cost）。"
          },
          {
            id: "L12-E5-4", label: "Exercises 5 (Expressions) - 4",
            ja: "図書館へは歩いて5分です。",
            answer: "It’s a five-minute walk to the library.",
            hint: "a five-minute walk「5分間の歩行」＋状況を表す it",
            explain: "「図書館へは5分間の歩行です」と考える。five-minute のあとの minute は単数形。"
          },
          {
            id: "L12-E6-1", label: "Exercises 6 (英作文) - 1",
            ja: "食べ過ぎは健康に悪い。",
            answer: "Eating too much is bad for your health.",
            hint: "動名詞の主語（「食べ過ぎ」は eat too much を動名詞に）",
            explain: "「食べ過ぎ」を動名詞句 Eating too much で表す。形式主語 it を使った文でも表せる。"
          },
          {
            id: "L12-E6-2", label: "Exercises 6 (英作文) - 2",
            ja: "病気のため、彼は旅行に行けなかった。",
            answer: "His illness prevented him from traveling.",
            hint: "〈S prevent O from doing〉（無生物主語）",
            explain: "「彼の病気が彼が旅行するのを妨げた」と考える。keep / stop でも同じ形。"
          },
          {
            id: "L12-E6-3", label: "Exercises 6 (英作文) - 3",
            ja: "彼女が宿題を手伝ってくれたのは親切だった。",
            answer: "It was nice of her to help me with my homework.",
            hint: "〈It is ... of A to do〉（人の性質を表す形容詞は of を使う）",
            explain: "nice のように人の性質を表す形容詞なので of her。help＋人＋with ～ で「(人)の～を手伝う」。"
          },
          {
            id: "L12-E6-4", label: "Exercises 6 (英作文) - 4",
            ja: "私の好きなアーティストの最新アルバムが発売中です。",
            answer: "My favorite artist’s latest album is now on sale.",
            hint: "長い名詞句が主語になる。「発売中」は on sale",
            explain: "My favorite artist’s latest album という長い名詞句が主語。on sale は「発売中」。"
          },
        ]
      },

      // ===== Lesson 2-1 動詞①(ワークブック本体 pp.14～15) =====
      {
        id: "l2-1",
        title: "Lesson 2-1 動詞①",
        problems: [
          {
            id: "L21-E1-1", label: "Exercises 1 - 1",
            ja: "トマトはすくすく育った。",
            answer: "The tomatoes grew quickly.",
            hint: "grow は自動詞「育つ」（SV）。grow-grew-grown",
            explain: "grow は自動詞で「育つ」の意味。過去形は grew。"
          },
          {
            id: "L21-E1-2", label: "Exercises 1 - 2",
            ja: "私たちは毎年トマトを育てている。",
            answer: "We grow tomatoes every year.",
            hint: "grow は他動詞「～を育てる」（SVO）",
            explain: "grow の他動詞用法で「～を育てる」。tomatoes が目的語。"
          },
          {
            id: "L21-E1-3", label: "Exercises 1 - 3",
            ja: "彼女の本はよく売れた。",
            answer: "Her book sold well.",
            hint: "sell を自動詞で「(物が)売れる」。sell-sold-sold",
            explain: "物を主語にして sell を自動詞で使うと「売れる」の意味になる。過去形は sold。"
          },
          {
            id: "L21-E1-4", label: "Exercises 1 - 4",
            ja: "その店はなんでも売っているそうだ。",
            answer: "They say that store sells everything.",
            hint: "〈They say (that) ...〉「...だと言われている」＋ sell は他動詞",
            explain: "They say (that) ... で「...だと言われている」。sell は他動詞で「～を売る」。"
          },
          {
            id: "L21-E2-1", label: "Exercises 2 - 1",
            ja: "祖母は新しいドレスを作る予定だ。",
            answer: "My grandmother is going to make a new dress.",
            hint: "make「～を作る」は SVO。be going to ～ で予定",
            explain: "make は SVO の文型で「～を作る」。SVOO にすると「(人)のために～を作る」になる。"
          },
          {
            id: "L21-E2-2", label: "Exercises 2 - 2",
            ja: "彼が引っ越したことを私は知らなかった。",
            answer: "I didn’t know that he had moved.",
            hint: "know の目的語に that 節。過去より前のことは過去完了",
            explain: "目的語が名詞節（that he had moved）。知らなかった時点より前のことなので had moved。"
          },
          {
            id: "L21-E2-3", label: "Exercises 2 - 3",
            ja: "またお会いできることを願っています。",
            answer: "I hope to see you again.",
            hint: "「～したい」は hope to do / want to do",
            explain: "hope to do で「～したい（と願う）」。「と思います」を I think で表す必要はない。"
          },
          {
            id: "L21-E2-4", label: "Exercises 2 - 4",
            ja: "ハイキングに行ったことを覚えていますか。",
            answer: "Do you remember going hiking?",
            hint: "remember doing「～したことを覚えている」",
            explain: "remember は動名詞も不定詞もとる。remember doing は「～したことを覚えている」、remember to do は「忘れずに～する」。"
          },
          {
            id: "L21-E2-5", label: "Exercises 2 - 5",
            ja: "そのスカートをいつ買ったか思い出せない。",
            answer: "I don’t remember when I bought the skirt.",
            hint: "間接疑問文（疑問詞＋S’＋V’）が目的語になる",
            explain: "remember の目的語に疑問詞 when の名詞節がくる。語順は when＋S＋V。"
          },
          {
            id: "L21-E3-1", label: "Exercises 3 - 1",
            ja: "しばらくの間、ノートを貸してくれませんか。",
            answer: "Can you lend me your notebook for a while?",
            hint: "SVOO〈lend＋人＋物〉「(人)に(物)を貸す」",
            explain: "SVOO では人を先、物を後に置く。for a while は「しばらくの間」。"
          },
          {
            id: "L21-E3-2", label: "Exercises 3 - 2",
            ja: "できるだけ早く荷物を送ってください。",
            answer: "Please send me the package as soon as you can.",
            hint: "SVOO〈send＋人＋物〉。as soon as you can「できるだけ早く」",
            explain: "send＋人＋物 の語順。as soon as you can ＝ as soon as possible。"
          },
          {
            id: "L21-E3-3", label: "Exercises 3 - 3",
            ja: "彼女にどこの出身か尋ねてみよう。",
            answer: "Let’s ask her where she’s from.",
            hint: "〈ask＋人＋疑問詞節〉（間接疑問文は S’＋V’ の語順）",
            explain: "ask＋人＋where she’s from の間接疑問文。「尋ねる」の意味で hear や listen は使えない。"
          },
          {
            id: "L21-E3-4", label: "Exercises 3 - 4",
            ja: "先生は私たちに数学の勉強の仕方を教えてくれた。",
            answer: "Our teacher taught us how to study math.",
            hint: "〈teach＋人＋how to do〉「(人)に～の仕方を教える」",
            explain: "how to do は「～する方法」。teach の過去形は taught。"
          },
          {
            id: "L21-E3-5", label: "Exercises 3 - 5",
            ja: "父は私に、もっと野菜を食べるべきだと言った。",
            answer: "My father told me I should eat more vegetables.",
            hint: "〈tell＋人＋that節〉「(人)に～と伝える」（that は省略可）",
            explain: "tell＋人＋(that) ～ の形。同じ意味を My father told me to eat more vegetables. と不定詞でも表せる。"
          },
          {
            id: "L21-E4-1", label: "Exercises 4 (Description) - 1",
            ja: "その店員は私に地図を見せた。",
            answer: "The clerk showed me a map.",
            hint: "SVOO〈show＋人＋物〉「(人)に(物)を見せる」",
            explain: "show＋人＋物 の語順。"
          },
          {
            id: "L21-E4-2", label: "Exercises 4 (Description) - 2",
            ja: "彼は禁煙することを決めた。",
            answer: "He decided to quit smoking.",
            hint: "decide to do「～することを決める」。「禁煙する」は quit smoking",
            explain: "decide の目的語は不定詞。quit（または stop）＋動名詞で「～をやめる」。"
          },
          {
            id: "L21-E4-3", label: "Exercises 4 (Description) - 3",
            ja: "その男の子は家に宿題を忘れた。",
            answer: "The boy left his homework at home.",
            hint: "leave「～を置き忘れる」（SVO）",
            explain: "leave は「～を置き忘れる」の意味。過去形は left。"
          },
          {
            id: "L21-E5-1", label: "Exercises 5 (Expressions) - 1",
            ja: "この歌は私に夏祭りを思い出させる。",
            answer: "This song reminds me of the summer festival.",
            hint: "〈S remind O of ～〉「SはOに～を思い出させる」",
            explain: "「この歌は私に夏祭りを思い出させる」と考える。remind O of ～ の形。"
          },
          {
            id: "L21-E5-2", label: "Exercises 5 (Expressions) - 2",
            ja: "彼の守備は試合に勝つうえで重要な役割を果たした。",
            answer: "His defense played an important part in winning the game.",
            hint: "〈play an important part[role] in ～〉「～で重要な役割を果たす」",
            explain: "in のあとは名詞または動名詞。part は「役割」を表す可算名詞。"
          },
          {
            id: "L21-E5-3", label: "Exercises 5 (Expressions) - 3",
            ja: "日本では、平和が私たちにとってどれほど大切か気づかない。",
            answer: "In Japan, we don’t notice how much peace means to us.",
            hint: "間接疑問文〈how much S’ mean to ～〉",
            explain: "notice の目的語に疑問詞を使った名詞節（how much peace means to us）がくる。"
          },
          {
            id: "L21-E5-4", label: "Exercises 5 (Expressions) - 4",
            ja: "最終電車が何時に出るか知っていますか。",
            answer: "Do you know what time the last train leaves?",
            hint: "間接疑問文（what time は2語で疑問詞の働き）",
            explain: "know の目的語が what time＋S＋V の間接疑問文。語順は疑問文の形にならない。"
          },
          {
            id: "L21-E6-1", label: "Exercises 6 (英作文) - 1",
            ja: "先生は私たちにそのゲームのルールを説明した。",
            answer: "Our teacher explained the rules of the game to us.",
            hint: "〈explain＋物＋to 人〉（SVOOでは使えない）",
            explain: "explain は SVOO の文型では使わず、〈explain＋物＋to＋人〉で表す。"
          },
          {
            id: "L21-E6-2", label: "Exercises 6 (英作文) - 2",
            ja: "許可なしにこの建物に入ることはできない。",
            answer: "You can’t enter this building without permission.",
            hint: "enter は他動詞（into は不要）。without permission「許可なしに」",
            explain: "enter「～に入る」は他動詞なので前置詞を付けない。"
          },
          {
            id: "L21-E6-3", label: "Exercises 6 (英作文) - 3",
            ja: "ごみの量を減らすべきだと思います。",
            answer: "I think we should reduce the amount of garbage.",
            hint: "〈think (that) S’＋V’〉「～だと思う」",
            explain: "think の目的語が that 節（that は省略可）。the amount of ～ は「～の量」。"
          },
          {
            id: "L21-E6-4", label: "Exercises 6 (英作文) - 4",
            ja: "図書館に行くにはバスに乗る必要がある。",
            answer: "We need to take a bus to go to the library.",
            hint: "need to do「～する必要がある」。「(乗り物)に乗る」は take",
            explain: "「バスに乗る」は take a bus。「～するために」は to do（目的の不定詞）で表す。"
          },
        ]
      },

      // ===== Lesson 2-2 動詞②(ワークブック本体 pp.17～18) =====
      {
        id: "l2-2",
        title: "Lesson 2-2 動詞②",
        problems: [
          {
            id: "L22-E1-1", label: "Exercises 1 - 1",
            ja: "だんだん暑くなってきている。",
            answer: "It’s getting hotter and hotter.",
            hint: "get「～になる」の進行形＋〈比較級 and 比較級〉",
            explain: "寒暖を表す it が主語。〈比較級 and 比較級〉で「だんだん～」。"
          },
          {
            id: "L22-E1-2", label: "Exercises 1 - 2",
            ja: "彼は真実を知っているようだ。",
            answer: "It seems that he knows the truth.",
            hint: "〈It seems that S’＋V’〉「～ようだ」",
            explain: "様子を表す seem を使う。He seems to know the truth. と同じ意味。"
          },
          {
            id: "L22-E1-3", label: "Exercises 1 - 3",
            ja: "私の夢は先生になることだ。",
            answer: "My dream is to be a teacher.",
            hint: "SVC：C に不定詞「～すること」",
            explain: "S＝C の関係。C には「先生になること」という名詞句（to be a teacher）がくる。"
          },
          {
            id: "L22-E1-4", label: "Exercises 1 - 4",
            ja: "彼の趣味は切手を集めることだ。",
            answer: "His hobby is collecting stamps.",
            hint: "SVC：C に動名詞「～すること」",
            explain: "C に「切手を集めること」という名詞句がくる。現在の事柄は動名詞が多い。"
          },
          {
            id: "L22-E1-5", label: "Exercises 1 - 5",
            ja: "問題は、私たちが十分なお金を持っていないことだ。",
            answer: "The problem is that we don’t have enough money.",
            hint: "SVC：C に〈that＋S’＋V’〉の名詞節",
            explain: "C は「私たちが十分なお金を持っていないこと」という名詞節。"
          },
          {
            id: "L22-E2-1", label: "Exercises 2 - 1",
            ja: "友人の何人かは私をスーと呼ぶ。",
            answer: "Some of my friends call me Sue.",
            hint: "SVOC〈call＋O＋C〉「OをCと呼ぶ」",
            explain: "O＝C の関係（me ＝ Sue）。"
          },
          {
            id: "L22-E2-2", label: "Exercises 2 - 2",
            ja: "その薬のせいで気分が悪くなった。",
            answer: "The medicine made me feel sick.",
            hint: "SVOC〈make＋O＋C〉「OをCにする」",
            explain: "「その薬が私を気分悪くした」と考える。made me (feel) sick の形。"
          },
          {
            id: "L22-E2-3", label: "Exercises 2 - 3",
            ja: "ドアを開けたままにしないで。",
            answer: "Don’t leave the door open.",
            hint: "〈leave＋O＋C〉「OをCのままにしておく」",
            explain: "否定の命令文。leave O C で「Oを～のままにしておく」。"
          },
          {
            id: "L22-E2-4", label: "Exercises 2 - 4",
            ja: "彼女はいつも机をきれいにしている。",
            answer: "She always keeps her desk clean.",
            hint: "〈keep＋O＋C〉「OをCの状態に保つ」",
            explain: "always は一般動詞の前に置く。clean の代わりに neat / tidy も使える。"
          },
          {
            id: "L22-E2-5", label: "Exercises 2 - 5",
            ja: "私たちは彼をリーダーに選んだ。",
            answer: "We elected him leader.",
            hint: "〈elect＋O＋C〉「OをCに選ぶ」（役職は無冠詞）",
            explain: "1人しかいない役職が C のときは冠詞を付けない。"
          },
          {
            id: "L22-E3-1", label: "Exercises 3 - 1",
            ja: "帽子をかぶったほうがいいですよ。",
            answer: "You should put on a hat.",
            hint: "〈put on＋名詞〉「～をかぶる」（群動詞）",
            explain: "〈put on＋名詞〉または〈put＋名詞＋on〉で「～をかぶる」。should は助言を表す。"
          },
          {
            id: "L22-E3-2", label: "Exercises 3 - 2",
            ja: "友人たちが私を見送りに空港へ来てくれた。",
            answer: "My friends came to the airport to see me off.",
            hint: "〈see＋人＋off〉「(人)を見送る」",
            explain: "「私を見送るために空港へ来た」と考える。to see me off は目的を表す不定詞。"
          },
          {
            id: "L22-E4-1", label: "Exercises 4 (Description) - 1",
            ja: "彼女はその手紙を読んだとき、悲しそうだった。",
            answer: "She looked sad when she read the letter.",
            hint: "SVC：様子を表す look / seem「～に見える」",
            explain: "be 動詞を使わない条件なので look（または seem）を使う。read /réd/ は過去形。"
          },
          {
            id: "L22-E4-2", label: "Exercises 4 (Description) - 2",
            ja: "10年後、彼は良い医師になった。",
            answer: "After ten years, he became a good doctor.",
            hint: "SVC：変化を表す become「～になる」",
            explain: "become は変化を表す。「10年後」は After ten years。"
          },
          {
            id: "L22-E4-3", label: "Exercises 4 (Description) - 3",
            ja: "その少年は、スピーチをしようとしているので、緊張しているように見える。",
            answer: "The boy looks nervous because he is about to give a speech.",
            hint: "look＋形容詞。be about to do「まさに～しようとしている」",
            explain: "様子を表す look を使う。be about to do は「まさに～しようとしている」。"
          },
          {
            id: "L22-E5-1", label: "Exercises 5 (Expressions) - 1",
            ja: "仕事を得るのは難しいとわかった。",
            answer: "I found it difficult to get a job.",
            hint: "〈find＋it＋C＋to do〉（形式目的語 it の SVOC）",
            explain: "O に形式目的語 it を置き、真目的語 to do を C の後ろに置く。"
          },
          {
            id: "L22-E5-2", label: "Exercises 5 (Expressions) - 2",
            ja: "姉は遠足の間に大雨が降ったことにがっかりした。",
            answer: "My sister was disappointed that it rained heavily during her excursion.",
            hint: "〈be disappointed that S’＋V’〉「～にがっかりする」",
            explain: "that 節で「～であることにがっかりした」を表す。excursion は「遠足」。"
          },
          {
            id: "L22-E5-3", label: "Exercises 5 (Expressions) - 3",
            ja: "大切なことは最善を尽くすことだ。",
            answer: "The important thing is to do your best.",
            hint: "SVC：C に不定詞。do one’s best「全力を尽くす」",
            explain: "C に不定詞句がくる SVC の文。"
          },
          {
            id: "L22-E5-4", label: "Exercises 5 (Expressions) - 4",
            ja: "いとこは婚約者と結婚するのを楽しみにしている。",
            answer: "My cousin is looking forward to getting married to her fiancé.",
            hint: "look forward to doing「～を楽しみにする」／ get married to ～",
            explain: "to のあとは動名詞（getting）。「～と結婚する」は get married to ～ で、with ではない。"
          },
          {
            id: "L22-E6-1", label: "Exercises 6 (英作文) - 1",
            ja: "来年の私の計画は留学することだ。",
            answer: "My plan for next year is to study abroad.",
            hint: "SVC：C に不定詞 to do",
            explain: "「来年の計画」が主語、C に「留学すること」を不定詞で表す。"
          },
          {
            id: "L22-E6-2", label: "Exercises 6 (英作文) - 2",
            ja: "彼は何か心配しているようだ。",
            answer: "It seems that he’s worried about something.",
            hint: "〈It seems that S’＋V’〉「～ようだ」。be worried about ～",
            explain: "He seems to be worried about something. と同じ意味。「何かを心配している」と表現する。"
          },
          {
            id: "L22-E6-3", label: "Exercises 6 (英作文) - 3",
            ja: "私を一人にしておいてください。",
            answer: "Please leave me alone.",
            hint: "〈leave＋O＋C〉「OをCの状態にしておく」",
            explain: "keep は「その状態を保つ」、leave は「放っておく」という意味の違いがある。"
          },
          {
            id: "L22-E6-4", label: "Exercises 6 (英作文) - 4",
            ja: "毎日早起きするのは簡単だとわかった。",
            answer: "I found it easy to get up early every day.",
            hint: "〈find＋it＋C＋to do〉（形式目的語 it）",
            explain: "過去の時点で「わかった」なら I found。get up は「起きて行動を始める」。"
          },
        ]
      },

      // ===== Lesson 8 話法(ワークブック本体 pp.58～59) =====
      {
        id: "l8",
        title: "Lesson 8 話法",
        problems: [
          {
            id: "L8-E1-1", label: "Exercises 1 - 1",
            ja: "妹は空腹だと言った。",
            answer: "My sister said that she was hungry.",
            hint: "間接話法：時制の一致（現在形→過去形）と代名詞の変換",
            explain: "「妹は空腹だ」を間接話法にすると、時制の一致で is が was になる。"
          },
          {
            id: "L8-E1-2", label: "Exercises 1 - 2",
            ja: "私はプレゼントがあると父に言った。",
            answer: "I told my father that I had a present for him.",
            hint: "〈tell＋人＋that S’＋V’〉。you → 聞き手(him)",
            explain: "直接話法の you は、間接話法では聞き手（my father → him）に変わる。時制の一致で had。"
          },
          {
            id: "L8-E1-3", label: "Exercises 1 - 3",
            ja: "先生は私に英語で日記をつけるように助言した。",
            answer: "My teacher advised me to keep a diary in English.",
            hint: "〈advise＋O＋to do〉「(人)に～するよう助言する」",
            explain: "助言の文を間接話法にするときは、動詞を使い分けて to 不定詞を続ける。"
          },
          {
            id: "L8-E1-4", label: "Exercises 1 - 4",
            ja: "電話で、いとこは公園でジョギングしていると私に言った。",
            answer: "My cousin told me on the phone that he was jogging in the park.",
            hint: "時制の一致：現在進行形 → 過去進行形",
            explain: "従属節の動詞は時制の一致で was jogging（過去進行形）になる。"
          },
          {
            id: "L8-E1-5", label: "Exercises 1 - 5",
            ja: "私はサッカーの試合で1ゴールしたと母に言った。",
            answer: "I told my mother I had scored a goal in the soccer game.",
            hint: "時制の一致：過去形 → 過去完了形（had＋過去分詞）",
            explain: "過去の出来事を伝えるので、従属節は過去完了 had scored になる。"
          },
          {
            id: "L8-E2-1", label: "Exercises 2 - 1",
            ja: "私は彼に一緒に来てくれるよう頼んだ。",
            answer: "I asked him to come with me.",
            hint: "〈ask＋O＋to do〉「(人)に～するよう頼む」",
            explain: "直接話法では please 付きの命令文。間接話法では ask O to do にする。"
          },
          {
            id: "L8-E2-2", label: "Exercises 2 - 2",
            ja: "医者は父にたばこを吸わないよう助言した。",
            answer: "The doctor advised my father not to smoke.",
            hint: "〈advise＋O＋not to do〉「(人)に～しないよう助言する」",
            explain: "否定の助言は not を to の前に置く。"
          },
          {
            id: "L8-E2-3", label: "Exercises 2 - 3",
            ja: "彼は私に何のクラブに入っているか尋ねた。",
            answer: "He asked me what club I was in.",
            hint: "〈ask＋O＋疑問詞＋S’＋V’〉（S’＋V’ の語順）",
            explain: "疑問文を間接話法にすると、疑問詞のあとは S’＋V’ の語順。クエスチョンマークは使わない。"
          },
          {
            id: "L8-E2-4", label: "Exercises 2 - 4",
            ja: "私は彼女にどこへ行きたいか尋ねた。",
            answer: "I asked her where she wanted to go.",
            hint: "〈ask＋O＋疑問詞＋S’＋V’〉",
            explain: "where のあとは she wanted to go の語順。時制の一致で wanted になる。"
          },
          {
            id: "L8-E2-5", label: "Exercises 2 - 5",
            ja: "コーチは私たちに、早朝に練習してはどうかと提案した。",
            answer: "Our coach suggested that we practice in the early morning.",
            hint: "〈suggest (to 人) (that) S’(should) V’〉「～してはどうかと提案する」",
            explain: "suggest の that 節の動詞は原形（または should＋原形）で、時制の一致を受けない。"
          },
          {
            id: "L8-E3-1", label: "Exercises 3 - 1",
            ja: "アメリカ合衆国は世界のほかの国々に大きな影響を与えていると言われている。",
            answer: "They say the United States has a major influence on the rest of the world.",
            hint: "〈They say (that) S’＋V’〉「～と言われている」",
            explain: "「～すると言われている」の言い方の一つ。have an influence on ～ は「～に影響を与える」。"
          },
          {
            id: "L8-E3-2", label: "Exercises 3 - 2",
            ja: "人工知能は私たちの生活を変えると言われている。",
            answer: "It is said that artificial intelligence will change our life.",
            hint: "〈It is said (that) S’＋V’〉「～と言われている」",
            explain: "They say ～ を受動態にして、形式主語 it を使った形。"
          },
          {
            id: "L8-E4-1", label: "Exercises 4 (Description) - 1",
            ja: "スタッフは私に停止線の前で止まるように頼んだ。",
            answer: "The staff member asked me to stop before the line.",
            hint: "〈ask＋O＋to do〉「(人)に～するよう頼む」",
            explain: "ask O to do で「頼む」。tell を使っても正解になる。"
          },
          {
            id: "L8-E4-2", label: "Exercises 4 (Description) - 2",
            ja: "先生は私たちに、図書館で好きそうな本を見つけるように言った。",
            answer: "The teacher told us to find a book we might like in the library.",
            hint: "〈tell＋O＋to do〉「(人)に～するよう言う」",
            explain: "助言と考えて advise を使ってもよい。a book のあとに we might like が続く。"
          },
          {
            id: "L8-E4-3", label: "Exercises 4 (Description) - 3",
            ja: "母は私に、歯医者の予約をとったかと尋ねた。",
            answer: "My mother asked me if I had made an appointment with the dentist.",
            hint: "Yes/No疑問文の間接話法〈ask＋O＋if[whether]＋S’＋V’〉",
            explain: "「～かどうか」は if（または whether）。過去の内容なので had made。make an appointment は「予約をとる」。"
          },
          {
            id: "L8-E5-1", label: "Exercises 5 (Expressions) - 1",
            ja: "彼はテニス部のキャプテンだそうだ。",
            answer: "I hear he is the captain of the tennis team.",
            hint: "〈I hear (that) S’＋V’〉「～だそうだ」",
            explain: "「～だと聞いている」と考える。captain のように1人しかいない役職は冠詞なしでもよい。"
          },
          {
            id: "L8-E5-2", label: "Exercises 5 (Expressions) - 2",
            ja: "報告によると、強い台風の頻度は増えるだろう。",
            answer: "According to the report, the frequency of strong typhoons will increase.",
            hint: "according to ～「～によると」",
            explain: "The report says ～ と同じ意味。the frequency of ～ は「～の頻度」。"
          },
          {
            id: "L8-E5-3", label: "Exercises 5 (Expressions) - 3",
            ja: "門を通るときは、身分証明書を見せることになっている。",
            answer: "You are supposed to show your ID when you pass through the gate.",
            hint: "be supposed to do「～することになっている」",
            explain: "義務を表す should に近い意味。pass through ～ は「～を通り抜ける」。"
          },
          {
            id: "L8-E6-1", label: "Exercises 6 (英作文) - 1",
            ja: "店員は私に用紙に記入するように言った。",
            answer: "The clerk told me to fill in the form.",
            hint: "〈tell＋O＋to do〉「(人)に～するよう言う」",
            explain: "fill in [out] は「～に記入する」。"
          },
          {
            id: "L8-E6-2", label: "Exercises 6 (英作文) - 2",
            ja: "私は彼に1時間ごとに休憩をとるよう助言した。",
            answer: "I advised him to take a rest every hour.",
            hint: "〈advise＋O＋to do〉。every＋時間「～ごとに」",
            explain: "take a rest は「休憩する」。every hour で「1時間ごとに」。"
          },
          {
            id: "L8-E6-3", label: "Exercises 6 (英作文) - 3",
            ja: "兄は私にいつ出発するのかと尋ねた。",
            answer: "My brother asked me when I would leave.",
            hint: "〈ask＋O＋疑問詞＋S’＋V’〉（will → would）",
            explain: "疑問詞を使った疑問文の間接話法。時制の一致で will が would に変わる。"
          },
          {
            id: "L8-E6-4", label: "Exercises 6 (英作文) - 4",
            ja: "母は私に宿題を終えたかと尋ねた。",
            answer: "My mother asked me if I had finished my homework.",
            hint: "〈ask＋O＋if S’＋V’〉（現在完了 → 過去完了）",
            explain: "Yes/No 疑問文の間接話法。時制の一致で have finished が had finished になる。"
          },
          {
            id: "L8-E6-5", label: "Exercises 6 (英作文) - 5",
            ja: "彼女は、その木がなんて大きいのだろうと叫んだ。",
            answer: "She cried out how big the tree was.",
            hint: "感嘆文の間接話法〈cry out how＋形容詞＋S’＋V’〉",
            explain: "感嘆文を間接話法にすると how＋形容詞＋S’＋V’ の形。感嘆符(!)は不要。"
          },
        ]
      },
    ]
  }
};
