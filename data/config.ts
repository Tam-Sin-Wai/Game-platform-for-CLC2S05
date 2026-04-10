/**
 * 遊戲配置文件
 * 此文件包含遊戲的全局配置
 */

export const gameConfig = {
  // 遊戲名稱
  title: "興趣班遊戲學習平台",
  description: "為小學1年級學生設計的互動學習遊戲",

  // 遊戲列表
  games: [
    {
      id: "matching",
      name: "選擇題遊戲",
      description: "選出正確的興趣班詞語",
      icon: "✓",
      color: "blue",
    },
    {
      id: "filling",
      name: "填空遊戲",
      description: "填入正確的詞語",
      icon: "📝",
      color: "green",
    },
    {
      id: "sentences",
      name: "有的有的遊戲",
      description: "完成「有的...有的...」句式",
      icon: "📖",
      color: "pink",
    },
    {
      id: "characters",
      name: "認字遊戲",
      description: "認識言字旁的單字",
      icon: "🔤",
      color: "orange",
    },
  ],

  // 成績評級
  gradeScale: [
    { min: 0, max: 59, message: "別灰心，下次會更好！", emoji: "💪" },
    { min: 60, max: 79, message: "不錯喔！再加油！", emoji: "👍" },
    { min: 80, max: 99, message: "太棒了！你做得很好！", emoji: "⭐" },
    { min: 100, max: 100, message: "完美！你是小小學者！", emoji: "🏆" },
  ],

  // UI 配置
  ui: {
    languanguage: "zh-Hant",
    fontSize: {
      small: "14px",
      medium: "16px",
      large: "18px",
      title: "24px",
      heading: "32px",
    },
  },
};

export default gameConfig;
