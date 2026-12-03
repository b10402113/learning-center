---
id: apps
title: "應用與連接（Apps）"
subject: claude-code-master
tier: 3
order: 5
status: written
tone: gary-chen
goal: "用 MCP、API、CLI 把外部工具接進 Claude Code，並自建需要的連接。"
digests:
  - 1-Module_E1_-_Intro_to_Apps.md
  - 2-Module_E2_-_Using_MCPs.md
  - 3-Module_E3_-_Using_CLIs.md
  - 4-Bonus-_Creating_your_own_CLIs.md
  - 5-Tip_-_Searching_for_Connectors.md
  - 6-Module_E4_-_Creating_your_Own_Apps.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
  - learn/claude-code-master/nodes/skills.md
  - learn/claude-code-master/nodes/routines.md
steps:
  - id: three-ways-to-connect
    author: "z-ai/glm-5.3-flash"
    title: "把 Claude Code 接上你的 App：MCP、API、CLI 三種連接方式與 token 成本比較"
    purpose: "用 token 成本比較 MCP、API、CLI，並用一支 prompt 找出某個 app 的連接選項。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L1-L5]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L6-L12]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L13-L19]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L20-L24]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L25-L32]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L33-L40]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/1-Module E1 - Intro to Apps/1-Module_E1_-_Intro_to_Apps.en.txt#L41-L47]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/5-Tip - Searching for Connectors/5-Tip_-_Searching_for_Connectors.en.txt#L1-L3]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/5-Tip - Searching for Connectors/5-Tip_-_Searching_for_Connectors.en.txt#L4-L5]]"
  - id: connect-an-mcp
    author: "z-ai/glm-5.3-flash"
    title: "用 /mcp 接上 MCP server：官方連接器的優勢與能力上限"
    purpose: "用 /mcp 接上一個 MCP server，並說明它的官方優勢與能力上限。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L7-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L15-L19]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L20-L24]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L25-L32]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L33-L38]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/2-Module E2 - Using MCPs/2-Module_E2_-_Using_MCPs.en.txt#L39-L43]]"
  - id: use-a-cli
    author: "z-ai/glm-5.3-flash"
    title: "用 CLI 連上 Google Workspace：做到 MCP 做不到的「標記已讀」"
    purpose: "從 GitHub 安裝 Google Workspace CLI，做到 MCP 做不到的標記已讀。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/3-Module E3 - Using CLIs/3-Module_E3_-_Using_CLIs.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/3-Module E3 - Using CLIs/3-Module_E3_-_Using_CLIs.en.txt#L7-L12]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/3-Module E3 - Using CLIs/3-Module_E3_-_Using_CLIs.en.txt#L13-L18]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/3-Module E3 - Using CLIs/3-Module_E3_-_Using_CLIs.en.txt#L19-L23]]"
  - id: print-your-own-cli
    author: "z-ai/glm-5.3-flash"
    title: "用 Printing Press 挑現成 CLI，還是印一個自己的？"
    purpose: "在 Printing Press 的庫裡挑現成 CLI，或判斷哪個 app 值得自己印一個。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L50-L60]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L61-L69]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L70-L80]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L81-L90]]"
  - id: five-step-cli-workflow
    author: "z-ai/glm-5.3-flash"
    title: "用 HAR 錄製加 printing press，把任何網站變成你自己的 CLI"
    purpose: "用 HAR 五步流程印出自製 CLI，加上本地鏡像，再排進 routine 或交給其他 agent。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L91-L103]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L104-L112]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L113-L119]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/4-Bonus- Creating your own CLIs/4-Bonus-_Creating_your_own_CLIs.en.txt#L120-L129]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/6-Module E4 - Creating your Own Apps/6-Module_E4_-_Creating_your_Own_Apps.en.txt#L1-L3]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/8-Volume E - Apps/6-Module E4 - Creating your Own Apps/6-Module_E4_-_Creating_your_Own_Apps.en.txt#L4-L5]]"
created: 2026-12-03
updated: 2026-12-03
---

# 應用與連接（Apps）

## Lesson

要讓 agent 真的做外部工作，就得把 Gmail、YouTube、日曆這些工具接進來。三條路各有代價：MCP 每次載入所有工具描述、API 回傳肥大的 JSON、CLI 只回你要的那一行。這一冊教你按 token 成本選路、安全地接上 MCP 與 CLI，必要時用 Printing Press 自己印一個 CLI，最後把重複的審查工作搬進自建的小 app。

## Steps

1. [把 Claude Code 接上你的 App：MCP、API、CLI 三種連接方式與 token 成本比較](apps/three-ways-to-connect.md)
2. [用 /mcp 接上 MCP server：官方連接器的優勢與能力上限](apps/connect-an-mcp.md)
3. [用 CLI 連上 Google Workspace：做到 MCP 做不到的「標記已讀」](apps/use-a-cli.md)
4. [用 Printing Press 挑現成 CLI，還是印一個自己的？](apps/print-your-own-cli.md)
5. [用 HAR 錄製加 printing press，把任何網站變成你自己的 CLI](apps/five-step-cli-workflow.md)
