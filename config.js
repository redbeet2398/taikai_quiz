// ▼ Supabaseの接続情報（ここを書き換えてください）
const SUPABASE_URL = "https://cviehijghzhsdptlcoas.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_Rm5TWyfIb-CUtSRcJY5iYQ_siavCOcE";

// ▼ 操作画面（admin.html）の誤操作防止PINコード
const ADMIN_PIN = "2004";

// ▼ クイズのカウントダウン秒数
const QUIZ_SECONDS = 10;

// ▼ 11職種リスト
const JOBS = [
  "診療放射線技師",
  "臨床検査技師（検査技術）",
  "臨床検査技師（病理技術）",
  "臨床検査技師（耳鼻咽喉科技術）",
  "理学療法士",
  "作業療法士",
  "言語聴覚士",
  "視能訓練士",
  "臨床工学技士",
  "歯科衛生士",
  "歯科技工士"
];

// ▼ 第1部 クイズ9問のデータ（ここを書き換えて本番問題にできます）
const QUIZZES = {
  quiz_1: {
    title: "第1問：診療放射線技師",
    question: "この最新CT装置の導入価格、およそいくらするでしょう？",
    image: "images/q1.jpg",
    choices: { A: "約 3,000万円", B: "約 1億5,000万円", C: "約 5億円" },
    answer: "B"
  },
  quiz_2: {
    title: "第2問：臨床検査技師（検査）",
    question: "この機器で1日に最大何検体ほど検査できるでしょう？",
    image: "images/q2.jpg",
    choices: { A: "約 200検体", B: "約 1,000検体", C: "約 5,000検体" },
    answer: "B"
  },
  quiz_3: {
    title: "第3問：臨床検査技師（病理）",
    question: "この病理標本の染色方法は何というでしょう？",
    image: "images/q3.jpg",
    choices: { A: "HE染色", B: "グラム染色", C: "PAS染色" },
    answer: "A"
  },
  quiz_4: {
    title: "第4問：臨床検査技師（耳鼻咽喉科）",
    question: "この聴力検査機器を使うとき、患者さんに押してもらうものは？",
    image: "images/q4.jpg",
    choices: { A: "応答スイッチ", B: "足踏みペダル", C: "ハンドベル" },
    answer: "A"
  },
  quiz_5: {
    title: "第5問：理学療法士",
    question: "この歩行補助ロボットの重さは約何kg？",
    image: "images/q5.jpg",
    choices: { A: "約 5kg", B: "約 15kg", C: "約 40kg" },
    answer: "B"
  },
  quiz_6: {
    title: "第6問：作業療法士",
    question: "この自助具は、何をするための道具でしょう？",
    image: "images/q6.jpg",
    choices: { A: "靴下を履く", B: "ペットボトルを開ける", C: "ボタンを留める" },
    answer: "C"
  },
  quiz_7: {
    title: "第7問：言語聴覚士",
    question: "飲み込み（嚥下）の評価でよく使うこの食べ物は？",
    image: "images/q7.jpg",
    choices: { A: "お餅", B: "とろみ付きゼリー", C: "クラッカー" },
    answer: "B"
  },
  quiz_8: {
    title: "第8問：視能訓練士",
    question: "この検査機器で主に測っているものは何でしょう？",
    image: "images/q8.jpg",
    choices: { A: "眼圧", B: "視力のみ", C: "涙の量" },
    answer: "A"
  },
  quiz_9: {
    title: "第9問：臨床工学技士",
    question: "この人工心肺装置のチューブ、全長およそ何メートル？",
    image: "images/q9.jpg",
    choices: { A: "約 2m", B: "約 8m", C: "約 20m" },
    answer: "B"
  }
};
