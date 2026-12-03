---
id: os-mindset-and-setup
title: "作業系統思維與設定基礎"
subject: claude-code-master
tier: 1
order: 1
status: written
tone: monke
goal: "用 model / harness / context 與 ARMS 解釋 agentic OS，並完成 Claude Code 的安裝、介面與 workspace 設定。"
digests:
  - 4-🚀_The_Operating_System_Mindset-_ARMS_Framework.md
  - 1-Module_A1_-_Three_Surfaces.md
  - 2-Module_A2_-_My_VS_Code_x_Claude_Code_Setup.md
  - 3-Module_A3_-_Pricing_and_Usage.md
  - 4-Module_A4_-_The_Context_Window.md
  - 5-Module_A5_-_Models.md
  - 6-Module_A6_-_Permission_Modes.md
  - 7-Module_A7_-_Effort_Levels.md
  - 8-Module_A8_-_Github_for_Agents.md
  - 9-Module_A9_-_Claude_Desktop_App_Updates.md
  - Claude_2.0_Desktop_Guide.md
prerequisites: []
steps:
  - id: agent-os-mindset
    author: "google/gemini-3.8-flash"
    title: "把 Claude Code 當成你的 Agentic OS：ARMS 架構與 Workspace 底座"
    purpose: "用「模型 + harness + 你的 context」與 ARMS 四層解釋 agentic OS，並說明 workspace 為何是底座。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/4-🚀 The Operating System Mindset- ARMS Framework/4-🚀_The_Operating_System_Mindset-_ARMS_Framework.en.txt#L1-L21]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/4-🚀 The Operating System Mindset- ARMS Framework/4-🚀_The_Operating_System_Mindset-_ARMS_Framework.en.txt#L22-L41]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/4-🚀 The Operating System Mindset- ARMS Framework/4-🚀_The_Operating_System_Mindset-_ARMS_Framework.en.txt#L42-L57]]"
  - id: three-surfaces-and-workspace-setup
    author: "google/gemini-3.8-flash"
    title: "選擇操作介面、建立 Workspace，並用 /init 讓 Claude Code 快速就緒"
    purpose: "選定一個介面、開好 workspace 資料夾，並用 /init 讓 Claude 讀懂它。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/1-Module A1 - Three Surfaces/1-Module_A1_-_Three_Surfaces.en.txt#L1-L7]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/1-Module A1 - Three Surfaces/1-Module_A1_-_Three_Surfaces.en.txt#L22-L29]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/1-Module A1 - Three Surfaces/1-Module_A1_-_Three_Surfaces.en.txt#L91-L140]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/1-Module A1 - Three Surfaces/1-Module_A1_-_Three_Surfaces.en.txt#L166-L183]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/2-Module A2 - My VS Code x Claude Code Setup/2-Module_A2_-_My_VS_Code_x_Claude_Code_Setup.en.txt#L1-L51]]"
  - id: models-context-and-cost
    author: "google/gemini-3.8-flash"
    title: "掌握 Claude Code 的計費與思考控制：方案選擇、模型搭配、Effort 與 Context 管理指南"
    purpose: "依方案選模型，並用 effort、/context 與 /compact 控制思考深度和 token 成本。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/3-Module A3 - Pricing and Usage/3-Module_A3_-_Pricing_and_Usage.en.txt#L1-L39]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/4-Module A4 - The Context Window/4-Module_A4_-_The_Context_Window.en.txt#L1-L39]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/5-Module A5 - Models/5-Module_A5_-_Models.en.txt#L1-L29]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/7-Module A7 - Effort Levels/7-Module_A7_-_Effort_Levels.en.txt#L1-L43]]"
  - id: permissions-and-extending-safely
    author: "google/gemini-3.8-flash"
    title: "設定 Claude Code 權限模式與安全安裝 GitHub Agent 工具"
    purpose: "用權限模式決定放手程度，並安全地從 GitHub 安裝與評估 agent 工具。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/6-Module A6 - Permission Modes/6-Module_A6_-_Permission_Modes.en.txt#L1-L71]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/8-Module A8 - Github for Agents/8-Module_A8_-_Github_for_Agents.en.txt#L1-L45]]"
  - id: desktop-app-updates
    author: "google/gemini-3.8-flash"
    title: "用 Session Reel、巢狀對話、Master Session 與 Projects 組織 Claude 桌面版工作流程"
    purpose: "用 session reel、巢狀 session、master session 與 projects 組織桌面 App 的工作。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/9-Module A9 - Claude Desktop App Updates/9-Module_A9_-_Claude_Desktop_App_Updates.en.txt#L1-L159]]"
      - "[[sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/3-Volume A - Setup and Fundamentals/9-Module A9 - Claude Desktop App Updates/resources/Claude 2.0 Desktop Guide.txt#L1-L1163]]"
created: 2026-12-03
updated: 2026-12-03
---

# 作業系統思維與設定基礎

## Lesson

先立起「agent = 模型 + harness + 你的 context」這個心智模型，才知道力氣該花在哪裡——不是換模型，而是把工作區工程化。接著把三個介面（桌面 App、VS Code 擴充、終端機）與 workspace 跑起來，再學會用模型、effort 與權限模式控制思考的深度和成本。這一冊是後面所有能力的底座。

## Steps

1. [把 Claude Code 當成你的 Agentic OS：ARMS 架構與 Workspace 底座](os-mindset-and-setup/agent-os-mindset.md)
2. [選擇操作介面、建立 Workspace，並用 /init 讓 Claude Code 快速就緒](os-mindset-and-setup/three-surfaces-and-workspace-setup.md)
3. [掌握 Claude Code 的計費與思考控制：方案選擇、模型搭配、Effort 與 Context 管理指南](os-mindset-and-setup/models-context-and-cost.md)
4. [設定 Claude Code 權限模式與安全安裝 GitHub Agent 工具](os-mindset-and-setup/permissions-and-extending-safely.md)
5. [用 Session Reel、巢狀對話、Master Session 與 Projects 組織 Claude 桌面版工作流程](os-mindset-and-setup/desktop-app-updates.md)
