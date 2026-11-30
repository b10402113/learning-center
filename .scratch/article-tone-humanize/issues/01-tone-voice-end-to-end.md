# Tone voice end-to-end

Status: ready-for-agent
Blocked by: None — can start immediately.

## What to build

指定一位作者，讓全新的 node 用他的聲音寫課，並把這個選擇記在 node 上。

- 建立 voice-only tone registry：`prompts/tones/<slug>.md`，先放 `gary-chen`、`papaya`、`dan-koe`。每份只有聲音規則，沒有影片開場、固定收尾、CTA 或重排結構。
- `article-cli prepare --tone <slug|alias>` 解析 tone、寫入 node 的 `tone`，並讓該次 node polish 的 pass 1 注入 tone 區塊。plan 保持中性。
- `--tone none` 清除；省略則保留 node 現值；未知或撞名作者直接報錯並列出可用名稱。
- 已寫完的 node 直接跳過；半寫完且 tone 相同只補新 step；半寫完且 tone 不同自動重生整個 node；`--force` 重生所有選中 node。
- `/batch-nodes -tone ...` 逐 node 套用上述規則並回報 skipped / regenerated / failed。
- `-skip-polish` 優先，照舊 copy 原稿，但明確警告 tone 未套用。
- `verify` 驗證 node 的 `tone` 指向存在的 registry 檔，且該檔 frontmatter 與必要區塊齊全。

## Acceptance criteria

- [ ] 三份 tone 檔存在，frontmatter 與必要 `##` 區塊齊全；verify 對缺檔、缺區塊、slug 與檔名不符都有負面 fixture。
- [ ] `/article <subject>/<node> --tone gary-chen` 在全新 node 上寫入 `tone: gary-chen`，文章確實採用該聲音規則；H1、code、provenance、marker、圖片行、連結與 plan 結構不變。
- [ ] `--tone "Gary Chen"` 與其他 alias 可解析；`--tone none` 在未寫完 node 上清除；省略時保留既有 `tone`。
- [ ] 未知作者、alias 撞名、tone 檔缺區塊都在 prepare 階段失敗，不產生原稿。
- [ ] 已寫完且 tone 不同的 node：prepare 跳過、不改 node、不報錯；加 `--force` 才重生。
- [ ] 半寫完且 tone 相同：只 prepare 缺內容的 step；半寫完且 tone 不同：整個 node 自動重生，不出現同一 node 兩種聲音。
- [ ] `/batch-nodes -tone ...` 對每個選中 node 正確分類，回報 skipped / regenerated / failed，且不因已寫完的 node 中止整批。
- [ ] 同時帶 `-skip-polish` 與 `-tone` 時，流程照舊 copy，終端與報告明確警告 tone 未套用。
- [ ] 沒有 tone 的既有流程輸出與現在一致；`npm test` 全綠，新增測試涵蓋 registry、prepare 狀態機、batch 分類與 verify 負面案例。

## Reference files

- [ ] `src/article-cli.mjs`
- [ ] `src/polish-article.mjs`
- [ ] `prompts/polish-node.txt`
- [ ] `scripts/verify.mjs`
- [ ] `.opencode/skills/article/SKILL.md`
- [ ] `.opencode/skills/batch-nodes/SKILL.md`
- [ ] `AGENTS.md`
