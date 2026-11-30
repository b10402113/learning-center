# Compatibility, safety, and regression

Status: ready-for-agent
Blocked by: 01, 02

## What to build

收尾 tone 與 humanize 合併後的安全網，讓舊指令、legacy 流程與文件不再和實際行為打架。

- `polish-article.mjs run` 遇到有 `tone` 的 node 時，明確警告「這次是中性潤飾，會移除作者語氣；要保留請用 --force 重生」，但照常完成修復。
- `-skip-humanize` 舊旗標 fail fast，訊息指向 `-no-humanize`；不要默默接受。
- `scripts/humanize-article.mjs` 的 usage 與文件標成 legacy；它仍是可手動執行的修復工具，但不屬於 active pipeline。
- 更新 `AGENTS.md`、article / polish-article / batch-nodes skill：pipeline 圖、旗標、狀態表、失敗傳播都要反映四階段與兩個 pass。
- 移除 active pipeline 文件裡對 Humanize phase、`-skip-humanize`、`speak-human-tw` 的殘留描述。
- 用一個 fixture node 跑完整回歸：`/article --tone`、`/article --no-humanize`、`/batch-nodes`、verify，以及手動 legacy humanize。

## Acceptance criteria

- [ ] 對有 `tone` 的 node 跑 `polish-article.mjs run`，終端出現明確警告，流程仍完成；沒有 tone 的 node 不出現多餘警告。
- [ ] `-skip-humanize` 立即失敗，訊息說明改用 `-no-humanize`；`-no-humanize` 在 `/article` 與 `/batch-nodes` 都能用。
- [ ] `humanize-article.mjs` 的 usage、skill 或文件標明 legacy；手動 prepare/apply 仍可跑完。
- [ ] `AGENTS.md` 與三個 active skill 的 pipeline、旗標、階段數、失敗傳播與實際 CLI 行為一致。
- [ ] active pipeline 文件不再出現 Humanize phase、`-skip-humanize`、`speak-human-tw` 的現行用法描述。
- [ ] 端到端 fixture：新 node 帶 tone 與預設 humanize 可 publish；`--no-humanize` 可 publish；`/batch-nodes` 只跑四階段；verify 全綠。
- [ ] 手動 legacy humanize 在 fixture 上仍能 prepare、改寫、apply。
- [ ] `npm test` 全綠，新增回歸測試涵蓋 run 警告、舊旗標拒絕與文件不再漂移的關鍵文字。

## Reference files

- [ ] `.opencode/skills/polish-article/SKILL.md`
- [ ] `.opencode/skills/article/SKILL.md`
- [ ] `.opencode/skills/batch-nodes/SKILL.md`
- [ ] `AGENTS.md`
- [ ] `docs/reference/humanize.md`
- [ ] `scripts/polish-article.mjs`
- [ ] `scripts/humanize-article.mjs`
