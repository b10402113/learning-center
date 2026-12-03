# 用 recipe card 認識 Claude Code 的 Skills：描述預載、按需載入與三種呼叫方式

想像一下這個畫面：你開了一個新的 Claude Code session，又得從頭解釋一次「我的簡報長什麼樣子」「這個專案的設計規範是什麼」。昨天才講過，今天再講一次。Skills 就是為了解決這件事而存在的功能——它是 Claude Code 裡最實用的東西之一，也是讓你最快感受到 agentic coding 平台威力的入口。

## Skill 其實就是一張 recipe card

概念很簡單：把 skill 想成 agent 隨身保存的一張食譜卡（recipe card）。它是一份寫好的文件，agent 接到某件工作時，就照著卡片上的指示去做。

<!--image:1-->

實際上它就是一個純文字檔，更具體地說，是一個 markdown 檔。檔案分成兩個部分：

- **頂部的描述（description）**：告訴 agent 這張卡片是做什麼的。
- **本文（body）**：skill 被呼叫時，提供具體的執行指示。

舉個實際例子：有一個叫 `/robo` 的 skill，專門用來做簡報投影片——那些展示用的投影片，全部都是它做出來的。

## Skill 放在哪裡、長什麼樣

在 IDE 裡打開專案，你會看到 skills 預設放在一個叫 `.claude` 的資料夾裡。每當你建立一個 skill，Claude Code 就會把它建在這個資料夾底下。

裡面可以放好幾個 skill，而且不一定要自己寫——全都可以交給 agent 幫你建立。

以 `robo` 這個資料夾為例，裡面的 `SKILL.md` 就是前面說的那張 recipe card。每個 skill 檔案頂部都有一個區塊，記載它的名稱和描述。把滑鼠移上去會看到說明：**這個 skill 的描述會被加進每一個請求（request）中，agent 會用它來決定什麼時候載入這個 skill**。

至於本文區塊，它**不會**自動載入到你的 session 裡，而是等到這個 skill 被呼叫時才會載入。`robo` 的本文相當長，因為它是為設計而寫的，整份內容都是針對那些投影片調校出來的。

## 預載的只有名稱、描述和觸發詞

那 Claude Code 到底「記得」多少關於 skill 的資訊？與其猜，不如直接測：開一個全新的 session，請 agent 顯示這個 session 裡已經預載的 skills，以及預載的確切文字內容。

<!--image:2-->

送出之後，agent 會給你一份清單。其中有些記憶檔案是「真正預載」的——整份文字都包含在 session 裡。但清單的另一部分，它只是**列出**了 workspace 裡的 skills，並沒有真正預載它們的完整本文。

以一個有 180 個 skills 的 workspace 為例，agent 看到的是每一個 skill 的：

- 名稱
- 描述
- 觸發詞（trigger phrases）

就這樣，沒有更多了。

回到 `SKILL.md` 的角度來看：每次你跟 Claude Code 開啟新的對話，預先載入的就是每個 skill 的名稱、描述和觸發詞，僅此而已。這一小段資訊會覆蓋 workspace 裡所有的 skills。所以如果你問 agent 目前看到 `/robo` 這個 skill 的什麼資訊，它會告訴你：就是那個名稱，加上我們剛剛在 `SKILL.md` 裡看到的那段描述。

這個設計的好處很明顯：180 個 skills 的完整本文如果全部塞進 session，成本會很可觀。預載一小段描述，讓 agent 知道「有什麼工具可用」，等到真正需要時才把整份 recipe card 讀進來。

## 三種呼叫 skill 的方式

要用一個 skill，其實有好幾種方式：

<!--image:3-->

**第一種：直接說出 skill 的名稱。** 例如「run the robo skill」。因為整段描述已經預載在你的對話裡，agent 會認得你說的是哪個 skill。

**第二種：用斜線指令直接呼叫。** 輸入 `/` 加上 skill 的名稱。如果你只輸入 `/`，會看到所有可用的指令，包括你自己的 skills 和 Claude Code 內建的指令；接著輸入 `robo`，就會直接呼叫這個 skill。

**第三種：讓 Claude 自己挑。** 依照你手上的工作內容，你可以什麼都不指定，讓 Claude 自己從清單裡選出合適的 skill。

## 實際跑一次 `/robo`

以第二種方式為例：輸入 `/robo`，然後打上你的 prompt，例如「做一張範例投影片，跟觀眾打聲招呼」。

接下來 agent 會做的事是：找到那個 skill、讀取 `SKILL.md`，把整份文字檔——整個上下文——注入到 session 裡。這樣它就完整掌握了為這些投影片建立的設計系統，然後照你的要求把投影片做出來。

完成的結果會帶有 skill 裡指定的所有細節：指定的字型、點陣（dot matrix）風格的設計，以及整個設計系統裡定義好的配色、字體樣式和視覺元素。

## 補充：一個 skill 的實際樣貌

以 `robo-style` 這個 skill 為例，它的定位是「drop-in 設計 skill」：教你的 agent 一種乾淨、有明確主張的視覺風格——靜態、印刷感、資訊圖表為主的設計，建立在點陣（halftone）技法上，配色是紙白／黑／橘三色，只用兩種字型。裝好之後說一句「make this in robo style」，agent 就能做出投影片、單頁文件和簡單網頁，而且全部長得像出自同一間工作室。

它的資料夾結構是：

<!-- source: sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/resources/robo-style/README.md#L1-L16 -->

```
robo-style/
└── .claude/
    └── skills/
        └── robo/
            ├── SKILL.md         # the style: palette, type, dot-matrix engine, cards, icons
            └── brand-book.html  # the style documenting itself - open it in a browser
```

`SKILL.md` 就是風格本體：配色、字型、點陣引擎、卡片與圖示的規範。旁邊還附了一個 `brand-book.html`，用這個風格自己來展示自己——先用瀏覽器打開看一遍，它就是風格的完整呈現。

實際使用時，三種說法都可以：

- `make these slides in robo style`
- `/robo build a one-pager for [topic]`
- `redesign this page in the robo style`

agent 會去讀 `SKILL.md`、對照 brand book，然後動手做。這正好對應前面說的呼叫方式：有時你直接點名 skill，有時用斜線指令，有時只是描述需求，讓 agent 自己判斷該用哪張 recipe card。
