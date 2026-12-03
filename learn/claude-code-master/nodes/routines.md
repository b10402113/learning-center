---
id: routines
title: "例行任務（Routines）"
subject: claude-code-master
tier: 3
order: 4
status: written
tone: gary-chen
goal: "用 local / cloud / deterministic routines 讓 Claude 按時自己工作。"
digests:
  - 1-Module_D1_-_Intro_to_Routines.md
  - 2-Module_D2_-_Local_Routines.md
  - 3-Module_D3_-_Cloud_Routines.md
  - 4-Tip_-_Model_use_to_save_tokens.md
  - 5-Module_D4_-_Deterministic_Routines.md
  - 6-Tip_-_Voice_Dictation_App_I_Use.md
  - 7-🎁_The_Hermes_Agent_Masterclass.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
  - learn/claude-code-master/nodes/skills.md
  - learn/claude-code-master/nodes/memory.md
steps:
  - id: routine-as-a-scheduled-prompt
    author: "z-ai/glm-5.3-flash"
    title: "Routine：讓 Claude Code 不用你開口也能自己做事"
    purpose: "能說明 routine 是 Claude 按排程自己送出的提示，並知道為何要等技能與記憶就緒才自動化。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/1-Module D1 - Intro to Routines/1-Module_D1_-_Intro_to_Routines.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/1-Module D1 - Intro to Routines/1-Module_D1_-_Intro_to_Routines.en.txt#L7-L12]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/1-Module D1 - Intro to Routines/1-Module_D1_-_Intro_to_Routines.en.txt#L13-L16]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/1-Module D1 - Intro to Routines/1-Module_D1_-_Intro_to_Routines.en.txt#L17-L21]]"
  - id: local-routines
    author: "z-ai/glm-5.3-flash"
    title: "用 Claude Desktop 建立本機 Routine：先跑一次驗收，再排定每日執行"
    purpose: "能在 Desktop App 建一條本機排程 routine，先跑一次驗收再排定每日執行。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L9-L12]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L13-L16]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L17-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L21-L24]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L25-L28]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L29-L32]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L33-L36]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L37-L40]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L41-L44]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L45-L48]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L49-L52]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/2-Module D2 - Local Routines/2-Module_D2_-_Local_Routines.en.txt#L53-L57]]"
  - id: cloud-routines
    author: "z-ai/glm-5.3-flash"
    title: "雲端例行任務：電腦關機也能跑，但本機技能為什麼用不到？"
    purpose: "能說明 cloud routine 為何用不到本機技能，並用 GitHub repo 與 Connector 補上。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L9-L12]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L13-L16]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L17-L20]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L21-L24]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L25-L28]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L29-L32]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L33-L34]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L35-L38]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L39-L42]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/3-Module D3 - Cloud Routines/3-Module_D3_-_Cloud_Routines.en.txt#L43-L45]]"
  - id: deterministic-routines
    author: "z-ai/glm-5.3-flash"
    title: "用 Modal 打造零 Token 的確定性自動化"
    purpose: "能說明 deterministic routine 為何零 token，並在需要大腦時退回 local 或 cloud。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L9-L10]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L11-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L15-L18]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L19-L22]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L23-L26]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L27-L32]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L33-L36]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L37-L40]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L41-L44]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L45-L46]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L47-L48]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L49-L52]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L53-L56]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/5-Module D4 - Deterministic Routines/5-Module_D4_-_Deterministic_Routines.en.txt#L57-L61]]"
  - id: cheaper-and-always-on
    author: "z-ai/glm-5.3-flash"
    title: "讓 routine 更省、更快、全天候運轉的三個技巧"
    purpose: "能替 routine 換上便宜模型、用語音更快下指令，並用 Hermes 跑 24/7 工作。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/4-Tip - Model use to save tokens/4-Tip_-_Model_use_to_save_tokens.en.txt#L1-L5]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/6-Tip - Voice Dictation App I Use/6-Tip_-_Voice_Dictation_App_I_Use.en.txt#L1-L6]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/6-Tip - Voice Dictation App I Use/6-Tip_-_Voice_Dictation_App_I_Use.en.txt#L7-L10]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/6-Tip - Voice Dictation App I Use/6-Tip_-_Voice_Dictation_App_I_Use.en.txt#L11-L14]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/6-Tip - Voice Dictation App I Use/6-Tip_-_Voice_Dictation_App_I_Use.en.txt#L15-L19]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/7-🎁 The Hermes Agent Masterclass/7-🎁_The_Hermes_Agent_Masterclass.en.txt#L1-L4]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/7-🎁 The Hermes Agent Masterclass/7-🎁_The_Hermes_Agent_Masterclass.en.txt#L5-L8]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/7-Volume D - Routines/7-🎁 The Hermes Agent Masterclass/7-🎁_The_Hermes_Agent_Masterclass.en.txt#L9-L11]]"
created: 2026-12-03
updated: 2026-12-03
---

# 例行任務（Routines）

## Lesson

技能與記憶就緒後，routine 就是讓 Claude 不必每次被叫，也能按時把工作做完。這一冊分三種：local 在你電腦上跑、cloud 在你關機時跑到雲端容器、deterministic 用 Modal 寫成純程式完全不燒 token。最後補上省 token 的模型選擇、語音下指令，以及可 24/7 的 Hermes agent。

## Steps

1. [Routine：讓 Claude Code 不用你開口也能自己做事](routines/routine-as-a-scheduled-prompt.md)
2. [用 Claude Desktop 建立本機 Routine：先跑一次驗收，再排定每日執行](routines/local-routines.md)
3. [雲端例行任務：電腦關機也能跑，但本機技能為什麼用不到？](routines/cloud-routines.md)
4. [用 Modal 打造零 Token 的確定性自動化](routines/deterministic-routines.md)
5. [讓 routine 更省、更快、全天候運轉的三個技巧](routines/cheaper-and-always-on.md)
