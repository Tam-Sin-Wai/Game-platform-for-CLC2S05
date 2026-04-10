# 部署指南

## 在 Vercel 上部署

這個項目已經優化，可以輕鬆在 Vercel 上部署。

### 步驟 1: 準備 GitHub 倉庫

確保您的代碼已經 push 到 GitHub：

```bash
git add .
git commit -m "Add kids learning games platform"
git push origin main
```

### 步驟 2: 連接到 Vercel

1. 訪問 [vercel.com](https://vercel.com)
2. 使用 GitHub 賬號登錄
3. 點擊 "Import Project"
4. 選擇你的 GitHub 倉庫
5. 點擊 "Import"

### 步驟 3: 配置項目

Vercel 會自動檢測 Next.js 項目。只需點擊 "Deploy" 按鈕。

### 步驟 4: 等待部署完成

部署通常需要 1-2 分鐘。完成後，您將獲得一個公開的 URL。

## 本地開發

### 安裝依賴

```bash
npm install
```

### 開發服務器

```bash
npm run dev
```

訪問 [http://localhost:3000](http://localhost:3000)

### 構建生產版本

```bash
npm run build
npm start
```

## 環境配置

如果需要環境變數，在項目根目錄創建 `.env.local` 文件：

```bash
cp .env.local.example .env.local
```

## 疑難排解

### 依賴安裝失敗

```bash
rm -rf node_modules package-lock.json
npm install
```

### 端口已被占用

使用不同的端口運行開發服務器：

```bash
npm run dev -- -p 3001
```

### 構建失敗

清除 Next.js 緩存：

```bash
rm -rf .next
npm run build
```

## 性能優化

- ✅ 圖片優化（使用 Next.js Image）
- ✅ 代碼分割
- ✅ 自動壓縮
- ✅ CDN 緩存
- ✅ 響應式設計

## 監控和維護

在 Vercel 儀表板上，您可以：
- 查看部署歷史
- 監控站點性能
- 查看日誌和錯誤
- 管理域名和 SSL

## 域名配置

1. 在 Vercel 項目設置中進入 "Domains"
2. 添加您的自定義域名
3. 按照說明配置 DNS 設置

## 反饋和支援

如有任何問題，請提交 Issue 或聯繫開發人員。
