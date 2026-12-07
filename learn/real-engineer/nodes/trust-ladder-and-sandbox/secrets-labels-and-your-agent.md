# 設定 Factory 權限、安全邊界與自訂 Coding Agent

當軟體工廠從本機終端機搬到 GitHub Actions 上運作時，遊戲規則就全變了。

Agent 不再是你在電腦前手動互動的程式，而是在遠端 CI 伺服器上被事件喚醒的自動化處理程序。

要讓這座工廠順利運轉，關鍵有兩件事：

第一，配好權限與金鑰，讓工作流程能自動接力，並跟模型溝通。

第二，守好儲存庫的安全防線，避免外部事件亂觸發流程、燒光你的 CI 額度。

如果你不想用預設的 Claude Code 訂閱，還得知道怎麼在程式碼裡換成自己習慣的 agent。

## 引入 Factory 工作流程與 PAT 串聯機制

在專案目錄下執行重設指令，就能抓取工廠所需的工作流程檔案：

<!-- derived -->
```bash
npm run reset add factory workflows
```

這個指令會在 `.github/workflows` 目錄下建立所有流程設定檔。

裡面包含 `explore`、`implement`、`review` 和 `update-branch`。每個 YAML 檔案裡都有清楚的註解。

整座工廠的觸發機制，都是靠「標籤（Label）」來串接：

在 Issue 貼上標籤會觸發探討（explore）。探討完貼上實作標籤觸發實作（implement）。實作完成後，再自動貼上審查標籤觸發審查（review）。

![第 1 段配圖](./secrets-labels-and-your-agent-assets/image-1.webp)

GitHub Actions 預設會給一個 `GITHUB_TOKEN`，但這個權杖**無法觸發下一個 GitHub Action**。

這是 GitHub 刻意做的安全設計，為了防止 workflow 之間互相觸發造成無窮迴圈。

但我們的自動化工廠，偏偏需要「一個 Action 跑完自動觸發下一個」。

所以我們必須自己建一組 Personal Access Token（PAT），並在設定裡命名為 `FACTORY_PAT`。

### 建立與配置 `FACTORY_PAT`

1. 點 GitHub 個人頭像進 **Settings**，拉到最底下的 **Developer settings**。
2. 選 **Personal access tokens** 裡的 **Fine-grained tokens**，點 **Generate new token**。
3. 填入 Token 名稱（例如 `cohort factory token`），期限設為 90 天。
4. 存取範圍選 **Only select repositories**，指定你的專案 repo（例如 `cohort-005-project`）。
5. 在 **Repository permissions** 裡開啟以下權限，其他都保持 No access：
   - **Actions**: Read and write（允許觸發其他 Action）
   - **Issues**: Read and write（讀取與更新 Issue 狀態及標籤）
   - **Pull requests**: Read and write（建立與管理 PR）
   - **Contents**: Read and write（允許 Agent 推送程式碼）
   - **Workflows**: Read and write（允許 Agent 更新 workflow 檔案）
6. 點 **Generate token** 並複製權杖字串。
7. 回到專案儲存庫的 **Settings** -> **Secrets and variables** -> **Actions**。
8. 在 **Repository secrets** 點 **New repository secret**，名稱填 `FACTORY_PAT`（大小寫要完全一致），貼上權杖並儲存。

## 配置模型供應商的金鑰

在自己的電腦上跑 agent 時，登入狀態存在本機硬碟裡。

但在遠端 CI 上，必須用環境變數把憑證傳進去。

如果你使用 Claude Code 的訂閱制方案，可以在本機終端機輸入：

<!-- derived -->
```bash
claude setup-token
```

這個指令會產生一組有效期為一年的認證 Token。

跟著畫面指示在瀏覽器完成登入，需要時把驗證碼貼回終端機。

產生的 Token 字串非常長。複製時請確認終端機沒有多夾帶換行字元。

拿到之後，回到儲存庫的 **Repository secrets**，新增一個名為 `CLAUDE_CODE_OAUTH_TOKEN` 的 Secret 並貼上。

### 費用預算與模型建議

工廠自動化會吃掉大量程式碼上下文。我們設計時，是以 Opus 等級的模型作為基準。

實務上的預算，建議抓在每月 100 美元左右，原本入門課推薦的 20 美元方案在此不太夠用。

另外，GitHub Actions 在公開儲存庫（public repo）提供免費執行額度，所以建議把專案設為公開。

不過專案一旦公開，就必須做好安全邊界管理。

工作流程會依照預設分支（通常是 `main`）的內容執行。測試 Action 前，請確認變更都已推送到 `main`。

## 守住標籤與事件的安全邊界

因為工作流程是看到 Issue 或 PR 被貼上 Label 才啟動的，控制「誰能貼標籤」就是守住你荷包的防線。

GitHub 預設只允許專案裡 **Triage** 角色以上的成員貼標籤，路人是貼不了的。

但為了防止路人或網路爬蟲隨便建立大量 Issue 或 PR 來煩你，建議調整專案權限：

1. 進到儲存庫的 **Settings** -> **General**。
2. 找到 Issues 設定，把建立權限改成僅限協作者（Collaborators only）。
3. 找到 Pull Requests 設定，同樣限制為僅限協作者建立。

![第 2 段配圖](./secrets-labels-and-your-agent-assets/image-2.webp)

這樣就能確保只有你跟被授權的團隊，才能啟動工廠流水線。

## 在 `common.ts` 更換成自己的 Coding Agent

工廠定義 Agent 的核心程式碼，放在 `.sandcastle/common.ts`（或 `.sandcastle` 目錄下的共用設定）。

在這個檔案裡，工廠用類似 `sandcastle.claudecode({ ... })` 的方式宣告 Agent，並設定模型與環境變數。

這裡宣告好的實例，會直接注入到 `build`、`explore`、`implement` 等各個工作流程中。

![第 3 段配圖](./secrets-labels-and-your-agent-assets/image-3.webp)

Sandcastle 支援很多 Agent 框架（Harness），包含 Claude Code、Codex、OpenCode、Pi 跟 GitHub Copilot。

想抽換 Agent，調整步驟主要有四個：

### 情況一：改用 Anthropic API Key（依用量計費）

如果不走 Claude 訂閱制 Token，想直接用 Anthropic API Key：
1. 把各工作流程 YAML 檔裡的 `CLAUDE_CODE_OAUTH_TOKEN` 改成 `ANTHROPIC_API_KEY`。
2. 在儲存庫的 Repository secrets 裡新增 `ANTHROPIC_API_KEY`。

### 情況二：改用 Codex 或其他 Agent

以換成 Codex 為例：
1. **更換 Harness**：在 `common.ts` 裡把宣告改成 `sandcastle.codex`，並設定模型名稱。
2. **修改安裝步驟**：YAML 流程檔裡有安裝 Claude Code 的步驟（`install Claude Code`），搜尋後全部換成安裝 OpenAI Codex。
3. **換環境變數金鑰**：在所有工作流程檔案裡，把 `CLAUDE_CODE_OAUTH_TOKEN` 改成 `OPENAI_API_KEY`。
4. **設定儲存庫金鑰**：在 Repository secrets 新增 `OPENAI_API_KEY`。

如果想用 GitHub Copilot，它不能用網頁登入，得建一組帶有「Copilot Requests」權限的 Fine-grained PAT，命名為 `COPILOT_GITHUB_TOKEN`。

模型可選 `claude-opus-5.5`（需特定付費方案）或方案內附的 `claude-sonnet-4.5`。

萬一 Sandcastle 還沒支援你想用的 Agent，它有提供介面讓你自訂 Provider，穩定後還能給官方提 PR。

## 後續課程的程式碼同步規則

從這裡開始，repo 裡的設定（包含 `common.ts` 和流程 YAML）都是你自訂的成果，後續章節要好好留著。

請特別注意：**後面章節千萬不要執行 `npm run reset`**。

- `npm run reset` 會重置整個儲存庫，抹掉你的修改，把設定打回預設的 Claude Code。
- 請一律改用 `npm run cherry-pick`。它只會抓新章節的改動並合進來，保留你的客製設定。
- 過程中如果遇到衝突（conflicts），可以直接叫本機 Agent 幫忙解。

配好之後，你的儲存庫應該具備 `FACTORY_PAT` 與模型的 API 金鑰，`common.ts` 指向你選的 Agent，流程檔裡的安裝指令與變數名稱也都全部對齊了。
