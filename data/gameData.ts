// 遊戲數據

// 興趣班詞語
export const interestClasses = [
  { word: "武術班", pinyin: "wǔ shù bān" },
  { word: "籃球", pinyin: "lán qiú" },
  { word: "繪畫", pinyin: "huì huà" },
  { word: "象棋", pinyin: "xiàng qí" },
  { word: "笛子", pinyin: "dí zi" },
  { word: "書法", pinyin: "shū fǎ" },
];

// 「有的...有的...」句式題目
export const haveSentences = [
  {
    id: 1,
    sentence: "有的班級玩______，有的班級玩______。",
    blanks: 2,
    answers: [["籃球", "象棋"], ["籃球", "武術班"], ["繪畫", "書法"]],
    hints: ["運動"],
  },
  {
    id: 2,
    sentence: "有的同學學______，有的同學學______。",
    blanks: 2,
    answers: [["武術班", "象棋"], ["笛子", "書法"], ["繪畫", "籃球"]],
    hints: ["興趣班"],
  },
  {
    id: 3,
    sentence: "有的小朋友喜歡______，有的小朋友喜歡______。",
    blanks: 2,
    answers: [["籃球", "繪畫"], ["武術班", "笛子"], ["象棋", "書法"]],
    hints: ["興趣"],
  },
];

// 言字旁的單字
export const wordsWithSpeechRadical = [
  { character: "說", pinyin: "shuō", meaning: "講話", stroke: 9 },
  { character: "話", pinyin: "huà", meaning: "言語", stroke: 8 },
  { character: "詞", pinyin: "cí", meaning: "詞語", stroke: 12 },
  { character: "語", pinyin: "yǔ", meaning: "言語", stroke: 14 },
  { character: "請", pinyin: "qǐng", meaning: "邀請", stroke: 10 },
  { character: "謝", pinyin: "xiè", meaning: "感謝", stroke: 17 },
  { character: "警", pinyin: "jǐng", meaning: "警告", stroke: 12 },
  { character: "訪", pinyin: "fǎng", meaning: "拜訪", stroke: 11 },
];

// 選擇題遊戲 - 興趣班配對
export const matchingQuestions = [
  {
    id: 1,
    question: "下列哪一個是興趣班？",
    options: ["武術班", "數學班", "語文班", "體育班"],
    correctAnswer: 0,
    image: "⚔️",
  },
  {
    id: 2,
    question: "哪一個不是興趣班？",
    options: ["籃球", "繪畫", "背誦", "書法"],
    correctAnswer: 2,
    image: "📚",
  },
  {
    id: 3,
    question: "用來下棋的興趣班是？",
    options: ["武術班", "象棋", "笛子", "籃球"],
    correctAnswer: 1,
    image: "♟️",
  },
  {
    id: 4,
    question: "用來吹奏的樂器是？",
    options: ["笛子", "籃球", "書法", "繪畫"],
    correctAnswer: 0,
    image: "🎵",
  },
  {
    id: 5,
    question: "可以做出漂亮畫作的興趣班是？",
    options: ["武術班", "象棋", "繪畫", "籃球"],
    correctAnswer: 2,
    image: "🎨",
  },
  {
    id: 6,
    question: "可以強身健體的興趣班有？",
    options: ["繪畫", "武術班和籃球", "書法", "象棋"],
    correctAnswer: 1,
    image: "💪",
  },
];

// 填空題遊戲 - 詞語填空
export const fillingBlankQuestions = [
  {
    id: 1,
    sentence: "小王喜歡去參加_______班。",
    options: ["武術", "籃球"],
    correctAnswer: "武術",
    image: "⚔️",
  },
  {
    id: 2,
    sentence: "每週六，我去學_______。",
    options: ["繪畫", "象棋"],
    correctAnswer: "繪畫",
    image: "🎨",
  },
  {
    id: 3,
    sentence: "我喜歡在操場玩_______。",
    options: ["籃球", "書法"],
    correctAnswer: "籃球",
    image: "🏀",
  },
  {
    id: 4,
    sentence: "爺爺在棋社下_______。",
    options: ["象棋", "笛子"],
    correctAnswer: "象棋",
    image: "♟️",
  },
  {
    id: 5,
    sentence: "小美學會了吹_______。",
    options: ["笛子", "武術"],
    correctAnswer: "笛子",
    image: "🎵",
  },
  {
    id: 6,
    sentence: "老師教我們寫_______。",
    options: ["書法", "籃球"],
    correctAnswer: "書法",
    image: "✏️",
  },
];
