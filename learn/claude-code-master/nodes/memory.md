---
id: memory
title: "記憶（Memory）"
subject: claude-code-master
tier: 2
order: 3
status: written
tone: monke
goal: "用 CLAUDE.md 與 MEMORY.md 分層管理長期記憶，控制 context 成本。"
digests:
  - 1-Module_C1_-_How_Memory_Works.md
  - 2-Module_C2_-_Claude_MD_best_practices.md
  - 3-Module_C3_-_The_two_Claude_MDs.md
  - 4-Module_C4_-_Use_-init.md
  - 5-Module_C5_-_Memory_MD_explained.md
  - 6-Module_C6_-_Automatic_memory.md
  - 7-Module_C7_-_Memory_in_context.md
  - 8-Module_C8_-_The_calibrate_skill.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
  - learn/claude-code-master/nodes/skills.md
steps:
  - id: memory-as-a-filing-cabinet
    author: "z-ai/glm-5.3-flash"
    title: "用一個檔案櫃，搞懂 Claude Code 的兩層記憶"
    purpose: "能用檔案櫃比喻說出 CLAUDE.md 與 MEMORY.md 兩層記憶的分工，並解釋未管理記憶為何吃掉 token。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/1-Module C1 - How Memory Works/1-Module_C1_-_How_Memory_Works.en.txt#L1-L11]]"
  - id: claude-md-as-employee-handbook
    author: "z-ai/glm-5.3-flash"
    title: "寫好一份 CLAUDE.md：身分、目標、規則與工作區地圖"
    purpose: "能寫出包含身分、目標、規則與工作區地圖的 CLAUDE.md，並在規則缺漏時請 Claude 自己補上。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/2-Module C2 - Claude MD best practices/2-Module_C2_-_Claude_MD_best_practices.en.txt#L1-L39]]"
  - id: project-vs-global-and-init
    author: "z-ai/glm-5.3-flash"
    title: "專案與全域兩份 CLAUDE.md：分清楚差別，再用 /init 修補"
    purpose: "能分辨專案與全域兩個 CLAUDE.md 的差別，並在 Claude 搞混時用 /init 讀過整個工作區再修補。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/3-Module C3 - The two Claude MDs/3-Module_C3_-_The_two_Claude_MDs.en.txt#L1-L13]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/4-Module C4 - Use -init/4-Module_C4_-_Use_-init.en.txt#L1-L15]]"
  - id: memory-md-as-an-index
    author: "z-ai/glm-5.3-flash"
    title: "MEMORY.md：Claude Code 的長期記憶索引"
    purpose: "能說明 MEMORY.md 是約 75 行的索引，並知道自動記憶與自然語言指示如何把對話寫進長期記憶。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/5-Module C5 - Memory MD explained/5-Module_C5_-_Memory_MD_explained.en.txt#L1-L17]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/6-Module C6 - Automatic memory/6-Module_C6_-_Automatic_memory.en.txt#L1-L11]]"
  - id: budget-and-calibrate
    author: "z-ai/glm-5.3-flash"
    title: "用 /context 檢查記憶佔用，再用 /calibrate 把教訓沉澱回記憶"
    purpose: "能用 /context 檢查記憶佔用的 token，並在對話結束用 /calibrate 把糾正沉澱回記憶與技能。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/7-Module C7 - Memory in context/7-Module_C7_-_Memory_in_context.en.txt#L1-L11]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/6-Volume C - Memory/8-Module C8 - The calibrate skill/8-Module_C8_-_The_calibrate_skill.en.txt#L1-L17]]"
created: 2026-12-03
updated: 2026-12-03
---

# 記憶（Memory）

## Lesson

記憶不是把所有東西塞進一個大檔，而是分兩層：`CLAUDE.md` 是每次工作都讀的員工手冊，`MEMORY.md` 是索引整個檔案櫃的卡片目錄。這一冊講清楚兩層怎麼分工、怎麼用 `/init` 生成與修補、自動記憶何時寫入、`/context` 怎麼看記憶佔掉多少 token，最後用 `/calibrate` 讓每次對話的糾正都沉澱成下一次的記憶。

## Steps

1. [用一個檔案櫃，搞懂 Claude Code 的兩層記憶](memory/memory-as-a-filing-cabinet.md)
2. [寫好一份 CLAUDE.md：身分、目標、規則與工作區地圖](memory/claude-md-as-employee-handbook.md)
3. [專案與全域兩份 CLAUDE.md：分清楚差別，再用 /init 修補](memory/project-vs-global-and-init.md)
4. [MEMORY.md：Claude Code 的長期記憶索引](memory/memory-md-as-an-index.md)
5. [用 /context 檢查記憶佔用，再用 /calibrate 把教訓沉澱回記憶](memory/budget-and-calibrate.md)
