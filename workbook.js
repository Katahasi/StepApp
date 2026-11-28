// ワークブック(並べ替え問題)のデータ
//
// WORKBOOKS["vision-quest"] が「論理・表現 ＞ 教科書・プリント ＞ Vision Quest WORKBOOK」の問題です。
// 「ワークブック解答（2学期期末）」の Exercises を、並べ替え問題にしてあります。
//   ・答えの英文は、解答に書かれている英文です(解答に「[ ]」で別の言い方が書かれている問題は、先頭の言い方にしています)。
//   ・日本語の問題文は、解答集に載っていなかったため、答えの英文に合わせて付けたものです。
//   ・問題文の下の小さな文字(hint)は、ワークブックのどの問題かを表します。
//
// 問題の書き方:
//   {
//     id: "L11-E1-1a",               // 問題の番号(学習記録のキーなので、あとから変えないでください)
//     ja: "日本語の問題文",
//     answer: "正しい英文",          // 語句はスペースで区切られ、シャッフルして表示されます
//     words: ["...", "..."],        // (省略可) 表示する語句を自分で指定したいとき(余分な語句を入れたいときなど)
//     alts: ["...", "..."],         // (省略可) ほかにも正解にしたい英文(同じ語句の並べ替えのみ)
//     hint: "...",                  // (省略可) 問題文の下に出すヒント
//     note: "..."                   // (省略可) 答え合わせのときに出す解説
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
          { id: "L11-E1-1a", ja: "彼女は青い目をしている。", answer: "She has blue eyes.", hint: "Exercises 1 - 1a　人(she)を主語にして" },
          { id: "L11-E1-1b", ja: "彼女の目は青い。", answer: "Her eyes are blue.", hint: "Exercises 1 - 1b　「彼女の目」を主語にして" },
          { id: "L11-E1-2a", ja: "私たちの家にはテレビが2台ある。", answer: "We have two TVs in our house.", hint: "Exercises 1 - 2a　人(we)を主語にして" },
          { id: "L11-E1-2b", ja: "私たちの家にはテレビが2台ある。", answer: "There are two TVs in our house.", hint: "Exercises 1 - 2b　There are ～ を使って" },
          { id: "L11-E1-3a", ja: "このクラスには男の子が数人いる。", answer: "This class has a few boys.", hint: "Exercises 1 - 3a　「このクラス」を主語にして" },
          { id: "L11-E1-3b", ja: "このクラスには男の子が数人いる。", answer: "There are a few boys in this class.", hint: "Exercises 1 - 3b　There are ～ を使って" },
          { id: "L11-E1-3c", ja: "このクラスの男の子の数は少ない。", answer: "The number of boys in this class is small.", hint: "Exercises 1 - 3c" },
          { id: "L11-E2-1", ja: "昨夜、私は悪い夢を見た。", answer: "I had a bad dream last night.", hint: "Exercises 2 - 1" },
          { id: "L11-E2-2", ja: "(人は)他人を変えることはできない。", answer: "You can’t change others.", hint: "Exercises 2 - 2" },
          { id: "L11-E2-3", ja: "私たちは法律に従わなければならない。", answer: "We must obey the law.", hint: "Exercises 2 - 3" },
          { id: "L11-E2-4", ja: "タイでは4月に新年を祝う。", answer: "They celebrate the New Year in April in Thailand.", hint: "Exercises 2 - 4" },
          { id: "L11-E2-5", ja: "まっすぐ行けば、そのショッピングモールが見つかりますよ。", answer: "Go straight, and you’ll find the mall.", hint: "Exercises 2 - 5" },
          { id: "L11-E3-1", ja: "昨日は月曜日でした。", answer: "It was Monday yesterday.", hint: "Exercises 3 - 1" },
          { id: "L11-E3-2", ja: "今日はあまり暑くありませんよね。", answer: "It isn’t very hot today, is it?", hint: "Exercises 3 - 2" },
          { id: "L11-E3-3", ja: "市役所まで遠いですか。", answer: "Is it far to City Hall?", hint: "Exercises 3 - 3" },
          { id: "L11-E3-4", ja: "あなたの番です。", answer: "It’s your turn.", hint: "Exercises 3 - 4" },
          { id: "L11-E3-5", ja: "暗くなってきています。", answer: "It’s getting dark.", hint: "Exercises 3 - 5" },
          { id: "L11-E3-6", ja: "明日は忙しくなるでしょう。", answer: "It will be busy tomorrow.", hint: "Exercises 3 - 6" },
          { id: "L11-E4-1", ja: "昨日、雨がたくさん降った。", answer: "It rained a lot yesterday.", hint: "Exercises 4 (Description) - 1" },
          { id: "L11-E4-2", ja: "彼らは全力を尽くした。", answer: "They did their best.", hint: "Exercises 4 (Description) - 2" },
          { id: "L11-E4-3", ja: "ブラジルではポルトガル語が話されている。", answer: "They speak Portuguese in Brazil.", hint: "Exercises 4 (Description) - 3" },
          { id: "L11-E5-1", ja: "外国で勉強している学生の数が減ってきている。", answer: "The number of students studying abroad is decreasing.", hint: "Exercises 5 (Expressions) - 1" },
          { id: "L11-E5-2", ja: "犬が好きな人もいれば、猫のほうが好きな人もいる。", answer: "Some people like dogs, and others prefer cats.", hint: "Exercises 5 (Expressions) - 2" },
          { id: "L11-E5-3", ja: "猫を飼う人の数が増えている。", answer: "The number of cat owners is increasing.", hint: "Exercises 5 (Expressions) - 3" },
          { id: "L11-E5-4", ja: "私のスマートフォンは調子が悪い。", answer: "There is something wrong with my smartphone.", hint: "Exercises 5 (Expressions) - 4" },
          { id: "L11-E6-1", ja: "今夜は雪が降るでしょう。", answer: "It will snow tonight.", hint: "Exercises 6 (英作文) - 1" },
          { id: "L11-E6-2", ja: "今日、私はレストランで昼食を食べた。", answer: "I ate lunch at a restaurant today.", hint: "Exercises 6 (英作文) - 2" },
          { id: "L11-E6-3", ja: "公園にはとても人気のある木がある。", answer: "There is a very popular tree in the park.", hint: "Exercises 6 (英作文) - 3" },
          { id: "L11-E6-4", ja: "私たちは地震を予知できない。", answer: "We can’t predict earthquakes.", hint: "Exercises 6 (英作文) - 4" },
        ]
      },

      // ===== Lesson 1-2 主語②(ワークブック本体 pp.9～10) =====
      {
        id: "l1-2",
        title: "Lesson 1-2 主語②",
        problems: [
          { id: "L12-E1-1", ja: "テーブルの下のバッグは彼女のものです。", answer: "The bag under the table is hers.", hint: "Exercises 1 - 1" },
          { id: "L12-E1-2", ja: "太陽から3番目の惑星は地球です。", answer: "The third planet from the sun is the earth.", hint: "Exercises 1 - 2" },
          { id: "L12-E1-3", ja: "愛することは生きることだ。", answer: "To love is to live.", hint: "Exercises 1 - 3" },
          { id: "L12-E1-4", ja: "ペットボトルをリサイクルすることは環境にとって重要だ。", answer: "Recycling plastic bottles is important for the environment.", hint: "Exercises 1 - 4" },
          { id: "L12-E1-5", ja: "英語で映画を見ることは勉強のよい方法だ。", answer: "Watching movies in English is a good way to study.", hint: "Exercises 1 - 5" },
          { id: "L12-E2-1", ja: "その夜、彼がそこへ行くのは不可能だった。", answer: "It was impossible for him to go there that night.", hint: "Exercises 2 - 1" },
          { id: "L12-E2-2", ja: "彼が彼女を愛していることは明らかだ。", answer: "It is clear that he loves her.", hint: "Exercises 2 - 2" },
          { id: "L12-E2-3", ja: "彼女がコンテストに勝つかどうかは確かではない。", answer: "It’s not certain whether she will win the contest.", hint: "Exercises 2 - 3" },
          { id: "L12-E2-4", ja: "小さな子どもが一人で外出するのは危険だ。", answer: "It’s dangerous for little children to go out alone.", hint: "Exercises 2 - 4" },
          { id: "L12-E2-5", ja: "ここに招いてくれて、たいへんありがとうございます。", answer: "It’s very kind of you to invite me here.", hint: "Exercises 2 - 5" },
          { id: "L12-E3-1a", ja: "今あなたは東京に住んでいます。", answer: "Now, you live in Tokyo.", hint: "Exercises 3 - 1a" },
          { id: "L12-E3-1b", ja: "どうしてここに来ましたか。", answer: "What brought you here?", hint: "Exercises 3 - 1b" },
          { id: "L12-E3-2", ja: "ネットショッピングで20ドル節約できるでしょう。", answer: "Shopping online will save you 20 dollars.", hint: "Exercises 3 - 2" },
          { id: "L12-E3-3", ja: "その報告書によると、2歳の子どもでさえタブレットパソコンを使うことができる。", answer: "The report shows even two-year-old children can use a tablet PC.", hint: "Exercises 3 - 3" },
          { id: "L12-E3-4", ja: "大雨のため、昨夜、電車は出発できなかった。", answer: "The heavy rain prevented the train from leaving last night.", hint: "Exercises 3 - 4" },
          { id: "L12-E3-5", ja: "このソフトのおかげで、より簡単にほかの人たちとコミュニケーションがとれる。", answer: "This software enables us to communicate with others more easily.", hint: "Exercises 3 - 5" },
          { id: "L12-E3-6", ja: "地球温暖化のせいで、極地の氷の多くが溶けるだろう。", answer: "Global warming will cause much of the polar ice to melt.", hint: "Exercises 3 - 6" },
          { id: "L12-E4-1", ja: "新聞によると、大統領は日本を訪問する。", answer: "The newspaper says the President will visit Japan.", hint: "Exercises 4 (Description) - 1" },
          { id: "L12-E4-2", ja: "彼女は誕生日カードを喜んだ。", answer: "The birthday card made her glad.", hint: "Exercises 4 (Description) - 2" },
          { id: "L12-E4-3", ja: "このバスで駅に行けます。", answer: "This bus will take you to the station.", hint: "Exercises 4 (Description) - 3" },
          { id: "L12-E5-1", ja: "そのジグソーパズルを完成させるのに2週間かかった。", answer: "It took me two weeks to complete the jigsaw puzzle.", hint: "Exercises 5 (Expressions) - 1" },
          { id: "L12-E5-2", ja: "彼女が賛成するかどうかは重要ではない。", answer: "It doesn’t matter whether she agrees or not.", hint: "Exercises 5 (Expressions) - 2" },
          { id: "L12-E5-3", ja: "電子辞書を修理するのに5,000円かかった。", answer: "It cost me 5,000 yen to repair my electronic dictionary.", hint: "Exercises 5 (Expressions) - 3" },
          { id: "L12-E5-4", ja: "図書館へは歩いて5分です。", answer: "It’s a five-minute walk to the library.", hint: "Exercises 5 (Expressions) - 4" },
          { id: "L12-E6-1", ja: "食べ過ぎは健康に悪い。", answer: "Eating too much is bad for your health.", hint: "Exercises 6 (英作文) - 1" },
          { id: "L12-E6-2", ja: "病気のため、彼は旅行に行けなかった。", answer: "His illness prevented him from traveling.", hint: "Exercises 6 (英作文) - 2" },
          { id: "L12-E6-3", ja: "彼女が宿題を手伝ってくれたのは親切だった。", answer: "It was nice of her to help me with my homework.", hint: "Exercises 6 (英作文) - 3" },
          { id: "L12-E6-4", ja: "私の好きなアーティストの最新アルバムが発売中です。", answer: "My favorite artist’s latest album is now on sale.", hint: "Exercises 6 (英作文) - 4" },
        ]
      },

      // ===== Lesson 2-1 動詞①(ワークブック本体 pp.14～15) =====
      {
        id: "l2-1",
        title: "Lesson 2-1 動詞①",
        problems: [
          { id: "L21-E1-1", ja: "トマトはすくすく育った。", answer: "The tomatoes grew quickly.", hint: "Exercises 1 - 1" },
          { id: "L21-E1-2", ja: "私たちは毎年トマトを育てている。", answer: "We grow tomatoes every year.", hint: "Exercises 1 - 2" },
          { id: "L21-E1-3", ja: "彼女の本はよく売れた。", answer: "Her book sold well.", hint: "Exercises 1 - 3" },
          { id: "L21-E1-4", ja: "その店はなんでも売っているそうだ。", answer: "They say that store sells everything.", hint: "Exercises 1 - 4" },
          { id: "L21-E2-1", ja: "祖母は新しいドレスを作る予定だ。", answer: "My grandmother is going to make a new dress.", hint: "Exercises 2 - 1" },
          { id: "L21-E2-2", ja: "彼が引っ越したことを私は知らなかった。", answer: "I didn’t know that he had moved.", hint: "Exercises 2 - 2" },
          { id: "L21-E2-3", ja: "またお会いできることを願っています。", answer: "I hope to see you again.", hint: "Exercises 2 - 3" },
          { id: "L21-E2-4", ja: "ハイキングに行ったことを覚えていますか。", answer: "Do you remember going hiking?", hint: "Exercises 2 - 4" },
          { id: "L21-E2-5", ja: "そのスカートをいつ買ったか思い出せない。", answer: "I don’t remember when I bought the skirt.", hint: "Exercises 2 - 5" },
          { id: "L21-E3-1", ja: "しばらくの間、ノートを貸してくれませんか。", answer: "Can you lend me your notebook for a while?", hint: "Exercises 3 - 1" },
          { id: "L21-E3-2", ja: "できるだけ早く荷物を送ってください。", answer: "Please send me the package as soon as you can.", hint: "Exercises 3 - 2" },
          { id: "L21-E3-3", ja: "彼女にどこの出身か尋ねてみよう。", answer: "Let’s ask her where she’s from.", hint: "Exercises 3 - 3" },
          { id: "L21-E3-4", ja: "先生は私たちに数学の勉強の仕方を教えてくれた。", answer: "Our teacher taught us how to study math.", hint: "Exercises 3 - 4" },
          { id: "L21-E3-5", ja: "父は私に、もっと野菜を食べるべきだと言った。", answer: "My father told me I should eat more vegetables.", hint: "Exercises 3 - 5" },
          { id: "L21-E4-1", ja: "その店員は私に地図を見せた。", answer: "The clerk showed me a map.", hint: "Exercises 4 (Description) - 1" },
          { id: "L21-E4-2", ja: "彼は禁煙することを決めた。", answer: "He decided to quit smoking.", hint: "Exercises 4 (Description) - 2" },
          { id: "L21-E4-3", ja: "その男の子は家に宿題を忘れた。", answer: "The boy left his homework at home.", hint: "Exercises 4 (Description) - 3" },
          { id: "L21-E5-1", ja: "この歌は私に夏祭りを思い出させる。", answer: "This song reminds me of the summer festival.", hint: "Exercises 5 (Expressions) - 1" },
          { id: "L21-E5-2", ja: "彼の守備は試合に勝つうえで重要な役割を果たした。", answer: "His defense played an important part in winning the game.", hint: "Exercises 5 (Expressions) - 2" },
          { id: "L21-E5-3", ja: "日本では、平和が私たちにとってどれほど大切か気づかない。", answer: "In Japan, we don’t notice how much peace means to us.", hint: "Exercises 5 (Expressions) - 3" },
          { id: "L21-E5-4", ja: "最終電車が何時に出るか知っていますか。", answer: "Do you know what time the last train leaves?", hint: "Exercises 5 (Expressions) - 4" },
          { id: "L21-E6-1", ja: "先生は私たちにそのゲームのルールを説明した。", answer: "Our teacher explained the rules of the game to us.", hint: "Exercises 6 (英作文) - 1" },
          { id: "L21-E6-2", ja: "許可なしにこの建物に入ることはできない。", answer: "You can’t enter this building without permission.", hint: "Exercises 6 (英作文) - 2" },
          { id: "L21-E6-3", ja: "ごみの量を減らすべきだと思います。", answer: "I think we should reduce the amount of garbage.", hint: "Exercises 6 (英作文) - 3" },
          { id: "L21-E6-4", ja: "図書館に行くにはバスに乗る必要がある。", answer: "We need to take a bus to go to the library.", hint: "Exercises 6 (英作文) - 4" },
        ]
      },

      // ===== Lesson 2-2 動詞②(ワークブック本体 pp.17～18) =====
      {
        id: "l2-2",
        title: "Lesson 2-2 動詞②",
        problems: [
          { id: "L22-E1-1", ja: "だんだん暑くなってきている。", answer: "It’s getting hotter and hotter.", hint: "Exercises 1 - 1" },
          { id: "L22-E1-2", ja: "彼は真実を知っているようだ。", answer: "It seems that he knows the truth.", hint: "Exercises 1 - 2" },
          { id: "L22-E1-3", ja: "私の夢は先生になることだ。", answer: "My dream is to be a teacher.", hint: "Exercises 1 - 3" },
          { id: "L22-E1-4", ja: "彼の趣味は切手を集めることだ。", answer: "His hobby is collecting stamps.", hint: "Exercises 1 - 4" },
          { id: "L22-E1-5", ja: "問題は、私たちが十分なお金を持っていないことだ。", answer: "The problem is that we don’t have enough money.", hint: "Exercises 1 - 5" },
          { id: "L22-E2-1", ja: "友人の何人かは私をスーと呼ぶ。", answer: "Some of my friends call me Sue.", hint: "Exercises 2 - 1" },
          { id: "L22-E2-2", ja: "その薬のせいで気分が悪くなった。", answer: "The medicine made me feel sick.", hint: "Exercises 2 - 2" },
          { id: "L22-E2-3", ja: "ドアを開けたままにしないで。", answer: "Don’t leave the door open.", hint: "Exercises 2 - 3" },
          { id: "L22-E2-4", ja: "彼女はいつも机をきれいにしている。", answer: "She always keeps her desk clean.", hint: "Exercises 2 - 4" },
          { id: "L22-E2-5", ja: "私たちは彼をリーダーに選んだ。", answer: "We elected him leader.", hint: "Exercises 2 - 5" },
          { id: "L22-E3-1", ja: "帽子をかぶったほうがいいですよ。", answer: "You should put on a hat.", hint: "Exercises 3 - 1　「～をかぶる」は put on を使って" },
          { id: "L22-E3-2", ja: "友人たちが私を見送りに空港へ来てくれた。", answer: "My friends came to the airport to see me off.", hint: "Exercises 3 - 2" },
          { id: "L22-E4-1", ja: "彼女はその手紙を読んだとき、悲しそうだった。", answer: "She looked sad when she read the letter.", hint: "Exercises 4 (Description) - 1" },
          { id: "L22-E4-2", ja: "10年後、彼は良い医師になった。", answer: "After ten years, he became a good doctor.", hint: "Exercises 4 (Description) - 2" },
          { id: "L22-E4-3", ja: "その少年は、スピーチをしようとしているので、緊張しているように見える。", answer: "The boy looks nervous because he is about to give a speech.", hint: "Exercises 4 (Description) - 3" },
          { id: "L22-E5-1", ja: "仕事を得るのは難しいとわかった。", answer: "I found it difficult to get a job.", hint: "Exercises 5 (Expressions) - 1" },
          { id: "L22-E5-2", ja: "姉は遠足の間に大雨が降ったことにがっかりした。", answer: "My sister was disappointed that it rained heavily during her excursion.", hint: "Exercises 5 (Expressions) - 2" },
          { id: "L22-E5-3", ja: "大切なことは最善を尽くすことだ。", answer: "The important thing is to do your best.", hint: "Exercises 5 (Expressions) - 3" },
          { id: "L22-E5-4", ja: "いとこは婚約者と結婚するのを楽しみにしている。", answer: "My cousin is looking forward to getting married to her fiancé.", hint: "Exercises 5 (Expressions) - 4" },
          { id: "L22-E6-1", ja: "来年の私の計画は留学することだ。", answer: "My plan for next year is to study abroad.", hint: "Exercises 6 (英作文) - 1" },
          { id: "L22-E6-2", ja: "彼は何か心配しているようだ。", answer: "It seems that he’s worried about something.", hint: "Exercises 6 (英作文) - 2" },
          { id: "L22-E6-3", ja: "私を一人にしておいてください。", answer: "Please leave me alone.", hint: "Exercises 6 (英作文) - 3" },
          { id: "L22-E6-4", ja: "毎日早起きするのは簡単だとわかった。", answer: "I found it easy to get up early every day.", hint: "Exercises 6 (英作文) - 4" },
        ]
      },

      // ===== Lesson 8 話法(ワークブック本体 pp.58～59) =====
      {
        id: "l8",
        title: "Lesson 8 話法",
        problems: [
          { id: "L8-E1-1", ja: "妹は空腹だと言った。", answer: "My sister said that she was hungry.", hint: "Exercises 1 - 1" },
          { id: "L8-E1-2", ja: "私はプレゼントがあると父に言った。", answer: "I told my father that I had a present for him.", hint: "Exercises 1 - 2" },
          { id: "L8-E1-3", ja: "先生は私に英語で日記をつけるように助言した。", answer: "My teacher advised me to keep a diary in English.", hint: "Exercises 1 - 3" },
          { id: "L8-E1-4", ja: "電話で、いとこは公園でジョギングしていると私に言った。", answer: "My cousin told me on the phone that he was jogging in the park.", hint: "Exercises 1 - 4" },
          { id: "L8-E1-5", ja: "私はサッカーの試合で1ゴールしたと母に言った。", answer: "I told my mother I had scored a goal in the soccer game.", hint: "Exercises 1 - 5" },
          { id: "L8-E2-1", ja: "私は彼に一緒に来てくれるよう頼んだ。", answer: "I asked him to come with me.", hint: "Exercises 2 - 1" },
          { id: "L8-E2-2", ja: "医者は父にたばこを吸わないよう助言した。", answer: "The doctor advised my father not to smoke.", hint: "Exercises 2 - 2" },
          { id: "L8-E2-3", ja: "彼は私に何のクラブに入っているか尋ねた。", answer: "He asked me what club I was in.", hint: "Exercises 2 - 3" },
          { id: "L8-E2-4", ja: "私は彼女にどこへ行きたいか尋ねた。", answer: "I asked her where she wanted to go.", hint: "Exercises 2 - 4" },
          { id: "L8-E2-5", ja: "コーチは私たちに、早朝に練習してはどうかと提案した。", answer: "Our coach suggested that we practice in the early morning.", hint: "Exercises 2 - 5" },
          { id: "L8-E3-1", ja: "アメリカ合衆国は世界のほかの国々に大きな影響を与えていると言われている。", answer: "They say the United States has a major influence on the rest of the world.", hint: "Exercises 3 - 1" },
          { id: "L8-E3-2", ja: "人工知能は私たちの生活を変えると言われている。", answer: "It is said that artificial intelligence will change our life.", hint: "Exercises 3 - 2" },
          { id: "L8-E4-1", ja: "スタッフは私に停止線の前で止まるように頼んだ。", answer: "The staff member asked me to stop before the line.", hint: "Exercises 4 (Description) - 1" },
          { id: "L8-E4-2", ja: "先生は私たちに、図書館で好きそうな本を見つけるように言った。", answer: "The teacher told us to find a book we might like in the library.", hint: "Exercises 4 (Description) - 2" },
          { id: "L8-E4-3", ja: "母は私に、歯医者の予約をとったかと尋ねた。", answer: "My mother asked me if I had made an appointment with the dentist.", hint: "Exercises 4 (Description) - 3" },
          { id: "L8-E5-1", ja: "彼はテニス部のキャプテンだそうだ。", answer: "I hear he is the captain of the tennis team.", hint: "Exercises 5 (Expressions) - 1" },
          { id: "L8-E5-2", ja: "報告によると、強い台風の頻度は増えるだろう。", answer: "According to the report, the frequency of strong typhoons will increase.", hint: "Exercises 5 (Expressions) - 2" },
          { id: "L8-E5-3", ja: "門を通るときは、身分証明書を見せることになっている。", answer: "You are supposed to show your ID when you pass through the gate.", hint: "Exercises 5 (Expressions) - 3" },
          { id: "L8-E6-1", ja: "店員は私に用紙に記入するように言った。", answer: "The clerk told me to fill in the form.", hint: "Exercises 6 (英作文) - 1" },
          { id: "L8-E6-2", ja: "私は彼に1時間ごとに休憩をとるよう助言した。", answer: "I advised him to take a rest every hour.", hint: "Exercises 6 (英作文) - 2" },
          { id: "L8-E6-3", ja: "兄は私にいつ出発するのかと尋ねた。", answer: "My brother asked me when I would leave.", hint: "Exercises 6 (英作文) - 3" },
          { id: "L8-E6-4", ja: "母は私に宿題を終えたかと尋ねた。", answer: "My mother asked me if I had finished my homework.", hint: "Exercises 6 (英作文) - 4" },
          { id: "L8-E6-5", ja: "彼女は、その木がなんて大きいのだろうと叫んだ。", answer: "She cried out how big the tree was.", hint: "Exercises 6 (英作文) - 5" },
        ]
      },
    ]
  }
};
