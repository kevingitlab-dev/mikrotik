# MikroTik 專業技術服務團隊 / MikroTik Professional Service Team

官方網站原始碼，部署於 <https://ros.tengbps.com/>。

技術棧：**Astro 5（靜態輸出）+ Tailwind CSS v4 + TypeScript**，字體透過 `@fontsource-variable/*` 隨站點自託管（無外部 CDN）。設計規範見 [DESIGN.md](DESIGN.md)。

## 本機開發

需要 Node.js 20+（建議 22）。

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + astro build，輸出至 dist/
npm run preview    # 預覽 dist/
```

## 頁面路由

| 語言 | 首頁 | AI 叢集 RoCE | 企業網路 |
| --- | --- | --- | --- |
| 繁體中文 | `/` | `/ai-cluster/` | `/enterprise/` |
| English | `/en/` | `/en/ai-cluster/` | `/en/enterprise/` |

所有頁面皆在建置期預渲染為靜態 HTML，並設定 `<html lang>`、獨立 `<title>`、`description` 與 `hreflang`。

## 目錄結構

```text
public/
  CNAME                  # ros.tengbps.com，建置時原樣複製到 dist/
  assets/certs/          # 5 張認證徽章 PNG
  favicon.svg
  og-image.svg / .png    # 1200×630 社群分享圖
  robots.txt
  sitemap.xml
src/
  constants.ts           # Email / Telegram / Google 表單 / 官方文件連結 / 認證資料
  styles/global.css      # 深色設計代幣與 Tailwind v4 主題設定
  i18n/
    zh-TW.json           # 繁體中文文案
    en.json              # 英文文案（鍵結構需與 zh-TW.json 一致）
    index.ts             # getDict / path / 型別定義
  layouts/Base.astro     # HTML 骨架、SEO、hreflang、JSON-LD、Header/Footer
  views/                 # Home.astro, AiCluster.astro, Enterprise.astro
  pages/                 # 對應上述 6 個路由的薄包裝層
  components/            # Header, Footer, Icon, FabricDiagram, EnterpriseDiagram,
                         # PfcSnippet, ClusterPlanner, Estimator,
                         # Credentials, Process, Faq
  scripts/ui.ts          # 剪貼簿複製、Toast、語言偏好記憶、行動選單與 Esc 關閉
```

## 修改多語系文案

所有介面文案皆集中於 `src/i18n/zh-TW.json` 與 `src/i18n/en.json`，**兩個檔案的鍵必須一致**（`npm run build` 會執行 `astro check` 驗證型別）。

- 協定、型號、指令與認證代碼（如 `RouterOS`、`CRS804`、`RoCEv2`、`PFC`、`ECN`、`MTCNA`、`MTCRE`）屬於技術術語，依規格保留原文。
- 語言切換採用真正的雙語靜態網址（`/zh` 即根目錄 `/` 與 `/en/`），偏好存於 `localStorage`（鍵名 `ros-lang`）。

## 內容誠實原則

- **不編造案例、客戶名單或自測數據**：所有架構圖皆明確標示為「參考架構（非客戶部署紀錄）」。
- **引用官方數據必附來源**：凡提及硬體規格或官方測試結果（例如 CRS804 / PFC / ECN / NVIDIA DGX Spark 官方指南），一律附上 MikroTik 官方文件連結並標註為「官方測試結果，非本團隊實測」。
- **不宣稱台灣環境不可行的服務**：僅列出實際可交付的工程範圍與邊界。

## 部署

推送到 `main` 後，`.github/workflows/deploy.yml` 會自動執行：

1. `npm ci`
2. `npm run build`
3. 驗證 `dist/CNAME` 內容為 `ros.tengbps.com`
4. 上傳 `dist/` 並部署至 GitHub Pages

首次設定請於儲存庫 **Settings → Pages → Build and deployment → Source** 選擇 **GitHub Actions**，Custom domain 設為 `ros.tengbps.com`。
