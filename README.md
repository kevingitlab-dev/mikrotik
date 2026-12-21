# MikroTik 專業技術服務團隊 / MikroTik Professional Service Team

官方網站原始碼，部署於 <https://ros.tengbps.com/>。技術棧：Vite + TypeScript + Tailwind CSS v4（建置期預編譯，無 CDN）。設計規範見 [DESIGN.md](DESIGN.md)。

## 本機開發

需要 Node.js 20+（建議 22）。

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc 型別檢查 + vite build，輸出至 dist/
npm run preview    # 預覽 dist/
```

## 目錄結構

```
public/
  CNAME                 # ros.tengbps.com，建置時原樣複製到 dist/
  assets/certs/         # 5 張認證徽章
  favicon.svg, og-image.svg, robots.txt, sitemap.xml
src/
  main.ts               # 組裝頁面與初始化
  style.css             # Tailwind 主題與設計代幣
  constants.ts          # Email / Telegram / Google 表單 / 導覽項目
  i18n/                 # zh-TW.json, en.json 與切換邏輯
  components/           # Header, Hero, Credentials, Services, TopologyCases,
                        # Comparison(+Process), ScopeEstimator, FAQ, Footer
```

## 修改多語系文案

所有文案位於 `src/i18n/zh-TW.json` 與 `src/i18n/en.json`，**兩個檔案的鍵必須一致**。

- 元件以 `data-i18n="鍵.路徑"` 綁定文字，屬性用 `data-i18n-attr="placeholder:鍵;aria-label:鍵"`。
- SVG 拓樸圖的 `<text>` 同樣使用 `data-i18n`，切換語言時即時更新。
- 語言偏好存於 `localStorage`（`ros-lang`），並同步更新 `<html lang>`、`<title>` 與 meta 描述。
- 協定、型號與認證代碼（WireGuard、MTCNA 等）為技術術語，直接寫在元件中、不翻譯。

新增語言：在 `src/i18n/index.ts` 註冊新 JSON，並在 `Header.ts` 的切換元件加一個按鈕。

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動 `npm ci` → `npm run build`，檢查 `dist/CNAME` 內容為 `ros.tengbps.com`，再部署到 GitHub Pages。

首次使用請在儲存庫 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**，Custom domain 設為 `ros.tengbps.com`。
