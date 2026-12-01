---
name: article
description: 產生一個 node 的 step 文章：prepare 素材包、逐篇派 publisher 策展 material 並寫配圖清單、CLI compose 呼叫文字模型產 original.md、CLI mark 依 plan 插 <!--image:N--> marker、CLI 對整個 node 做單輪潤稿（連貫、去重、語氣、短句與去 AI 味）、publish 回寫。當使用者要產生、重寫或補齊某個 node 的文章時使用。
disable-model-invocation: true
argument-hint: "<subject>/<node> [--step <id>] [--force] [--skip-polish] [--tone <slug|alias|none>]"
---

Invoke as `/article <subject>/<node> [--step <id>] [--force] [--skip-polish] [--tone <slug|alias|none>]`.

這是一個 thin shell：文章散文由 CLI 呼叫文字模型產生。`publisher` 一篇一篇策展 material（挑選、裁切來源文字與程式碼），標題由 `article-cli compose` 的模型依 `purpose` 決定，publisher 不傳也不選標題；`article-cli compose` 讀策展後的 material 寫出 `original.md`，publisher 讀 `original.md` 寫配圖清單，`article-cli mark` 依 plan 把 `<!--image:N-->` marker 插進文章。所有原稿完成後，執行 single-pass polish。讀 `docs/reference/node-polish.md`：同一輪完成連貫、去重、術語、聲音、短句與去 AI 味，保存完整輸入／輸出。此流程呼叫 compose 與 node polish 的文字模型，不呼叫圖片模型。

1. **Resolve the target.** 參數是 `subject/node`，在 repo root 執行。不要從敘述推測 subject 或 node。

2. **prepare**

   ```bash
   node src/article-cli.mjs prepare --subject <subject> --node <node> [--step <id>] [--force] [--skip-polish] [--tone <slug|alias|none>]
   ```

   輸出 JSON 的 `steps[]` 每筆有 `id`、`purpose`、`material`、`original`、`polish`、`plan`、`composeCommand`、`markCommand`；沒有 `title`，標題由 `composeCommand` 的模型決定。`composeCommand` 呼叫模型寫 `original.md`，`markCommand` 依 plan 插 marker。最外層還有 node 級的 `polishNodeCommand`（`node scripts/polish-article.mjs node --subject <s> --node <n>`；帶 `--skip-polish` 時字串結尾是 ` --copy`）。`skipped[]` 是已有內容的 step，含 `id`、`title`、`purpose`、`status`、`path`、`article`。
   `--force` 連已有內容的 step 也重做：清掉舊的 `original.md`、`polish.md`、`result.json`、`blocks.json`、`request.json`，讓舊 run 不能 publish；plan 保留，由 publisher 重寫。

   **指定作者聲音（`--tone`）**：prepare 解析 slug／alias 並寫入 node。單輪 polish 注入該 voice 與可用的固定文章樣本，只參考聲音，不新增事實。`--tone none` 清除，省略保留；未知、重複 alias 或無效 voice 在 prepare 報錯。

   **相容旗標**：`--humanize`／`--no-humanize` 已棄用，接受但不改 node metadata、不重生文章，也不啟動第二輪。`humanize: false` 是相容回報，代表沒有自動第二次改寫。

   狀態規則：written node 沒有 force 就 skipped；同 tone 只補缺稿，改 tone 則整個半成品 node 重生。回報 skipped／prepared／regenerated、tone 與相容 humanize: false。Copy 模式警告未套用聲音與可讀性編輯。

   完成標準：`steps.length + skipped.length` 等於節點 step 數。publisher 會執行 `composeCommand`，主 agent 會執行 `polishNodeCommand`，所以 repo root 的 `.env` 需要 `TEXT_API_KEY`（或 `OPENAI_API_KEY`）。

3. **publisher：一個 step 派一次**

   依 `index` 順序，每個 step 各派一個新的 `publisher` subagent。不要一次把整個 node 交給同一個 agent。

   每次派工只給這幾項：

   - `id`、`purpose`、`material`、`original`、`polish`、`plan`、`composeCommand`、`markCommand`
   - 一句：「`material` 的 `purpose` 是這篇的主旨；用 Read 讀完 `material.course`、`material.supplement`（舊格式是 `material.sources`）裡的每個完整來源檔，`locator` 只是引用範圍，不是閱讀範圍。把策展結果覆寫回 `material`（每項保留 `path` 與 `locator`、確認或改正 `type`（`article`／`code`／`formula`）、加上 `text`；`course` 的散文要放引用範圍的完整文字，`course` 的程式碼與 `supplement` 可挑選裁切；`code` 只留約 10–25 行關鍵片段，中間用單獨一行 `...` 省略，每一行仍與來源一字不差；`formula` 只放 LaTeX 本身）。不要放 `title`，標題由 CLI 決定。然後執行 `composeCommand`——文章散文由它呼叫模型寫出 `original.md`，你不要自己寫。再讀 `original.md` 把 1–5 項配圖清單寫成 JSON 陣列到 `plan`（每項只有 `heading` 與 `prompt`），執行 `markCommand` 插 marker，然後就結束。」
   - 一句：「`composeCommand` 會把 `material` 餵給文字模型產生 `original.md`，由模型依 `purpose` 決定 H1，不放任何 `<!--image:N-->` marker。`type: code` 與 `type: formula` 的內容由 CLI 用 placeholder 插入；程式碼會節選，太長時只留頭尾、中間以 `...` 省略。模型漏用 placeholder 時 compose 會帶著上一次草稿與漏掉的清單重試；三次仍缺就寫出草稿並回報 `status: draft`（`compose.json` 的 `missing` 列出漏掉的來源），不是失敗。遇到 `draft` 可讀 `original.md` 與 `missing`，必要時縮短素材重跑 `composeCommand`，否則直接沿用草稿繼續；不要自己改寫散文或手動編輯 `original.md`。」
   - 一句：「`markCommand` 依 `plan` 把 marker 插進 `original.md`；它不呼叫模型。」
   - 一句：「只寫這一篇，不要管其他 step。潤飾與連貫由主 agent 在整個 node 的原稿都寫好後統一處理，不要自己潤稿、不要改 node。」

   不要給其他 step 的內容。publisher 寫出來的就是一篇獨立的原稿。

   publisher 的完成標準：`composeCommand` 回報 `composed` 或 `draft`、`markCommand` 回報 `marked`，而且文章裡的 marker 數量等於 plan 長度。只有 compose 回報 `failed` 才停，留在 `learn/<subject>/output/<node>/<step>/`，不要進下一個 step。

4. **node polish**

   所有 publisher 回來後，跑一次 node 級的潤飾：

   ```bash
   node scripts/polish-article.mjs node --subject <subject> --node <node>
   ```

   它執行 single-pass polish，一個 batch 呼叫一次模型。一次完成全部編輯工作，輸出 polish.md、更新配圖 plan 與 node H1。大包在 step 邊界分包；詳見 `docs/reference/node-polish.md`。

   只改這次 prepared 的 step；已發布的鄰居只當唯讀上下文（node manifest 加前後相鄰那篇的頭尾摘錄），不會被寫入。已有 `polish.md` 的 step 會跳過，除非帶 `--force`。

   只有結構損壞時才重試一次，使用相同規則、tone 與樣本。句子過長只列警告，不觸發第二次改寫。結構仍壞就標 node failed，停止 publish。禁止用原稿保底掩蓋失敗。記錄 run、textRequests、attempts、warnings 與失敗原因。

   帶 `--skip-polish` 時 `polishNodeCommand` 會是加上 `--copy` 的版本：它不呼叫模型，直接把每步的 `original.md` 原樣寫成 `polish.md`、plan 不動、H1 照樣回寫，tone 與去 AI 味都不套用（會警告）。

   完成標準：每個 prepared step 都有 `polish.md`，而且 node 的 step entry 與文章 H1 一致。

5. **publish**

   ```bash
   node src/article-cli.mjs publish --subject <subject> --node <node> [--step <id>] [--force]
   ```

   帶 `--force` 時，publish 也要一起帶，這樣成功寫入後才會清掉舊狀態。

   它讀 `polish.md`、把模型的 H1 寫回 node 的 step title、保留 `<!--image:N-->` marker、寫入 `learn/<subject>/nodes/<node>/<step>.md`，全部 step 有內容才把 node 標成 `written`，最後跑 verify。node 的 step title 以文章最終 H1 為準。它不呼叫圖片同步；非 `--force` 時不改動圖片檔。

   帶 `--force` 且寫入成功後，它會清掉該 step 舊的 `image-N.webp`（新文章只有 marker，舊圖已經對不上）、`<step>.quiz.json` 與 polish／humanize 紀錄；寫入失敗時，舊圖與紀錄都保留。publish 不會刪掉 publisher 剛寫好的 plan。

   完成標準：`verify.pass` 為 `true`，而且 `step.md` 裡的 marker 還在。

6. **verify**

   ```bash
   node scripts/verify.mjs --node <subject>/<node>
   ```

   `verify` 沒過就回頭修 node 的 sources 或 purpose 再重跑，不要改生成物掩蓋問題。

7. **Report**：整理 prepare／polish／publish 結果、verify、局部修稿與殘留長句警告，提供完整 run 紀錄路徑。

**不要手寫文章；不要手動加減 marker，也不要手動補圖片。連貫與去重一律交給 `polish-article.mjs node`。**

Completion：每個該有文章的 step 都有、每一篇都先經過 `composeCommand`（模型寫出 `original.md`）、整個 node 跑過一次 `polishNodeCommand`（每篇都有 `polish.md`，plan 與 marker 未增減）、H1 與 step entry 一致、每個新產的 step 都有正式 plan 且 marker 數量等於 plan 長度、`node scripts/verify.mjs --node <subject>/<node>` exit 0。沒有圖片行是正常的。
