# Spec: Article tone + merged humanize pass

讓 `/article` 與 `/batch-nodes` 可以用指定作者的聲音講課，並把原本獨立的 Humanize 階段併進 polish，成為第二個 model pass。預設開啟，可關閉。

## Decisions

### Tone

- 只取「聲音」：人稱、句長節奏、轉場、用詞與簽名詞、比喻習慣、幽默、禁用詞。
- 不取影片結構：開場鉤子、固定收尾、按讚訂閱 CTA、重排段落、新增例子或數字。
- 聲音檔放 `prompts/tones/<slug>.md`，通用 registry；檔名即 slug。
- Frontmatter：`author`、`slug`、`aliases`、`source`、`updated`。
- 固定 `##` 區塊：人稱與距離、句子節奏、轉場與段落開頭、用詞與簽名詞、比喻與具體化、幽默與語氣、禁止模仿。verify 檢查區塊齊全。
- 初始三份：`gary-chen`、`papaya`、`dan-koe`。
- `--tone <slug|alias>`；`--tone none` 清除；名稱衝突報錯。

### Node settings

```yaml
tone: gary-chen   # optional
humanize: false   # optional; absent means true
```

- `article-cli prepare` 寫入；`polish-article.mjs` 只讀，不收語氣旗標。
- `/article --tone ...`、`/batch-nodes -tone ...` 走 prepare。
- `--humanize` / `--no-humanize` 同理；只有關閉時寫 `humanize: false`。
- 已寫完的 node：跳過，不改設定、不報錯；要重生加 `--force`。
- 半寫完的 node：tone/humanize 與現有設定相同，只補新 step；不同則自動重生整個 node。
- `--force`：重生所有選中的 node。
- `-skip-polish`：優先，直接 copy 原稿，並警告 tone/humanize 未套用。

### Two polish passes

1. Pass 1（現有 node polish）：結構、連貫、術語、tone。plan 保持中性，不套 tone。
2. Pass 2（humanize）：讀 `.opencode/skills/zh-tw-humanizer/SKILL.md`，強制嵌入模式，只輸出最終文章。場景設為技術／教學文件、輕力度；tone 當語音校準。
   - 一次處理 node batch；太大照現有規則切包。
   - plan 不動；只改 `polish.md`。
   - 某篇失敗：單篇救援一次；再失敗保留 pass 1 版本，回報 `fallback: true`。
   - 文章有變動就刪該步 quiz。

### Precedence

```text
硬性護欄（H1、code、provenance、marker、圖片行、連結、quiz、事實/數字/引號、不新增內容、不搬段落）
  > tone 聲音
  > humanize 通用風格
  > 中性編輯
```

### Validation

- 保留現有結構驗證。
- 不加數字或 CTA 自動檢查；靠 prompt 約束。

### Pipeline

- `/batch-nodes` 從五階段改為四階段：Nodes → Article（含兩個 pass）→ Generate → Quiz。
- 移除 `-skip-humanize`，改用 `-no-humanize`。
- `scripts/humanize-article.mjs` 保留為 legacy 手動修復，不再進 pipeline。
- `polish-article.mjs run` 不套 tone/humanize；遇到有 `tone` 的 node 警告後照跑。

## Non-goals

- 已發布文章單獨 retone。
- blocks、quiz 語氣、圖片 prompt 語氣。
- `draft` 舊模式套用 tone/humanize。

## Known risks

- Model 仍可能自行補數字或影片 CTA。
- Humanize pass 每 node 多一次呼叫與約 51 KB 規則。
- tone 檔是人工萃取，可能與 tone skill 漂移。
