---
id: taste-and-design
title: "品味與設計（Craft 框架）"
subject: claude-code-master
tier: 3
order: 6
status: written
tone: gary-chen
goal: "用 Craft 框架把網頁從設計、接後端、自我測試做到部署，產出有品味的成品。"
digests:
  - 1-Module_F1_-_Incredible_Websites.md
  - 2-Module_F2_-_Creating_the_Base.md
  - 3-Module_F3_-_Awesome_Design_Systems.md
  - 4-Module_F4_-_UI_Sniping.md
  - 5-Module_F5_-_-tweak.md
  - 6-Module_F6_-_Creative_AI_Aggregators.md
  - 7-Module_F7_-_Component_Building.md
  - 8-Bonus-_Claude_Design.md
  - 9-Module_F8_-_Backend_Rig_and_Audit.md
  - 10-Module_F9_-_Deployment_and_Launch!.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
  - learn/claude-code-master/nodes/skills.md
steps:
  - id: craft-framework-and-create-base
    author: "z-ai/glm-5.3-flash"
    title: "用 Craft 框架打造網站：從規劃區塊到產出單頁骨架"
    purpose: "能用 Craft 五階段說明整個流程，並請 Claude 規劃區塊、產出可用的單頁骨架。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/1-Module F1 - Incredible Websites/1-Module_F1_-_Incredible_Websites.en.txt#L1-L1]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/1-Module F1 - Incredible Websites/1-Module_F1_-_Incredible_Websites.en.txt#L2-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/1-Module F1 - Incredible Websites/1-Module_F1_-_Incredible_Websites.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/1-Module F1 - Incredible Websites/1-Module_F1_-_Incredible_Websites.en.txt#L9-L11]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L9-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L15-L18]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L19-L26]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L27-L30]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/2-Module F2 - Creating the Base/2-Module_F2_-_Creating_the_Base.en.txt#L31-L37]]"
  - id: design-system-and-taste
    author: "z-ai/glm-5.3-flash"
    title: "從範例培養品味：打造一套可持續擴充的設計系統 Skill"
    purpose: "能從範例培養品味，把泛用骨架改造成一套可持續擴充的設計系統 skill。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L5-L7]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L8-L11]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L12-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L21-L24]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L25-L29]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L30-L34]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L35-L42]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L43-L48]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/3-Module F3 - Awesome Design Systems/3-Module_F3_-_Awesome_Design_Systems.en.txt#L49-L55]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/7-Module F7 - Component Building/7-Module_F7_-_Component_Building.en.txt#L1-L5]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/7-Module F7 - Component Building/7-Module_F7_-_Component_Building.en.txt#L6-L9]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/7-Module F7 - Component Building/7-Module_F7_-_Component_Building.en.txt#L10-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/7-Module F7 - Component Building/7-Module_F7_-_Component_Building.en.txt#L15-L21]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/8-Bonus- Claude Design/8-Bonus-_Claude_Design.en.txt#L1-L3]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/8-Bonus- Claude Design/8-Bonus-_Claude_Design.en.txt#L4-L5]]"
  - id: ui-sniping-and-generated-assets
    author: "z-ai/glm-5.3-flash"
    title: "讓前端更吸睛的兩招：UI Sniping 與 /generate"
    purpose: "能用 UI sniping 搬進現成元件，並用 /generate 產出貼合風格的圖影素材。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L1-L3]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L4-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L7-L10]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L11-L13]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L14-L17]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L18-L22]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L23-L27]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L28-L31]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/4-Module F4 - UI Sniping/4-Module_F4_-_UI_Sniping.en.txt#L32-L37]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L7-L11]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L12-L16]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L17-L19]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L20-L26]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L27-L34]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L35-L38]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/6-Module F6 - Creative AI Aggregators/6-Module_F6_-_Creative_AI_Aggregators.en.txt#L39-L45]]"
  - id: tweak-late-stage-edits
    author: "z-ai/glm-5.3-flash"
    title: "用 /tweak 面板直接改視覺與文案，取代逐句下 prompt 的後期微調"
    purpose: "能用 /tweak 面板直接改視覺與文案，取代逐句下 prompt 的後期微調。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L1-L5]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L6-L10]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L11-L16]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L17-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L21-L25]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/5-Module F5 - -tweak/5-Module_F5_-_-tweak.en.txt#L26-L31]]"
  - id: rig-audit-deploy-and-skill
    author: "z-ai/glm-5.3-flash"
    title: "讓網站真正動起來：接上後端、自我測試、部署上線"
    purpose: "能接上後端核心功能、讓 agent 自我測試，部署上線後把流程寫成可重用 skill。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L1-L9]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L10-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L15-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L21-L26]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L27-L31]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L32-L39]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L40-L45]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/9-Module F8 - Backend Rig and Audit/9-Module_F8_-_Backend_Rig_and_Audit.en.txt#L46-L53]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L1-L9]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L10-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L15-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L21-L29]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L30-L39]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L40-L48]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/10-Volume F - Taste and Design/10-Module F9 - Deployment and Launch!/10-Module_F9_-_Deployment_and_Launch!.en.txt#L49-L55]]"
created: 2026-12-03
updated: 2026-12-03
---

# 品味與設計（Craft 框架）

## Lesson

Craft 框架把「做一個網站」拆成五步：create（規劃區塊、套設計系統、做到驚豔）、rig（接上後端核心功能）、audit（讓 agent 自己測每個互動元件）、deploy（推上 Vercel）、tune（用 `/tweak` 面板調到滿意）。這一冊逐個走過，並穿插 UI sniping、生成圖影、元件擴充與 Claude Design，目標是做出一個能給客戶看的作品。

## Steps

1. [用 Craft 框架打造網站：從規劃區塊到產出單頁骨架](taste-and-design/craft-framework-and-create-base.md)
2. [從範例培養品味：打造一套可持續擴充的設計系統 Skill](taste-and-design/design-system-and-taste.md)
3. [讓前端更吸睛的兩招：UI Sniping 與 /generate](taste-and-design/ui-sniping-and-generated-assets.md)
4. [用 /tweak 面板直接改視覺與文案，取代逐句下 prompt 的後期微調](taste-and-design/tweak-late-stage-edits.md)
5. [讓網站真正動起來：接上後端、自我測試、部署上線](taste-and-design/rig-audit-deploy-and-skill.md)
