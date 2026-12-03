---
id: scoping-the-question
title: 把模糊的 AI 設計題界定成可設計的範圍
subject: grokking-ai
tier: 1
order: 5
status: written
tone: gary-chen
goal: 用五個動作把「長官想用 AI」變成一個有家族、有指標、有數字、有範圍的設計題。
digests:
  - 6. Capstone Scoping an AI Design Question.en.md
prerequisites:
  - learn/grokking-ai/nodes/seven-step-framework.md
steps:
  - id: the-three-gaps-and-two-signals
    author: "google/gemini-3.8-flash"
    title: "破解模糊的 AI 設計面試：在限縮範圍時展現廣度與決斷"
    purpose: 說出題目刻意留空的功能、指標、家族，以及面試官評的廣度與決斷兩個訊號。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L1-L25]]
    blocks:
      - ai-system-families
      - scoping
  - id: show-the-menu-first
    author: "google/gemini-3.8-flash"
    title: "在選題前先給菜單：外送 AI 場景的三十秒選項清單"
    purpose: 用三十秒按家族列出一份外送場景的選項菜單，並說明太窄與讀太久各自扣什麼分。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L27-L36]]
    blocks:
      - ai-system-families
      - impact-and-tractability
  - id: pick-for-impact-and-tractability
    author: "google/gemini-3.8-flash"
    title: "用影響力與可做性三問切入 AI 面試題"
    purpose: 用影響力與可做性三問選一個選項、替它辯護，並準備好第二順位讓面試官換題。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L37-L66]]
    blocks:
      - impact-and-tractability
      - scope-cut
  - id: name-the-family-and-design-centers
    author: "google/gemini-3.8-flash"
    title: "定位客服 AI 系統家族與三大設計重心"
    purpose: 為選定系統命名家族與三個設計重心，並說出 prompt 與退款護欄為何是決策點。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L67-L88]]
    blocks:
      - ai-system-families
  - id: cut-scope-then-put-numbers-on-it
    author: "google/gemini-3.8-flash"
    title: "劃定 AI 專案範圍：先說不做什麼，再用數字把規格算出來"
    purpose: 說出這一版不做什麼，再用流量、解析率、延遲與成本把範圍變成可驗證的數字。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L89-L127]]
      - >-
        [[sources/grokking-ai/20261119/course/6. Capstone Scoping an AI Design
        Question.en.txt#L129-L147]]
    blocks:
      - scoping
      - scope-cut
      - back-of-envelope-estimation
created: 2026-11-19T00:00:00.000Z
updated: 2026-12-03
---

# 把模糊的 AI 設計題界定成可設計的範圍

## Lesson

最難的題目往往最短：「長官想用 AI，你會做什麼？」它刻意拿掉三個東西——功能、指標、家族。界定範圍就是在四十五分鐘的前八分鐘把這三個洞補起來，而面試官看的是兩件事：你看到幾種可能，以及你能不能選一個並替它辯護。

## Steps

1. [破解模糊的 AI 設計面試：在限縮範圍時展現廣度與決斷](scoping-the-question/the-three-gaps-and-two-signals.md)
2. [在選題前先給菜單：外送 AI 場景的三十秒選項清單](scoping-the-question/show-the-menu-first.md)
3. [用影響力與可做性三問切入 AI 面試題](scoping-the-question/pick-for-impact-and-tractability.md)
4. [定位客服 AI 系統家族與三大設計重心](scoping-the-question/name-the-family-and-design-centers.md)
5. [劃定 AI 專案範圍：先說不做什麼，再用數字把規格算出來](scoping-the-question/cut-scope-then-put-numbers-on-it.md)
