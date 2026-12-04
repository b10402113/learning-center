---
id: second-brain
title: "第二大腦系統"
subject: claude-code-master
tier: 5
order: 8
status: written
tone: gary-chen
goal: "把 ARMS 四層整合成可檢索、成本更低的第二大腦。"
digests:
  - 9-🎁_BONUS-_Second_Brain_System.md
prerequisites:
  - learn/claude-code-master/nodes/os-mindset-and-setup.md
  - learn/claude-code-master/nodes/agentic-os-v2.md
steps:
  - id: value-test-and-graph-critique
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "z-ai/glm-5.3-flash"
    title: "第二大腦值不值得建？看檢索速度和 token 成本，不是看關聯圖漂不漂亮"
    purpose: "用檢索是否更快更省 token 判斷第二大腦值不值得建，而不是看關聯圖好不好看。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L1-L10]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L11-L22]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L66-L72]]"
  - id: four-layers-in-one-view
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "z-ai/glm-5.3-flash"
    title: "用一張圖看懂你的第二腦：apps、routines、memory、skills 四層架構"
    purpose: "讀懂 apps、routines、memory、skills 四層疊在一起的工作區，並看出信任風險與該退場的東西。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L23-L37]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L38-L46]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L47-L54]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L55-L65]]"
  - id: token-savings-in-context
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "z-ai/glm-5.3-flash"
    title: "用 /context 實測：第二大腦讓 Claude Code 省下約四成 token"
    purpose: "用 /context 比較第二大腦與預設 Claude Code 的 token 用量，說明約四成節省從哪來。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L73-L85]]"
  - id: deterministic-retrieval-brain
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "z-ai/glm-5.3-flash"
    title: "brain.js：先評分、不讀檔的第二腦檢索法"
    purpose: "說明 brain.js 如何剝除廢字、先替來源評分而不讀，再沿指標找到唯一要讀的檔案。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L86-L102]]"
  - id: borrow-projects-and-stay-fast
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "z-ai/glm-5.3-flash"
    title: "打造自己的第二腦：用 /last 30 days、三個記憶專案與 /go"
    purpose: "借用 /last 30 days 與 QMD、Gbrain、graphify 等專案，並用 /go 維持版面不卡頓。"
    sources:
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L103-L112]]"
      - "[[sources/claude-code-master/20261203/course/The Claude Code Masterclass/9-🎁 BONUS- Second Brain System/9-🎁_BONUS-_Second_Brain_System.en.txt#L113-L125]]"
created: 2026-12-03
updated: 2026-12-04
---

# 第二大腦系統

## Lesson

第二大腦不是漂亮的關聯圖，而是「同樣的問題，能不能更快、更省 token 找到答案」。這個 bonus 把 ARMS 四層收斂成一個可視化的工作區：apps、routines、約三萬五千個檔案、以及中心的 skills，再用 `brain.js` 這種確定性檢索碼先篩來源、只讀最相關的那份，才把答案交給 LLM。判準很務實：變慢或變貴，就不值得建。

## Steps

1. [第二大腦值不值得建？看檢索速度和 token 成本，不是看關聯圖漂不漂亮](second-brain/value-test-and-graph-critique.md)
2. [用一張圖看懂你的第二腦：apps、routines、memory、skills 四層架構](second-brain/four-layers-in-one-view.md)
3. [用 /context 實測：第二大腦讓 Claude Code 省下約四成 token](second-brain/token-savings-in-context.md)
4. [brain.js：先評分、不讀檔的第二腦檢索法](second-brain/deterministic-retrieval-brain.md)
5. [打造自己的第二腦：用 /last 30 days、三個記憶專案與 /go](second-brain/borrow-projects-and-stay-fast.md)
