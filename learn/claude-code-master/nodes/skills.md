---
id: skills
title: "技能（Skills）"
subject: claude-code-master
tier: 2
order: 2
status: written
tone: monke
goal: "把重複的指令與知識存成可重用的 recipe card，並安全安裝、盤點與管理技能。"
digests:
  - 1-Module_B1_-_Skills_Explained.md
  - 2-Module_B2_-_Creating_Good_Skills.md
  - 3-Module_B3_-_Advanced_Skills.md
  - 4-Module_B4_-_Installing_Skills_Safely.md
  - 5-Module_B5_-_How_many_Skills_is_too_many-.md
  - robo-style.md
  - align.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
steps:
  - id: skill-is-a-recipe-card
    author: "z-ai/glm-5.3-flash"
    title: "用 recipe card 認識 Claude Code 的 Skills：描述預載、按需載入與三種呼叫方式"
    purpose: "能用 recipe card 解釋技能，說明描述預載、本文按需載入與三種呼叫方式。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/1-Module_B1_-_Skills_Explained.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/1-Module_B1_-_Skills_Explained.en.txt#L7-L15]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/1-Module_B1_-_Skills_Explained.en.txt#L17-L25]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/1-Module_B1_-_Skills_Explained.en.txt#L27-L37]]"
      - "[[sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/resources/robo-style/README.md#L1-L45]]"
  - id: write-a-skill-worth-keeping
    author: "z-ai/glm-5.3-flash"
    title: "重複兩次就存成技能：從 /align 學會寫出範圍收斂的好技能"
    purpose: "用「重複兩次就存成技能」的判準，照 align 的四段流程寫出範圍收斂的技能。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good Skills/2-Module_B2_-_Creating_Good_Skills.en.txt#L3-L5]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good Skills/2-Module_B2_-_Creating_Good_Skills.en.txt#L7-L15]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good Skills/2-Module_B2_-_Creating_Good_Skills.en.txt#L17-L23]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good Skills/2-Module_B2_-_Creating_Good_Skills.en.txt#L25-L33]]"
      - "[[sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/5-Volume B - Skills/2-Module B2 - Creating Good Skills/resources/align/README.md#L1-L38]]"
  - id: multi-file-and-skill-chaining
    author: "z-ai/glm-5.3-flash"
    title: "技能不只是 Markdown 檔：把技能長成多檔案 bundle，動工前先 align"
    purpose: "把技能擴成多檔案 bundle，並讓它在動工前先呼叫 align 對齊。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/3-Module B3 - Advanced Skills/3-Module_B3_-_Advanced_Skills.en.txt#L1-L9]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/3-Module B3 - Advanced Skills/3-Module_B3_-_Advanced_Skills.en.txt#L11-L19]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/3-Module B3 - Advanced Skills/3-Module_B3_-_Advanced_Skills.en.txt#L21-L31]]"
      - "[[sources/claude-code-master/20261203/supplement/The Claude Code Masterclass/5-Volume B - Skills/1-Module B1 - Skills Explained/resources/robo-style/README.md#L1-L45]]"
  - id: install-skills-without-blindly-trusting
    author: "z-ai/glm-5.3-flash"
    title: "安全安裝 Skill：先讓 Claude 檢查 GitHub repo 再決定裝不裝"
    purpose: "在 A8 的 GitHub 安裝流程上，先請 Claude 檢查 repo 是否乾淨再決定裝不裝。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/4-Module B4 - Installing Skills Safely/4-Module_B4_-_Installing_Skills_Safely.en.txt#L1-L17]]"
  - id: audit-skill-inventory
    author: "z-ai/glm-5.3-flash"
    title: "技能裝太多會怎樣？用 /context 和 /usage 實測，再讓 Claude 自己幫你大掃除"
    purpose: "用 /context 與 /usage 量出技能成本，並用一句 audit prompt 盤點、合併或刪除技能。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/5-Volume B - Skills/5-Module B5 - How many Skills is too many-/5-Module_B5_-_How_many_Skills_is_too_many-.en.txt#L1-L29]]"
created: 2026-12-03
updated: 2026-12-03
---

# 技能（Skills）

## Lesson

技能是 Claude Code 最划算的一層：一個 Markdown recipe card，只預載名稱與描述，真正被叫到時才把整份指令載進 context。這一冊從最小的 `align`、完整的 `robo` 兩個真實技能看「好技能長什麼樣」，再學會把重複兩次以上的工作存成技能、安全地從 GitHub 安裝，以及判斷技能多到什麼程度才該清。

## Steps

1. [用 recipe card 認識 Claude Code 的 Skills：描述預載、按需載入與三種呼叫方式](skills/skill-is-a-recipe-card.md)
2. [重複兩次就存成技能：從 /align 學會寫出範圍收斂的好技能](skills/write-a-skill-worth-keeping.md)
3. [技能不只是 Markdown 檔：把技能長成多檔案 bundle，動工前先 align](skills/multi-file-and-skill-chaining.md)
4. [安全安裝 Skill：先讓 Claude 檢查 GitHub repo 再決定裝不裝](skills/install-skills-without-blindly-trusting.md)
5. [技能裝太多會怎樣？用 /context 和 /usage 實測，再讓 Claude 自己幫你大掃除](skills/audit-skill-inventory.md)
