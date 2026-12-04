---
id: ad-click-prediction
title: "設計廣告點擊預測"
subject: grokking-ai
tier: 3
order: 18
status: written
tone: gary-chen
goal: "說明 PCTR 為何必須校準，以及延遲轉換與冷啟動怎麼處理。"
digests:
  - "22. Design Ad Click Prediction.en.md"
prerequisites:
  - learn/grokking-ai/nodes/feed-and-search-ranking.md
steps:
  - id: auction-pctr
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "廣告點擊預測與拍賣機制：用 bid × PCTR 挑出贏家與計算定價"
    purpose: "能用 bid × PCTR 說明拍賣如何挑贏家與定價，並講出第二價與保留價的作用。"
    sources:
      - "[[sources/grokking-ai/20261119/course/22. Design Ad Click Prediction.en.txt#L1-L38]]"
  - id: calibration-not-just-order
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "廣告點擊率預測：AUC、校準誤差與拍賣機制的代價"
    purpose: "能區分 AUC、校準與 log loss，並說明校準誤差為何只在拍賣裡造成損失。"
    sources:
      - "[[sources/grokking-ai/20261119/course/22. Design Ad Click Prediction.en.txt#L39-L68]]"
  - id: delayed-conversions-and-models
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "廣告轉換預測中的延遲轉換、模型蒸餾與機率校準"
    purpose: "能處理延遲轉換的三種做法，並用蒸餾與校準層把原始分數變成誠實機率。"
    sources:
      - "[[sources/grokking-ai/20261119/course/22. Design Ad Click Prediction.en.txt#L69-L104]]"
  - id: serving-path-and-pacing
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "廣告點擊預測的推論服務路徑與預算配速迴路"
    purpose: "能講出 eligibility→retrieval→predict→calibrate 的服務路徑，以及預算配速迴路。"
    sources:
      - "[[sources/grokking-ai/20261119/course/22. Design Ad Click Prediction.en.txt#L105-L130]]"
  - id: freshness-and-cold-start
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "廣告點閱率預測：近線學習、冷啟動探索與服務容錯降級"
    purpose: "能說明近線學習、冷啟動探索，以及 PCTR 服務退化時的回退與 fail-closed。"
    sources:
      - "[[sources/grokking-ai/20261119/course/22. Design Ad Click Prediction.en.txt#L131-L165]]"
created: 2026-11-19
updated: 2026-12-04
---

# 設計廣告點擊預測

## Lesson

在動態牆裡，分數錯一點只是排到比較差的貼文；在廣告裡，預測的點擊率直接進入競價，決定贏家與價格，所以每一個預測都變成錢。這使得「排序對」不夠——機率本身必須校準，而且誤差會藏在某一個區隔裡。

## Steps

1. [廣告點擊預測與拍賣機制：用 bid × PCTR 挑出贏家與計算定價](ad-click-prediction/auction-pctr.md)
2. [廣告點擊率預測：AUC、校準誤差與拍賣機制的代價](ad-click-prediction/calibration-not-just-order.md)
3. [廣告轉換預測中的延遲轉換、模型蒸餾與機率校準](ad-click-prediction/delayed-conversions-and-models.md)
4. [廣告點擊預測的推論服務路徑與預算配速迴路](ad-click-prediction/serving-path-and-pacing.md)
5. [廣告點閱率預測：近線學習、冷啟動探索與服務容錯降級](ad-click-prediction/freshness-and-cold-start.md)
