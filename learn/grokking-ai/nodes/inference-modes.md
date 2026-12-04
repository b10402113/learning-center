---
id: inference-modes
title: "批次推論與線上推論"
subject: grokking-ai
tier: 2
order: 10
status: written
tone: monke
goal: "用「預測是否需要請求當下的資訊」選推論模式、更新節奏與預算浪費的修法。"
digests:
  - "11. Batch vs Online Inference.en.md"
prerequisites:
  - learn/grokking-ai/nodes/features-and-feature-stores.md
steps:
  - id: batch-vs-online
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "批次推論與線上推論：答案是否在請求前就存在？"
    purpose: "用「答案是否在請求前就存在」分辨批次與線上推論，並排除 batching 與 cache。"
    sources:
      - "[[sources/grokking-ai/20261119/course/11. Batch vs Online Inference.en.txt#L1-L31]]"
  - id: request-time-question
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "批次還是線上推論？用一個問題就能判斷"
    purpose: "用 request-time information 選推論模式，並講出成本與新鮮度的取捨。"
    sources:
      - "[[sources/grokking-ai/20261119/course/11. Batch vs Online Inference.en.txt#L31-L61]]"
  - id: cutting-batch-waste
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "批次推薦的浪費怎麼省：三種修法與更新節奏"
    purpose: "用三種修法削減批次浪費，並用目標指標選更新節奏。"
    sources:
      - "[[sources/grokking-ai/20261119/course/11. Batch vs Online Inference.en.txt#L61-L83]]"
  - id: re-rank-hybrid
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "先預算再重排：用批次成本換到近線上的新鮮度"
    purpose: "用 precompute-then-re-rank 取得近線上新鮮度與近批次成本。"
    sources:
      - "[[sources/grokking-ai/20261119/course/11. Batch vs Online Inference.en.txt#L83-L101]]"
  - id: streaming-and-degraded-modes
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "批次、線上、串流：推論模式怎麼選，壞掉時怎麼辦"
    purpose: "判斷串流推論的時機，並為每種模式講出降級行為。"
    sources:
      - "[[sources/grokking-ai/20261119/course/11. Batch vs Online Inference.en.txt#L103-L137]]"
created: 2026-11-19
updated: 2026-12-04
---

# 批次推論與線上推論

## Lesson

選擇推論模式的問題只有一個：這個預測需不需要只有請求當下才存在的資訊。批次預先算好、查表一秒內回應；線上在使用者等待時算，換來新鮮度。中間還有一個常被忽略的選項——先預算再即時重排。

## Steps

1. [批次推論與線上推論：答案是否在請求前就存在？](inference-modes/batch-vs-online.md)
2. [批次還是線上推論？用一個問題就能判斷](inference-modes/request-time-question.md)
3. [批次推薦的浪費怎麼省：三種修法與更新節奏](inference-modes/cutting-batch-waste.md)
4. [先預算再重排：用批次成本換到近線上的新鮮度](inference-modes/re-rank-hybrid.md)
5. [批次、線上、串流：推論模式怎麼選，壞掉時怎麼辦](inference-modes/streaming-and-degraded-modes.md)
