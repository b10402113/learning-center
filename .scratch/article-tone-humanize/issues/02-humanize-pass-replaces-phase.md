# Humanize pass replaces the Humanize phase

Status: ready-for-agent
Blocked by: 01

## What to build

把「去 AI 味」從獨立階段變成 node polish 的第二個 pass，預設開啟，可用 node 設定或旗標關閉。

- 新增 node 設定 `humanize: false`；未設定代表開啟。`--humanize` 移除 false，`--no-humanize` 寫入 false。
- `/article` 的 node polish 改成兩個 pass：
  1. Pass 1 維持現有結構、連貫、術語與 tone。
  2. Pass 2 讀 `.opencode/skills/zh-tw-humanizer/SKILL.md`，以嵌入模式只輸出最終文章；場景為技術／教學文件、輕力度；tone 當語音校準。
- Pass 2 一次處理 node batch；太大照現有規則切包；某篇失敗先單篇救援一次，再失敗保留 pass 1 版本並回報 `fallback: true`。
- Pass 2 不動 plan；只改 `polish.md`；文章有變動就刪該步 quiz。
- `/batch-nodes` 移除 Humanize phase，從五階段改為四階段：Nodes → Article（含兩個 pass）→ Generate → Quiz；`-skip-humanize` 移除，改用 `-no-humanize`。
- `humanize` 開關跟 tone 同一套 node 狀態規則：已寫完跳過；半寫完且設定相同只補新 step；半寫完且設定不同自動重生整個 node；`--force` 重生。
- `/batch-nodes -no-humanize` 逐 node 套用，回報 skipped / regenerated / failed。
- `scripts/humanize-article.mjs` 保留為 legacy 手動修復指令，不再被任何 pipeline 呼叫；文件標明 legacy。

## Acceptance criteria

- [ ] 全新 node 跑 `/article` 時，預設先 polish 再 humanize；最終 `step.md` 來自有去 AI 味的 pass 2。
- [ ] `humanize: false` 或 `--no-humanize` 時只跑 pass 1；`--humanize` 移除 false，下次重生恢復兩個 pass。
- [ ] Pass 2 的輸出通過現有結構驗證：H1、code、provenance、marker、圖片行、連結、quiz 不變；plan 完全不變。
- [ ] Pass 2 失敗時，單篇救援有效；救援也失敗則保留 pass 1 文章、回報 `fallback: true`，不會留下半改檔案。
- [ ] 文章被 pass 2 改動時，該步 `<step>.quiz.json` 被刪除。
- [ ] 有 tone 的 node，pass 2 保留作者聲音；tone 與 humanize 衝突時依 spec 的優先序處理。
- [ ] `/batch-nodes` 實際只跑四個階段；`-no-humanize` 逐 node 生效；`-skip-humanize` 不再被接受。
- [ ] 已寫完的 node 跳過；半寫完且 humanize 設定不同時自動重生整個 node；加 `--force` 才重生已寫完的 node。
- [ ] `humanize-article.mjs` 仍可手動執行既有 prepare/apply 流程；active pipeline 文件不再描述 Humanize phase 或 `speak-human-tw`。
- [ ] `npm test` 全綠；新增測試涵蓋兩個 pass、單篇救援／fallback、`--no-humanize`、batch 四階段與 humanize 狀態機。

## Reference files

- [ ] `src/polish-article.mjs`
- [ ] `scripts/polish-article.mjs`
- [ ] `.opencode/skills/zh-tw-humanizer/SKILL.md`
- [ ] `prompts/polish-node.txt`
- [ ] `.opencode/skills/batch-nodes/SKILL.md`
- [ ] `scripts/humanize-article.mjs`
- [ ] `scripts/verify.mjs`
- [ ] `AGENTS.md`
