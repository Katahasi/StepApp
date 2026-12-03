// 古文単語315 PDF掲載順の語彙データ（全315語）
const KOBUN315_VERSION = "quizlet-315-v1";
const KOBUN315_WORDS = [
  {
    "id": "kobun-001",
    "word": "見る",
    "meaning": "思う、関係を結ぶ、面倒を見る"
  },
  {
    "id": "kobun-002",
    "word": "見す",
    "meaning": "結婚させる"
  },
  {
    "id": "kobun-003",
    "word": "見ゆ",
    "meaning": "見える、思われる、見せる、結婚する"
  },
  {
    "id": "kobun-004",
    "word": "かいまみる（垣間見る）",
    "meaning": "のぞき見る"
  },
  {
    "id": "kobun-005",
    "word": "よばふ（呼ばふ）",
    "meaning": "呼び続ける、求婚する"
  },
  {
    "id": "kobun-006",
    "word": "好く",
    "meaning": "風流を好む"
  },
  {
    "id": "kobun-007",
    "word": "わたる（渡る）",
    "meaning": "通る、いらっしゃる、〜続ける、一面に"
  },
  {
    "id": "kobun-008",
    "word": "ありく（歩く）",
    "meaning": "出歩く、〜しまわる、〜続ける"
  },
  {
    "id": "kobun-009",
    "word": "おこなふ（行う）",
    "meaning": "仏道修行をする"
  },
  {
    "id": "kobun-010",
    "word": "なやむ（悩む）",
    "meaning": "病気になる"
  },
  {
    "id": "kobun-011",
    "word": "おこたる（怠る）",
    "meaning": "病気が治る"
  },
  {
    "id": "kobun-012",
    "word": "おくる（後る、遅る）",
    "meaning": "先立たれる"
  },
  {
    "id": "kobun-013",
    "word": "ながむ（眺む、詠む）",
    "meaning": "物思いに沈む、口ずさむ"
  },
  {
    "id": "kobun-014",
    "word": "ときめく（時めく）",
    "meaning": "寵愛を受ける、栄える"
  },
  {
    "id": "kobun-015",
    "word": "かしづく",
    "meaning": "大切に育てる、大切に世話をする"
  },
  {
    "id": "kobun-016",
    "word": "めづ（愛づ）",
    "meaning": "愛する、感嘆する"
  },
  {
    "id": "kobun-017",
    "word": "おどろく（驚く）",
    "meaning": "目を覚ます、気づく"
  },
  {
    "id": "kobun-018",
    "word": "こうず（困ず）",
    "meaning": "疲れる"
  },
  {
    "id": "kobun-019",
    "word": "おぼゆ（覚ゆ）",
    "meaning": "思われる、思い出される、似る"
  },
  {
    "id": "kobun-020",
    "word": "聞こゆ",
    "meaning": "聞こえる、評判になる、分かる"
  },
  {
    "id": "kobun-021",
    "word": "まもる、まぼる（守る）",
    "meaning": "見つめる"
  },
  {
    "id": "kobun-022",
    "word": "たのむ（頼む）",
    "meaning": "あてにする、あてにされる"
  },
  {
    "id": "kobun-023",
    "word": "かづく（被く）",
    "meaning": "かぶる、いただく、与える"
  },
  {
    "id": "kobun-024",
    "word": "ののしる",
    "meaning": "大声で騒ぐ、評判になる、羽振りをきかす"
  },
  {
    "id": "kobun-025",
    "word": "やる（遣る）",
    "meaning": "送る、〜きれない"
  },
  {
    "id": "kobun-026",
    "word": "いらふ（答ふ）",
    "meaning": "答える"
  },
  {
    "id": "kobun-027",
    "word": "にほふ（匂ふ）",
    "meaning": "美しく映える"
  },
  {
    "id": "kobun-028",
    "word": "あきらむ（明らむ）",
    "meaning": "明らかにする"
  },
  {
    "id": "kobun-029",
    "word": "ねんず（念ず）",
    "meaning": "がまんする"
  },
  {
    "id": "kobun-030",
    "word": "まうく（設く）",
    "meaning": "用意する"
  },
  {
    "id": "kobun-031",
    "word": "ゐる（居る、率る）",
    "meaning": "座る、〜ている、連れる"
  },
  {
    "id": "kobun-032",
    "word": "具す",
    "meaning": "伴う、連れる、添える"
  },
  {
    "id": "kobun-033",
    "word": "経",
    "meaning": "たつ、通る"
  },
  {
    "id": "kobun-034",
    "word": "さる（避る、去る）",
    "meaning": "避ける、なる"
  },
  {
    "id": "kobun-035",
    "word": "ものす（物す）",
    "meaning": "する、いらっしゃる"
  },
  {
    "id": "kobun-036",
    "word": "ならふ（慣らふ、馴らふ）",
    "meaning": "慣れる、なじむ"
  },
  {
    "id": "kobun-037",
    "word": "しのぶ（忍ぶ、偲ぶ）",
    "meaning": "がまんする、人目につかないようにする、思い出す"
  },
  {
    "id": "kobun-038",
    "word": "わぶ（侘ぶ）",
    "meaning": "困る、〜かねる"
  },
  {
    "id": "kobun-039",
    "word": "をかし",
    "meaning": "すばらしい、滑稽だ"
  },
  {
    "id": "kobun-040",
    "word": "よろし",
    "meaning": "悪くはない、普通だ"
  },
  {
    "id": "kobun-041",
    "word": "ありがたし",
    "meaning": "めったにない、すばらしい"
  },
  {
    "id": "kobun-042",
    "word": "つきづきし（付き付きし）",
    "meaning": "似つかわしい"
  },
  {
    "id": "kobun-043",
    "word": "なまめかし",
    "meaning": "上品だ、若々しい"
  },
  {
    "id": "kobun-044",
    "word": "めでたし",
    "meaning": "すばらしい"
  },
  {
    "id": "kobun-045",
    "word": "うるはし",
    "meaning": "きちんとしている、美しい"
  },
  {
    "id": "kobun-046",
    "word": "やむごとなし",
    "meaning": "高貴だ、並々でない"
  },
  {
    "id": "kobun-047",
    "word": "おとなし（大人し）",
    "meaning": "思慮分別がある、主だっている"
  },
  {
    "id": "kobun-048",
    "word": "ゆかし",
    "meaning": "見たい、聞きたい、知りたい、心ひかれる"
  },
  {
    "id": "kobun-049",
    "word": "なつかし",
    "meaning": "親しみ深い"
  },
  {
    "id": "kobun-050",
    "word": "はづかし（恥ずかし）",
    "meaning": "立派だ"
  },
  {
    "id": "kobun-051",
    "word": "こころにくし",
    "meaning": "奥ゆかしい"
  },
  {
    "id": "kobun-052",
    "word": "うつくし（美し）",
    "meaning": "かわいい"
  },
  {
    "id": "kobun-053",
    "word": "かなし",
    "meaning": "いとしい"
  },
  {
    "id": "kobun-054",
    "word": "らうたし",
    "meaning": "かわいい"
  },
  {
    "id": "kobun-055",
    "word": "めやすし（目安し）",
    "meaning": "感じがよい"
  },
  {
    "id": "kobun-056",
    "word": "あやし（怪し、賤し）",
    "meaning": "不思議だ、身分が低い、粗末だ"
  },
  {
    "id": "kobun-057",
    "word": "さうざうし",
    "meaning": "物足りない"
  },
  {
    "id": "kobun-058",
    "word": "つれなし",
    "meaning": "平然としている、冷淡だ"
  },
  {
    "id": "kobun-059",
    "word": "なめし",
    "meaning": "無礼だ"
  },
  {
    "id": "kobun-060",
    "word": "おどろおどろし",
    "meaning": "大げさだ、気味が悪い"
  },
  {
    "id": "kobun-061",
    "word": "憂し",
    "meaning": "つらい、いやだ"
  },
  {
    "id": "kobun-062",
    "word": "むつかし",
    "meaning": "うっとうしい、気味が悪い"
  },
  {
    "id": "kobun-063",
    "word": "すさまじ",
    "meaning": "興ざめだ、殺風景だ"
  },
  {
    "id": "kobun-064",
    "word": "びんなし（便無し）",
    "meaning": "不都合だ、気の毒だ"
  },
  {
    "id": "kobun-065",
    "word": "いとほし",
    "meaning": "気の毒だ"
  },
  {
    "id": "kobun-066",
    "word": "いはけなし",
    "meaning": "子どもっぽい"
  },
  {
    "id": "kobun-067",
    "word": "つらし",
    "meaning": "薄情だ"
  },
  {
    "id": "kobun-068",
    "word": "ところせし（所狭し）",
    "meaning": "窮屈だ"
  },
  {
    "id": "kobun-069",
    "word": "うしろめたし",
    "meaning": "気がかりだ"
  },
  {
    "id": "kobun-070",
    "word": "かたはらいたし",
    "meaning": "きまり悪い、苦々しい、気の毒だ"
  },
  {
    "id": "kobun-071",
    "word": "わりなし",
    "meaning": "ひどい、どうしようもない、苦しい"
  },
  {
    "id": "kobun-072",
    "word": "本意なし",
    "meaning": "残念だ"
  },
  {
    "id": "kobun-073",
    "word": "あさまし",
    "meaning": "驚くほどだ、あきれるほどだ、情けない"
  },
  {
    "id": "kobun-074",
    "word": "めざまし",
    "meaning": "きにくわない、すばらしい"
  },
  {
    "id": "kobun-075",
    "word": "いみじ",
    "meaning": "すばらしい、ひどい、とても"
  },
  {
    "id": "kobun-076",
    "word": "ゆゆし",
    "meaning": "不吉だ、すばらしい、はなはだしく"
  },
  {
    "id": "kobun-077",
    "word": "やさし",
    "meaning": "優美だ、上品だ、殊勝だ"
  },
  {
    "id": "kobun-078",
    "word": "しるし（著し）",
    "meaning": "はっきりと分かる、〜のとおりに"
  },
  {
    "id": "kobun-079",
    "word": "とし（疾し）",
    "meaning": "早い"
  },
  {
    "id": "kobun-080",
    "word": "ゆくりなし",
    "meaning": "突然だ"
  },
  {
    "id": "kobun-081",
    "word": "おぼつかなし",
    "meaning": "はっきりしない、気がかりだ、待ち遠しい"
  },
  {
    "id": "kobun-082",
    "word": "心もとなし",
    "meaning": "かすかだ、不安だ、じれったい"
  },
  {
    "id": "kobun-083",
    "word": "あはれなり",
    "meaning": "しみじみと心に深く感じられる"
  },
  {
    "id": "kobun-084",
    "word": "つれづれなり（徒然なり）",
    "meaning": "退屈である、ものさびしい"
  },
  {
    "id": "kobun-085",
    "word": "すずろなり、そぞろなり（漫ろなり）",
    "meaning": "わけもない、思いがけない、むやみやたらだ"
  },
  {
    "id": "kobun-086",
    "word": "まめなり、まめやかなり",
    "meaning": "まじめである、実用的である"
  },
  {
    "id": "kobun-087",
    "word": "あだなり（徒なり）",
    "meaning": "はかない、浮気だ"
  },
  {
    "id": "kobun-088",
    "word": "いたづらなり（徒らなり）",
    "meaning": "役に立たない、むなしい"
  },
  {
    "id": "kobun-089",
    "word": "優なり",
    "meaning": "優れている、優雅である"
  },
  {
    "id": "kobun-090",
    "word": "あてなり（貴なり）",
    "meaning": "高貴である、上品である"
  },
  {
    "id": "kobun-091",
    "word": "あからさまなり",
    "meaning": "ほんのちょっと"
  },
  {
    "id": "kobun-092",
    "word": "みそかなり（密かなり）",
    "meaning": "ひそかに"
  },
  {
    "id": "kobun-093",
    "word": "おろかなり（疎かなり）",
    "meaning": "いい加減だ、並ひととおりだ、言い尽くせない"
  },
  {
    "id": "kobun-094",
    "word": "をこなり",
    "meaning": "愚かだ、ばかばかしい"
  },
  {
    "id": "kobun-095",
    "word": "むげなり（無下ない）",
    "meaning": "ひどい、ひどく"
  },
  {
    "id": "kobun-096",
    "word": "なかなかなり",
    "meaning": "中途半端だ、かえってないほうがましだ"
  },
  {
    "id": "kobun-097",
    "word": "手",
    "meaning": "字、演奏法"
  },
  {
    "id": "kobun-098",
    "word": "文、書",
    "meaning": "手紙、漢詩"
  },
  {
    "id": "kobun-099",
    "word": "消息",
    "meaning": "手紙、訪問の申し入れ"
  },
  {
    "id": "kobun-100",
    "word": "あそび（遊び）",
    "meaning": "管弦の遊び"
  },
  {
    "id": "kobun-101",
    "word": "うへ（上）",
    "meaning": "帝、奥様"
  },
  {
    "id": "kobun-102",
    "word": "おほやけ（公）",
    "meaning": "朝廷、帝"
  },
  {
    "id": "kobun-103",
    "word": "うち",
    "meaning": "宮中、帝"
  },
  {
    "id": "kobun-104",
    "word": "御前",
    "meaning": "お側"
  },
  {
    "id": "kobun-105",
    "word": "みゆき",
    "meaning": "お出まし"
  },
  {
    "id": "kobun-106",
    "word": "たより",
    "meaning": "よりどころ、つて、よい機会"
  },
  {
    "id": "kobun-107",
    "word": "物語",
    "meaning": "世間話"
  },
  {
    "id": "kobun-108",
    "word": "ためし",
    "meaning": "先例"
  },
  {
    "id": "kobun-109",
    "word": "いそぎ",
    "meaning": "準備"
  },
  {
    "id": "kobun-110",
    "word": "用意",
    "meaning": "気配り"
  },
  {
    "id": "kobun-111",
    "word": "かたち",
    "meaning": "容貌"
  },
  {
    "id": "kobun-112",
    "word": "かげ",
    "meaning": "光、姿"
  },
  {
    "id": "kobun-113",
    "word": "けしき",
    "meaning": "様子、機嫌、意向"
  },
  {
    "id": "kobun-114",
    "word": "こころざし",
    "meaning": "愛情、お礼の贈り物"
  },
  {
    "id": "kobun-115",
    "word": "本意",
    "meaning": "かねてからの願い"
  },
  {
    "id": "kobun-116",
    "word": "こと",
    "meaning": "言葉、和歌"
  },
  {
    "id": "kobun-117",
    "word": "わざ",
    "meaning": "こと、葬儀"
  },
  {
    "id": "kobun-118",
    "word": "よろづ",
    "meaning": "さまざま、何ごとにつけても"
  },
  {
    "id": "kobun-119",
    "word": "ことわり",
    "meaning": "道理"
  },
  {
    "id": "kobun-120",
    "word": "ひがごと",
    "meaning": "間違い"
  },
  {
    "id": "kobun-121",
    "word": "そらごと",
    "meaning": "嘘"
  },
  {
    "id": "kobun-122",
    "word": "しるし",
    "meaning": "効き目、ご利益、きざし"
  },
  {
    "id": "kobun-123",
    "word": "料",
    "meaning": "ため"
  },
  {
    "id": "kobun-124",
    "word": "禄",
    "meaning": "ほうび"
  },
  {
    "id": "kobun-125",
    "word": "としごろ",
    "meaning": "長年"
  },
  {
    "id": "kobun-126",
    "word": "つとめて",
    "meaning": "早朝、翌朝"
  },
  {
    "id": "kobun-127",
    "word": "世",
    "meaning": "男女の仲"
  },
  {
    "id": "kobun-128",
    "word": "いかで",
    "meaning": "どうして、なんとかして"
  },
  {
    "id": "kobun-129",
    "word": "いかが",
    "meaning": "どうして、どんなにか"
  },
  {
    "id": "kobun-130",
    "word": "など",
    "meaning": "どうして"
  },
  {
    "id": "kobun-131",
    "word": "いつしか",
    "meaning": "いつの間にか、早く"
  },
  {
    "id": "kobun-132",
    "word": "おのづから",
    "meaning": "たまたま、もしかして"
  },
  {
    "id": "kobun-133",
    "word": "なほ",
    "meaning": "なんとしてもやはり"
  },
  {
    "id": "kobun-134",
    "word": "いとど",
    "meaning": "ますます"
  },
  {
    "id": "kobun-135",
    "word": "げに",
    "meaning": "本当に"
  },
  {
    "id": "kobun-136",
    "word": "かく",
    "meaning": "このように"
  },
  {
    "id": "kobun-137",
    "word": "さ",
    "meaning": "そのように"
  },
  {
    "id": "kobun-138",
    "word": "しか",
    "meaning": "そのように"
  },
  {
    "id": "kobun-139",
    "word": "と",
    "meaning": "あのように"
  },
  {
    "id": "kobun-140",
    "word": "やがて",
    "meaning": "そのまま、すぐに"
  },
  {
    "id": "kobun-141",
    "word": "すなはち",
    "meaning": "すぐに"
  },
  {
    "id": "kobun-142",
    "word": "やうやう",
    "meaning": "しだいに"
  },
  {
    "id": "kobun-143",
    "word": "やをら",
    "meaning": "そっと"
  },
  {
    "id": "kobun-144",
    "word": "なかなか",
    "meaning": "かえって"
  },
  {
    "id": "kobun-145",
    "word": "さすがに",
    "meaning": "そうはいってもやはり、なんといってもやはり"
  },
  {
    "id": "kobun-146",
    "word": "かたみに",
    "meaning": "互いに"
  },
  {
    "id": "kobun-147",
    "word": "うたて",
    "meaning": "いやな感じに、異様に怪しく"
  },
  {
    "id": "kobun-148",
    "word": "なべて",
    "meaning": "一般に、並ひととおり"
  },
  {
    "id": "kobun-149",
    "word": "わざと",
    "meaning": "わざわざ、特に、正式な"
  },
  {
    "id": "kobun-150",
    "word": "あまた",
    "meaning": "たくさん"
  },
  {
    "id": "kobun-151",
    "word": "ここら",
    "meaning": "たくさん、たいそう"
  },
  {
    "id": "kobun-152",
    "word": "え",
    "meaning": "ことができない"
  },
  {
    "id": "kobun-153",
    "word": "な〜そ",
    "meaning": "〜するな、〜してはならない"
  },
  {
    "id": "kobun-154",
    "word": "おほかた",
    "meaning": "まったく"
  },
  {
    "id": "kobun-155",
    "word": "さらに",
    "meaning": "まったく"
  },
  {
    "id": "kobun-156",
    "word": "世に",
    "meaning": "まったく、実に"
  },
  {
    "id": "kobun-157",
    "word": "たえて",
    "meaning": "まったく"
  },
  {
    "id": "kobun-158",
    "word": "つゆ",
    "meaning": "少しも"
  },
  {
    "id": "kobun-159",
    "word": "ゆめ",
    "meaning": "決して"
  },
  {
    "id": "kobun-160",
    "word": "つやつや",
    "meaning": "まったく"
  },
  {
    "id": "kobun-161",
    "word": "をさをさ",
    "meaning": "ほとんど"
  },
  {
    "id": "kobun-162",
    "word": "よも",
    "meaning": "まさか"
  },
  {
    "id": "kobun-163",
    "word": "あなかしこ",
    "meaning": "決して"
  },
  {
    "id": "kobun-164",
    "word": "ためらふ",
    "meaning": "気持ちを静める"
  },
  {
    "id": "kobun-165",
    "word": "やすらふ",
    "meaning": "ためらう"
  },
  {
    "id": "kobun-166",
    "word": "かたらふ",
    "meaning": "語り合う"
  },
  {
    "id": "kobun-167",
    "word": "住む",
    "meaning": "通う"
  },
  {
    "id": "kobun-168",
    "word": "やむ",
    "meaning": "終わる"
  },
  {
    "id": "kobun-169",
    "word": "うつろふ",
    "meaning": "色あせる"
  },
  {
    "id": "kobun-170",
    "word": "見出だす",
    "meaning": "外を見る"
  },
  {
    "id": "kobun-171",
    "word": "もてなす",
    "meaning": "振る舞う"
  },
  {
    "id": "kobun-172",
    "word": "あつかふ",
    "meaning": "面倒を見る"
  },
  {
    "id": "kobun-173",
    "word": "あくがる",
    "meaning": "さまよいでる"
  },
  {
    "id": "kobun-174",
    "word": "あふ",
    "meaning": "結婚する"
  },
  {
    "id": "kobun-175",
    "word": "しほたる",
    "meaning": "涙を流す"
  },
  {
    "id": "kobun-176",
    "word": "かきくらす",
    "meaning": "空を暗くする"
  },
  {
    "id": "kobun-177",
    "word": "まどふ",
    "meaning": "迷う"
  },
  {
    "id": "kobun-178",
    "word": "たばかる",
    "meaning": "工夫する"
  },
  {
    "id": "kobun-179",
    "word": "すさぶ",
    "meaning": "興じる"
  },
  {
    "id": "kobun-180",
    "word": "すまふ",
    "meaning": "抵抗する"
  },
  {
    "id": "kobun-181",
    "word": "まねぶ",
    "meaning": "まねる"
  },
  {
    "id": "kobun-182",
    "word": "ねぶ",
    "meaning": "年をとる"
  },
  {
    "id": "kobun-183",
    "word": "おきつ",
    "meaning": "決めておく"
  },
  {
    "id": "kobun-184",
    "word": "うれふ",
    "meaning": "訴える"
  },
  {
    "id": "kobun-185",
    "word": "むすぶ",
    "meaning": "できる"
  },
  {
    "id": "kobun-186",
    "word": "とぶらふ",
    "meaning": "弔う"
  },
  {
    "id": "kobun-187",
    "word": "やつす",
    "meaning": "質素にする"
  },
  {
    "id": "kobun-188",
    "word": "さはる",
    "meaning": "差し支える"
  },
  {
    "id": "kobun-189",
    "word": "かしこまる",
    "meaning": "恐縮する"
  },
  {
    "id": "kobun-190",
    "word": "かこつ",
    "meaning": "嘆く"
  },
  {
    "id": "kobun-191",
    "word": "わく",
    "meaning": "理解する"
  },
  {
    "id": "kobun-192",
    "word": "つつむ",
    "meaning": "遠慮する"
  },
  {
    "id": "kobun-193",
    "word": "あらまほし",
    "meaning": "望ましい"
  },
  {
    "id": "kobun-194",
    "word": "らうらうじ",
    "meaning": "巧みだ"
  },
  {
    "id": "kobun-195",
    "word": "うるせし",
    "meaning": "賢い"
  },
  {
    "id": "kobun-196",
    "word": "はかばかし",
    "meaning": "しっかりしている"
  },
  {
    "id": "kobun-197",
    "word": "をさをさし",
    "meaning": "しっかりしている"
  },
  {
    "id": "kobun-198",
    "word": "さうなし",
    "meaning": "比べるものがない"
  },
  {
    "id": "kobun-199",
    "word": "くまなし",
    "meaning": "陰がない"
  },
  {
    "id": "kobun-200",
    "word": "ずちなし",    "meaning": "どうしようもない"
  },
  {
    "id": "kobun-201",
    "word": "さがなし",
    "meaning": "意地が悪い"
  },
  {
    "id": "kobun-202",
    "word": "あいなし",
    "meaning": "つまらない"
  },
  {
    "id": "kobun-203",
    "word": "まさなし",
    "meaning": "よくない"
  },
  {
    "id": "kobun-204",
    "word": "はかなし",
    "meaning": "頼りない"
  },
  {
    "id": "kobun-205",
    "word": "こころづきなし",
    "meaning": "きにくわない"
  },
  {
    "id": "kobun-206",
    "word": "あへなし",
    "meaning": "落胆している"
  },
  {
    "id": "kobun-207",
    "word": "おほけなし",
    "meaning": "身のほど知らずだ"
  },
  {
    "id": "kobun-208",
    "word": "よしなし",
    "meaning": "つまらない"
  },
  {
    "id": "kobun-209",
    "word": "はしたなし",
    "meaning": "きまり悪い"
  },
  {
    "id": "kobun-210",
    "word": "しどけなし",
    "meaning": "怠慢だ"
  },
  {
    "id": "kobun-211",
    "word": "いぎたなし",
    "meaning": "寝坊だ"
  },
  {
    "id": "kobun-212",
    "word": "ひとわろし",
    "meaning": "みっともない"
  },
  {
    "id": "kobun-213",
    "word": "いぶせし",
    "meaning": "うっとうしい"
  },
  {
    "id": "kobun-214",
    "word": "くちをし",
    "meaning": "残念だ"
  },
  {
    "id": "kobun-215",
    "word": "あたらし",
    "meaning": "もったいない"
  },
  {
    "id": "kobun-216",
    "word": "ねたし",
    "meaning": "くやしい"
  },
  {
    "id": "kobun-217",
    "word": "こちたし",
    "meaning": "うるさい"
  },
  {
    "id": "kobun-218",
    "word": "けし",
    "meaning": "異様だ"
  },
  {
    "id": "kobun-219",
    "word": "わびし",
    "meaning": "苦しい"
  },
  {
    "id": "kobun-220",
    "word": "こころぐるし",
    "meaning": "気の毒だ"
  },
  {
    "id": "kobun-221",
    "word": "まだし",
    "meaning": "まだ早い"
  },
  {
    "id": "kobun-222",
    "word": "さかし",
    "meaning": "優れている"
  },
  {
    "id": "kobun-223",
    "word": "まばゆし",
    "meaning": "まぶしい"
  },
  {
    "id": "kobun-224",
    "word": "かたじけなし",
    "meaning": "おそれ多い"
  },
  {
    "id": "kobun-225",
    "word": "かしこし",
    "meaning": "おそれ多い"
  },
  {
    "id": "kobun-226",
    "word": "しげし",
    "meaning": "多い"
  },
  {
    "id": "kobun-227",
    "word": "すごし",
    "meaning": "気味が悪い"
  },
  {
    "id": "kobun-228",
    "word": "いたし",
    "meaning": "すばらしい"
  },
  {
    "id": "kobun-229",
    "word": "おぼろけなり",
    "meaning": "並ひととおりだ"
  },
  {
    "id": "kobun-230",
    "word": "なのめなり",
    "meaning": "並ひととおりだ"
  },
  {
    "id": "kobun-231",
    "word": "清らなり",
    "meaning": "清らかで美しい"
  },
  {
    "id": "kobun-232",
    "word": "まほなり",
    "meaning": "完全である"
  },
  {
    "id": "kobun-233",
    "word": "あらはなり",
    "meaning": "まる見えである"
  },
  {
    "id": "kobun-234",
    "word": "あながちなり",
    "meaning": "強引だ"
  },
  {
    "id": "kobun-235",
    "word": "せちなり",
    "meaning": "切実である"
  },
  {
    "id": "kobun-236",
    "word": "とみなり",
    "meaning": "急だ"
  },
  {
    "id": "kobun-237",
    "word": "うちつけなり",
    "meaning": "にわかだ"
  },
  {
    "id": "kobun-238",
    "word": "さらなり",
    "meaning": "言うまでもない"
  },
  {
    "id": "kobun-239",
    "word": "ねんごろなり",
    "meaning": "心を込めている"
  },
  {
    "id": "kobun-240",
    "word": "おいらかなり",
    "meaning": "おっとりしている"
  },
  {
    "id": "kobun-241",
    "word": "あやにくなり",
    "meaning": "意地が悪い"
  },
  {
    "id": "kobun-242",
    "word": "おぼえ",
    "meaning": "評判"
  },
  {
    "id": "kobun-243",
    "word": "ひま",
    "meaning": "すき間"
  },
  {
    "id": "kobun-244",
    "word": "いとま",
    "meaning": "ひま"
  },
  {
    "id": "kobun-245",
    "word": "才",
    "meaning": "才能"
  },
  {
    "id": "kobun-246",
    "word": "よろこび",
    "meaning": "お礼"
  },
  {
    "id": "kobun-247",
    "word": "こころばへ",
    "meaning": "気だて"
  },
  {
    "id": "kobun-248",
    "word": "こころっくし",
    "meaning": "物思いをすること"
  },
  {
    "id": "kobun-249",
    "word": "そこ",
    "meaning": "あなた"
  },
  {
    "id": "kobun-250",
    "word": "ここ",
    "meaning": "このわたし"
  },
  {
    "id": "kobun-251",
    "word": "かれ",
    "meaning": "あの人"
  },
  {
    "id": "kobun-252",
    "word": "それ",
    "meaning": "その人"
  },
  {
    "id": "kobun-253",
    "word": "これ",
    "meaning": "このわたし"
  },
  {
    "id": "kobun-254",
    "word": "あなた",
    "meaning": "向こう"
  },
  {
    "id": "kobun-255",
    "word": "そなた",
    "meaning": "あなた"
  },
  {
    "id": "kobun-256",
    "word": "こなた",
    "meaning": "このわたし"
  },
  {
    "id": "kobun-257",
    "word": "そのかみ",
    "meaning": "その当時"
  },
  {
    "id": "kobun-258",
    "word": "せうと",
    "meaning": "兄"
  },
  {
    "id": "kobun-259",
    "word": "おとうと",
    "meaning": "妹"
  },
  {
    "id": "kobun-260",
    "word": "きも",
    "meaning": "いとしいあなた"
  },
  {
    "id": "kobun-261",
    "word": "つま",
    "meaning": "夫"
  },
  {
    "id": "kobun-262",
    "word": "はらから",
    "meaning": "兄弟"
  },
  {
    "id": "kobun-263",
    "word": "かたへ",
    "meaning": "半分、傍ら、仲間"
  },
  {
    "id": "kobun-264",
    "word": "ほど",
    "meaning": "ころ、広さ、身分、様子"
  },
  {
    "id": "kobun-265",
    "word": "かぎり",
    "meaning": "限界、極致、臨終、すべて"
  },
  {
    "id": "kobun-266",
    "word": "きは",
    "meaning": "身分"
  },
  {
    "id": "kobun-267",
    "word": "ついで",
    "meaning": "序列、機会"
  },
  {
    "id": "kobun-268",
    "word": "沙汰",
    "meaning": "評議、裁き、命令、噂"
  },
  {
    "id": "kobun-269",
    "word": "とが",
    "meaning": "欠点、罪"
  },
  {
    "id": "kobun-270",
    "word": "け",
    "meaning": "ため"
  },
  {
    "id": "kobun-271",
    "word": "よし",
    "meaning": "風情、由緒、手立て、こと"
  },
  {
    "id": "kobun-272",
    "word": "やう",
    "meaning": "様子、理由、方法、〜ことには"
  },
  {
    "id": "kobun-273",
    "word": "ちぎり",
    "meaning": "約束、宿縁"
  },
  {
    "id": "kobun-274",
    "word": "ほだし",
    "meaning": "障害となるもの"
  },
  {
    "id": "kobun-275",
    "word": "あやめ",
    "meaning": "道理"
  },
  {
    "id": "kobun-276",
    "word": "うつつ",
    "meaning": "現実、正気"
  },
  {
    "id": "kobun-277",
    "word": "あるじ",
    "meaning": "もてなし"
  },
  {
    "id": "kobun-278",
    "word": "ふるさと",
    "meaning": "なじみの土地、わが家"
  },
  {
    "id": "kobun-279",
    "word": "さて",
    "meaning": "そのまま、そのほか"
  },
  {
    "id": "kobun-280",
    "word": "さながら",
    "meaning": "そのまま、すべて"
  },
  {
    "id": "kobun-281",
    "word": "いま",
    "meaning": "すぐに、もう"
  },
  {
    "id": "kobun-282",
    "word": "せめて",
    "meaning": "強いて、ひどく"
  },
  {
    "id": "kobun-283",
    "word": "むべ・うべ",
    "meaning": "なるほど"
  },
  {
    "id": "kobun-284",
    "word": "かつ",
    "meaning": "一方では、すぐに"
  },
  {
    "id": "kobun-285",
    "word": "ひねもす",
    "meaning": "一日中"
  },
  {
    "id": "kobun-286",
    "word": "かまへて",
    "meaning": "決して、なんとかして"
  },
  {
    "id": "kobun-287",
    "word": "あへて",
    "meaning": "まったく"
  },
  {
    "id": "kobun-288",
    "word": "かけて（も）",
    "meaning": "まったく、決して"
  },
  {
    "id": "kobun-289",
    "word": "さだめて",
    "meaning": "きっと"
  },
  {
    "id": "kobun-290",
    "word": "のたまふ、のたまはす",
    "meaning": "おっしゃる"
  },
  {
    "id": "kobun-291",
    "word": "仰す",
    "meaning": "おっしゃる"
  },
  {
    "id": "kobun-292",
    "word": "聞こゆ、聞こえさす",
    "meaning": "申し上げる、（お）〜申し上げる"
  },
  {
    "id": "kobun-293",
    "word": "申す",
    "meaning": "申し上げる、（お）〜申し上げる"
  },
  {
    "id": "kobun-294",
    "word": "奏す",
    "meaning": "申し上げる"
  },
  {
    "id": "kobun-295",
    "word": "啓す",
    "meaning": "申し上げる"
  },
  {
    "id": "kobun-296",
    "word": "承る",
    "meaning": "お受けする、お聞きする"
  },
  {
    "id": "kobun-297",
    "word": "給ふ",
    "meaning": "お与えになる、下さる、〜なさる、お〜になる、〜（ており）ます"
  },
  {
    "id": "kobun-298",
    "word": "たまはす",
    "meaning": "お与えになる"
  },
  {
    "id": "kobun-299",
    "word": "たまはる",
    "meaning": "いただく"
  },
  {
    "id": "kobun-300",
    "word": "召す",
    "meaning": "お呼びになる、お取り寄せになる、お召しになる、お乗りになる"
  },
  {
    "id": "kobun-301",
    "word": "思す、思し召す",
    "meaning": "お思いになる"
  },
  {
    "id": "kobun-302",
    "word": "おほとのごもる",
    "meaning": "おやすみになる"
  },
  {
    "id": "kobun-303",
    "word": "さぶらふ、さうらふ",
    "meaning": "お仕え申し上げる、あります、〜（でござい）ます"
  },
  {
    "id": "kobun-304",
    "word": "はべり",
    "meaning": "お仕え申し上げる、あります、〜（でござい）ます"
  },
  {
    "id": "kobun-305",
    "word": "奉る",
    "meaning": "差し上げる、（お）〜申し上げる、お召しになる、召し上がる、お乗 りになる"
  },
  {
    "id": "kobun-306",
    "word": "参らす",
    "meaning": "差し上げる、（お）〜申し上げる"
  },
  {
    "id": "kobun-307",
    "word": "まゐる、まうづ",
    "meaning": "参上する、差し上げる、召し上がる"
  },
  {
    "id": "kobun-308",
    "word": "まかる、まかづ",
    "meaning": "退出する"
  },
  {
    "id": "kobun-309",
    "word": "あそばす",
    "meaning": "なさる"
  },
  {
    "id": "kobun-310",
    "word": "つか（う）まつる",
    "meaning": "お仕え申し上げる、し申し上げる"
  },
  {
    "id": "kobun-311",
    "word": "聞こし召す",
    "meaning": "お聞きになる、召し上がる"
  },
  {
    "id": "kobun-312",
    "word": "しろしめす",
    "meaning": "知っていらっしゃる、お治めになる"
  },
  {
    "id": "kobun-313",
    "word": "おはす、おはします",
    "meaning": "いらっしゃる、〜（て）いらっしゃる"
  },
  {
    "id": "kobun-314",
    "word": "います、ます、増します、いますかり",
    "meaning": "いらっしゃる、〜（て）いらっしゃる"
  },
  {
    "id": "kobun-315",
    "word": "御覧ず",
    "meaning": "御覧になる"
  }
];
if (typeof module !== "undefined") module.exports = KOBUN315_WORDS;
