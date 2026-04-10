# 🎮 興趣班遊戲學習平台

一個專為小學 1 年級學生設計的互動式遊戲學習平台，基於「伴讀實習 2 《興趣班》」教材開發。

## 📚 平台特色

### 遊戲類型

1. **選擇題遊戲** ✓
   - 認識興趣班：武術班、籃球、繪畫、象棋、笛子、書法
   - 題目涵蓋詞語識別和配對

2. **填空遊戲** 📝
   - 根據句子選擇合適的詞語填空
   - 加強詞語理解與運用

3. **「有的...有的...」句式遊戲** 📖
   - 學習和練習「有的...有的...」句型結構
   - 培養造句能力

4. **認字遊戲** 🔤
   - 學習言字旁的漢字
   - 如：說、話、詞、語、請、謝、警、訪
   - 認識字義和筆畫

## 🚀 快速開始

### 環境要求
- Node.js 16+
- npm 或 yarn

### 安裝依賴
```bash
npm install
```

### 開發模式
```bash
npm run dev
```
訪問 [http://localhost:3000](http://localhost:3000)

### 生產構建
```bash
npm run build
npm start
```

## 📱 響應式設計

- 完全響應式界面，適配各種屏幕尺寸
- 針對平板和手機優化過的交互
- 適合小學生操作的大按鈕和清晰的視覺反饋

## 🎨 設計特點

- 色彩繽紛的界面吸引小朋友注意力
- 每個遊戲類型都有唯一的配色主題
- 豐富的表情符號和視覺效果
- 即時反饋和成績評分系統

## 💾 遊戲數據結構

- **興趣班詞語**：6 個基本詞語
- **選擇題**：6 個問題
- **填空題**：6 個問題
- **「有的...有的...」句式**：3 個問題
- **言字旁漢字**：8 個字

## 🏁 成績系統

- 實時倒計分和進度顯示
- 完成後顯示詳細成績
- 百分比計算和成就評級
- 鼓勵性反饋信息

## 🌐 部署到 Vercel

1. 將項目推送到 GitHub
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. 連接 Vercel
   - 訪問 [vercel.com](https://vercel.com)
   - 使用 GitHub 賬號登錄
   - 選擇此倉庫進行部署

3. 自動部署
   - 每次 push 到 main 分支時自動部署
   - 部署速度快，無需額外配置

## 📁 項目結構

```
├── app/
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 主頁面
│   └── globals.css        # 全局樣式
├── components/
│   ├── GameApp.tsx        # 主應用框架
│   ├── MenuScreen.tsx     # 菜單屏幕
│   ├── MatchingGame.tsx   # 選擇題遊戲
│   ├── FillingBlankGame.tsx # 填空遊戲
│   ├── HaveSentencesGame.tsx # 「有的...有的...」遊戲
│   ├── CharacterGame.tsx  # 認字遊戲
│   └── ResultScreen.tsx   # 結果屏幕
├── data/
│   └── gameData.ts        # 遊戲數據
├── public/                # 靜態文件
├── package.json           # 項目配置
└── tsconfig.json          # TypeScript 配置
```

## 🛠️ 技術棧

- **Framework**: Next.js 14
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Deployment**: Vercel

## 📝 自定義遊戲數據

編輯 `data/gameData.ts` 文件可以：
- 添加新的詞語和句式
- 修改問題和選項
- 調整題目難度

## 🎓 教育價值

- 增加學習的趣味性和互動性
- 幫助小朋友鞏固課堂所學
- 通過遊戲化提升學習動力
- 訓練詞語理解和造句能力

## 📚 與教材對應

- 興趣班詞語：來自公民和社會科學教材
- 句式練習：配合語文課程
- 字詞認識：國語文識字教學

## 🤝 貢獻

歡迎提出建議和改進意見！

## 📄 許可證

MIT License

## 👨‍💼 作者

由 Tam Sin Wai 開發

---

**祝小朋友們遊戲學習愉快！** 🎉