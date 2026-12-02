# 設定 Factory 密鑰、權限與自訂 Agent

要讓軟體工廠在雲端自主運作，不能只靠本機上的互動式 CLI。我們需要把一套由 GitHub Actions 組成的自動化流程放進專案倉庫，讓它在特定事件發生時被喚醒，自動推進探索、實作與審查。

## 匯入 Factory Workflows

首先執行重設指令，把 factory 需要的 workflow 帶進專案：

<!-- source: sources/real-engineer/20261116/course/075 Setting Up Secrets And Permissions.en.txt#L3-L3 -->
```bash
npm run reset add factory workflows
```

這個指令會在 `.github/workflows` 目錄下建立多個 YAML 檔，包含 `explore`、`implement`、`review` 和 `update-branch` 等。每個 workflow 檔案裡都有詳細的註解，說明各自負責的工作。

注意，GitHub Actions 預設都是從倉庫的預設分支（這裡指 `main` 分支）讀取並執行 workflow。所以在測試前，請確保先把重設好的內容推送到 `main` 分支。

## 建立 Factory PAT

這些 workflow 的觸發方式主要依賴在 Issue 或 Pull Request 上貼標籤（label）。例如為 Issue 加上探索標籤就會啟動 `explore`，實作完成後，系統應當自動為 PR 貼上審查標籤，進而觸發 `review`。

![第 1 段配圖](./secrets-labels-and-your-agent-assets/image-1.webp)

這裡有一個關鍵的安全限制：GitHub Actions 執行時自帶的預設權杖（`GITHUB_TOKEN`）完全無法觸發另一個 GitHub Action。這是 GitHub 為了避免大家寫出無窮迴圈而設下的保護機制。但工廠的連鎖反應正需要一個動作去叫起下一個動作，所以我們必須改用個人的存取權杖（Personal Access Token，簡稱 PAT）。

### 設定細緻權限 Token（Fine-Grained PAT）

在 GitHub 個人設定中建立 Token：

1. 前往個人頭像選單中的 **Settings**，滑到最底部的 **Developer settings**。
2. 點選 **Personal access tokens** 底下的 **Fine-grained tokens**。
3. 點擊 **Generate new token**，名稱可以取名為 `cohort factory token`。
4. 有效期限建議設為 90 天（Expiration: 90 days）。
5. 在 Repository access 中選擇 **Only select repositories**，並選取你的專案倉庫（例如 `cohort 005 project`）。
6. 設定以下權限（Permissions）：
   - **Actions**：設定為 `Read and write`（允許 workflow 觸發其他 workflow）。
   - **Issues**：設定為 `Read and write`。
   - **Pull requests**：設定為 `Read and write`。
   - **Contents**：設定為 `Read and write`（讓 agent 有權限把程式碼推到分支）。
   - **Workflows**：設定為 `Read and write`（允許 agent 更新 workflow 檔案本身）。
   - 其餘所有權限皆保持 `No access`。
7. 點擊 **Generate token**，並立刻複製產生的權杖字串。

### 存入存放庫密鑰

回到專案倉庫頁面：

1. 依序進入 **Settings** -> **Secrets and variables** -> **Actions**。
2. 在 **Repository secrets** 區塊點擊 **New repository secret**。
3. 名稱必須完全符合大小寫與底線：`FACTORY_PAT`。
4. 貼上剛才複製的 Token 並儲存。

## 守住 Label 安全邊界

既然工廠流程是由標籤觸發，誰能貼標籤，就決定了誰能啟動 Actions。

![第 2 段配圖](./secrets-labels-and-your-agent-assets/image-2.webp)

GitHub 的預設權限規定：只有具備該倉庫 **Triage** 角色或更高權限的人才能新增或修改標籤，一般訪客是不能直接貼標籤的。

如果專案是公開倉庫（Public Repo）但沒有要開放給所有人協作，為了避免路過的訪客或機器人大量開單來亂，建議調整倉庫設定：
- 在 **Issues** 設定中，將建立權限限制為僅限協作者（collaborators only）。
- 在 **Pull requests** 設定中，同樣限制為僅限協作者。

這樣就能防止不受信任的使用者透過大量開 Issue 或 PR 來消耗運算資源。

## 設定模型 Provider 權杖

Agent 在本機終端機跑時，憑證通常存在自己的電腦裡；但在 GitHub Actions 的遠端伺服器跑時，就必須透過環境變數取得模型供應商的密鑰。

### 情境 A：使用 Claude Code 訂閱制（Subscription）

如果你用 Claude Code 且透過官方訂閱方案付費，可以在本機終端機執行：

<!-- source: sources/real-engineer/20261116/course/075 Setting Up Secrets And Permissions.en.txt#L47-L47 -->
```bash
claude setup-token
```

終端機會顯示一個驗證網址，登入後就能拿到一個有效期限長達一年的 OAuth Token。請完整複製這段字串，並注意不要複製到多餘的換行字元。

接著前往 GitHub 倉庫的 **Repository secrets**，新增名為 `CLAUDE_CODE_OAUTH_TOKEN` 的密鑰並貼上權杖。設定好後，密鑰清單應該要有 `FACTORY_PAT` 和 `CLAUDE_CODE_OAUTH_TOKEN` 這兩項。

### 情境 B：使用 API Key 或更換其他 Agent Harness

若你並非使用 Claude Code 訂閱，而是使用 API Key 計費，或是偏好其他模型與執行環境（Harness），工廠的核心設定集中在 `.sandcastle/common.ts`。

![第 3 段配圖](./secrets-labels-and-your-agent-assets/image-3.webp)

Sandcastle 支援多種 agent 框架：
- Claude Code
- GitHub Copilot
- OpenAI Codex
- OpenCode
- Pi

以 `.sandcastle/common.ts` 為例，我們在這裡定義了整套流程通用的 agent 規格（包含 harness、模型版本與環境參數），並在 `build`、`explore`、`implement` 等 workflow 中反覆引用。如果要調整，要做三個步驟：

1. **修改 `.sandcastle/common.ts`**：
   - 如果維持 Claude Code 但改走 API Key，要在所有 workflow 中把環境變數 `CLAUDE_CODE_OAUTH_TOKEN` 改為 `ANTHROPIC_API_KEY`，並在 GitHub Repository secrets 建立對應的 `ANTHROPIC_API_KEY`。
   - 如果要切換為 Codex，將 harness 改為 `sandcastle.codex`，並設定想用的模型名稱。
2. **調整 Workflows 安裝步驟**：
   - 預設的 GitHub Actions workflow 包含安裝 Claude Code 的步驟。如果換成其他 harness（例如 OpenAI Codex），要把所有 workflow YAML 裡的安裝指令換成對應的 CLI 工具。
3. **更換密鑰與環境變數**：
   - 將 workflow 內的環境變數名稱改成對應供應商的寫法（如 `OPENAI_API_KEY`）。
   - 去 GitHub Repository secrets 補上對應的 API 密鑰。

如果 Sandcastle 目前還沒內建你想用的 agent 框架，也可以自己寫一個 provider 並發 Pull Request 合併進專案。

## 後續課程的程式碼同步方式

設定好自訂的 agent 與密鑰後，倉庫裡已經有你專屬的修改了。

在後續單元中，千萬不要再執行 `npm run reset`。`reset` 會把專案徹底重置回檢查點，把你剛設定好的 `common.ts` 和 workflow 全部清掉。

![第 4 段配圖](./secrets-labels-and-your-agent-assets/image-4.webp)

之後請改用：

<!-- derived -->
```bash
npm run cherry-pick <slug>
```

`cherry-pick` 只會把該單元的解答變更合併進來，同時保留你現有的設定。如果合併時發生衝突，直接叫 agent 幫忙解衝突就好。

確認倉庫密鑰裡有 `FACTORY_PAT` 和模型權杖，而且 `.sandcastle/common.ts` 與 workflow 的環境變數對得起來之後，自動化工廠的環境就全部就緒了。
