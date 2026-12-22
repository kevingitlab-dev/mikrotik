# 設計規範（DESIGN.md）

本文件定義 **MikroTik 專業技術服務團隊 / MikroTik Professional Service Team** 網站（`https://ros.tengbps.com/`）的視覺與內容規範。

方向：**深色技術旗艦（Dark Technical Flagship）** — 沉穩、克制、工程規格書導向，避免霓虹發光、玻璃擬態與 AI 模板感。

## 色彩系統（定義於 `src/styles/global.css`）

| Token | 色碼 | 用途 |
| --- | --- | --- |
| `--color-canvas` | `#0b1220` | 主頁面背景 |
| `--color-panel` | `#111b2e` | 卡片與互動工具面板 |
| `--color-panel2` | `#0e1626` | 交錯區塊背景、表頭 |
| `--color-line` | `#1e2a44` | 1px 結構邊框與細格線 |
| `--color-ink` | `#e6edf7` | 主標題、強調數值 |
| `--color-body` | `#b6c3d9` | 一般內文 |
| `--color-muted` | `#8ca0bd` | 輔助說明、標籤（對比度符合 WCAG AA） |
| `--color-accent` | `#4c9ae0` | 互動連結、指令重點、焦點狀態 |
| `--color-deep` | `#0f4c81` | 品牌識別與主按鈕底色 |
| `--color-amber` | `#f59e0b` | 僅用於步驟序號、關鍵狀態或重點標記 |

認證徽章（`public/assets/certs/*.png`）統一置於白底托盤（white tile）上以維持官方徽章的可讀性與原色。

## 字體排版

透過 `@fontsource-variable/*` 自託管（無外部 CDN）：

- **中文／英文正體**：`Inter Variable` + `Noto Sans TC Variable`
- **技術術語、協定、指令、數值與認證代碼**：`JetBrains Mono Variable`

## 元件與版面規則

- **圓角與邊框**：統一俐落圓角 `4px`（`rounded`）與 `1px solid #1e2a44` 邊框；不使用厚重陰影、漸層光暈或毛玻璃效果。
- **圖示**：嚴禁使用系統原生 Emoji。所有圖示統一使用 `src/components/Icon.astro` 內的 `1.5px` 筆畫寬度極簡單色 SVG。
- **背景與動態**：使用極淡的 CSS 工程格線（`.grid-bg`），不使用 `<canvas>` 粒子動畫。所有 SVG 拓樸流動線條（`.flow`）皆遵循 `prefers-reduced-motion: reduce` 停用動畫。
- **無障礙與連結**：無空 `href="#"` 連結；提供 skip link；互動元件支援鍵盤操作（手風琴採用原生 `<details>`、行動選單支援 `Esc` 關閉）；手機版 `375px` 與桌面版 `1440px` 皆無水平捲軸溢位。

## 內容與誠實原則

1. 不捏造客戶名稱、專案案例或效能數據。
2. 拓樸圖一律標註為「參考架構（非客戶部署紀錄）」。
3. 引用 MikroTik 官方數據時，必須附註來源連結並標明為官方測試結果，而非本團隊實測。
4. 清楚界定服務範圍（例如 AI 叢集聚焦 2–16 節點小型叢集，而非大型 Leaf-Spine 資料中心）。
5. 所有中英文頁面皆須 100% 雙語覆蓋並同步維護 `src/i18n/zh-TW.json` 與 `src/i18n/en.json`。
