# 選擇操作介面、建立 Workspace，並用 /init 讓 Claude Code 快速就緒

裝好 Claude Code，打開來，第一個問題就來了：我到底要在哪裡用它？它又要怎麼讀到我電腦裡的檔案？

要讓它真正融入日常工作，只要搞懂三件事：它的三種操作介面、在電腦裡開好一個專屬的工作區（Workspace）資料夾，然後用 `/init` 指令幫專案建立初始脈絡。

## 三大操作介面：桌面版、終端機與 IDE

前往 `claude.ai/downloads`，你會看到 Claude Code 提供三種操作介面（Surfaces）：終端機版本、VS Code 延伸模組，以及桌面版應用程式（Desktop app）。

![第 1 段配圖](./three-surfaces-and-workspace-setup-assets/image-1.webp)

不管選哪一種，底層串接的模型完全相同——都是 Anthropic 依能力由強到弱分級的 Opus、Sonnet 與 Haiku；背後的 Harness（核心程式碼與系統提示詞架構）也一模一樣。差別只在操作介面的彈性與附加功能：

1. **桌面版應用程式（Claude Desktop App）**：最不具威脅感、最好上手，但功能也最受限、最弱。
2. **終端機（Terminal）**：功能最豐富，但介面最硬派、門檻最高。Anthropic 的尖端新功能往往最先在終端機亮相（例如先前的 Ultra Code 功能），有些特定指令（例如 `/insights`）目前也只有在終端機跑得順。喜歡追最前沿功能的人會覺得終端機很有用，但不建議多數人日常重度依賴它。
3. **整合開發環境（IDE，以 VS Code 為主）**：最平衡、強烈推薦的日常主力。Visual Studio Code 是一款行之有年、免費且開源的軟體，就算完全沒有開發經驗，花 10 到 30 分鐘摸索就能上手。

## 什麼是 Workspace？建立與授權工作區

不管用哪種介面，使用 Claude Code 的第一步都是指定「工作區」（Workspace）。

工作區本質上就是你電腦裡的任何一個資料夾。例如先在本機建一個名為 `my workspace` 的空資料夾。

![第 2 段配圖](./three-surfaces-and-workspace-setup-assets/image-2.webp)

在介面裡選定資料夾時，系統會要求你點「Trust Workspace」（信任工作區）或「Trust the authors」（信任作者）。這一步很關鍵：它代表你授權 Claude Code 在這個資料夾裡讀取、寫入、建立新檔案。授權之後，你可以直接叫它建一個寫著 `Hello World` 的文字檔，它就會立刻在本機的資料夾裡生成檔案。

隨著專案推進，這個工作區會慢慢累積你的個人工作背景、各項工具、產出資料與外部串接。以長期工作流程來說，這個資料夾（例如示範用的 `Robo` 工作區）最終會演化成你的個人作業系統與「第二大腦」，由 Claude Code 帶著一群 AI Agent 幫你管理所有文件與產出。

## 設定 VS Code 與延伸模組

在 VS Code 裡設定 Claude Code 的步驟很直接：

1. 安裝並打開 VS Code。
2. 點左側側邊欄的「Extensions」（延伸模組）圖示。
3. 搜尋 Anthropic 推出的「Claude Code」，點擊安裝。
4. 裝完後，左側側邊欄會出現 Claude Code 的圖示（沒看到的話，在側邊欄按右鍵勾選就會顯示）。

> 注意：VS Code 本身也有內建的 AI 對話面板，但那並不是 Claude Code。請點專屬的 Claude Code 圖示來開啟會話。

接著切到左側的「Explorer」（檔案總管）分頁，點擊開啟資料夾，選你剛建好的空資料夾（如 `my workspace`）。在檔案總管空白處按右鍵選「Reveal in File Explorer」，系統的檔案視窗就會打開，讓你確認這個資料夾確實對應到本機硬碟。

## VS Code 的整合威力：多工作階段與即時預覽

選 VS Code 當主力，主要有兩個核心優勢：

### 1. 多工作階段（Multi-Session）平行作業

在 Claude Code 介面裡啟動新工作階段（Session），就會打開一個對話視窗。你可以同時開多個 Session，用拖曳把它們並排配置；雙擊視窗分頁還能自動均分欄寬。

這代表你可以讓一個 Session 獨立跑耗時的深度研究，另一個同時處理文件生成，直接把產出變成 4 倍。有雙螢幕的話，甚至可以把一整個螢幕交給多個 AI Agent 自己跑，做完你再回來審成果。

### 2. 整合預覽與工具管理

在 VS Code 裡，只要請 Claude 打開某個文字檔（例如 `hello.txt`，裡面寫著 `Hello Robo Nuggets`），檔案就會直接在編輯器分頁開啟。除了文字檔，VS Code 也能直接預覽圖片，透過外掛還能預覽 PDF。

在對話框輸入斜線 `/`，可以叫出 Claude Code 目前擁有的所有技能（Skills）。用一陣子之後，技能清單可能累積超過 80 個，這時可以直接請 Claude 分析、建議哪些過期技能該刪除或精簡。用來連接外部工具的 MCP（Model Context Protocol）連接器，也能在這裡一併檢視。

## 執行 `/init` 初始化工作區

空資料夾設好、第一個 Session 打開後，第一件事就是在對話框輸入：

<!-- derived -->
```text
/init
```

這會觸發 Claude Code 的開機初始化序列：

![第 3 段配圖](./three-surfaces-and-workspace-setup-assets/image-3.webp)

1. **環境檢查**：Claude Code 會自動在背景用 `bash` 與 `glob` 等指令掃描當前工作區。你不必手動輸入或理解這些終端機指令，它會自己完成檔案分析與讀取。
2. **狀態回報**：身為 Agent 架構，它的運作過程相對透明詳盡（verbose），會顯示它思考了幾秒、當前正在執行什麼動作。
3. **詢問專案背景**：檢查完它會回報目前的資料夾是空的，接著問你想怎麼規劃這個專案、屬於哪個業務或工作內容。

如果只是想先跟著流程快速上手，直接回它「先建立預設的檔案與資料夾結構」就行。它會自動生成一套基礎配置，包含常用資料夾、`README.md`、`.gitignore`，以及最核心的 `CLAUDE.md`。之後需求增加了，隨時可以叫 Claude 幫你修改這些檔案。

## 核心設定檔：`CLAUDE.md` 的運作機制

初始化產生的檔案裡，最關鍵的是 `CLAUDE.md`。

Claude Code 有一個核心機制：**每次你開新的 Session 跟它對話，系統都會在啟動瞬間，把 `CLAUDE.md` 的完整內容自動預先注入（pre-inject）到這個 Session 的背景脈絡裡。**

![第 4 段配圖](./three-surfaces-and-workspace-setup-assets/image-4.webp)

可以做個簡單的測試來驗證：

打開剛生成的 `CLAUDE.md`，在裡面輸入個人資訊並儲存（`Ctrl + S`）：

<!-- derived -->
```markdown
My name is Jay. I live in Sydney.
```

回到 Claude Code 開一個全新對話，直接問它：

> 「What's my name and where do I live?」（我的名字是什麼？我住哪裡？）

一般聊天機器人在沒有歷史紀錄的情況下不可能知道答案，但這時 Claude Code 會精準回答：你的名字是 Jay，住在雪梨。

把你的專案規則、程式碼規範、業務背景與偏好寫進 `CLAUDE.md`，之後每一次開新對話，Claude 都會自動讀懂專案脈絡，不用再重複交代背景。
