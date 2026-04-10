/**
 * 遊戲相關的 TypeScript 類型定義
 */

// 遊戲類型
export interface Game {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}

// 匹配題目
export interface MatchingQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  image: string;
}

// 填空題目
export interface FillingQuestion {
  id: number;
  sentence: string;
  options: string[];
  correctAnswer: string;
  image: string;
}

// 「有的...有的...」題目
export interface HaveSentenceQuestion {
  id: number;
  sentence: string;
  blanks: number;
  answers: string[][];
  hints: string[];
}

// 漢字
export interface Character {
  character: string;
  pinyin: string;
  meaning: string;
  stroke: number;
}

// 遊戲結果
export interface GameResult {
  gameName: string;
  totalQuestions: number;
  score: number;
  percentage: number;
  timestamp: Date;
}

// 玩家成績
export interface PlayerScore {
  gameId: string;
  gameName: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  playedAt: Date;
}

// 遊戲配置
export interface GameConfig {
  title: string;
  description: string;
  games: Game[];
  gradeScale: GradeLevel[];
  ui: UIConfig;
}

// 成績等級
export interface GradeLevel {
  min: number;
  max: number;
  message: string;
  emoji: string;
}

// UI 配置
export interface UIConfig {
  language: string;
  fontSize: {
    small: string;
    medium: string;
    large: string;
    title: string;
    heading: string;
  };
}

// 遊戲狀態
export type GameState = "menu" | "playing" | "result" | "paused";

// 遊戲頁面類型
export type GamePageType =
  | "menu"
  | "matching"
  | "filling"
  | "sentences"
  | "characters"
  | "result";
