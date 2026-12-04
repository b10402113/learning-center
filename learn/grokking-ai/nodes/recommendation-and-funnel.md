---
id: recommendation-and-funnel
title: "設計推薦系統"
subject: grokking-ai
tier: 3
order: 16
status: written
tone: gary-chen
goal: "用檢索→排序→規則的漏斗回答推薦題，並講清召回、位置偏差與延遲預算。"
digests:
  - "18. Introduction Classic ML Design Questions.en.md"
  - "19. Design a Recommendation System.en.md"
prerequisites:
  - learn/grokking-ai/nodes/embeddings-and-vector-search.md
  - learn/grokking-ai/nodes/model-serving-and-rollout.md
steps:
  - id: ranking-shape-and-scale
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "機器學習系統設計：從規模與時間上限拆解排序與判定"
    purpose: "用規模與時間上限判斷 ranking 或 judging，並說出漏斗三層與為何檢索漏掉就回不來。"
    sources:
      - "[[sources/grokking-ai/20261119/course/18. Introduction Classic ML Design Questions.en.txt#L9-L47]]"
      - "[[sources/grokking-ai/20261119/course/18. Introduction Classic ML Design Questions.en.txt#L79-L83]]"
  - id: funnel-goal-and-capacity
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從五千萬部影片到螢幕上的二十個名額：推薦系統的漏斗、容量與指標落差"
    purpose: "替 50M/200ms 的推薦題畫出漏斗與容量，並說出商業目標與代理指標的落差。"
    sources:
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L1-L31]]"
      - "[[sources/grokking-ai/20261119/course/18. Introduction Classic ML Design Questions.en.txt#L49-L67]]"
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L113-L121]]"
  - id: impression-labels-and-position-bias
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "推薦系統如何記錄曝光標籤，並消除版位的位置偏差"
    purpose: "用 impression 記錄標籤，並以 slot 特徵與 propensity weighting 修正位置偏差。"
    sources:
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L33-L39]]"
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L93-L97]]"
      - "[[sources/grokking-ai/20261119/course/18. Introduction Classic ML Design Questions.en.txt#L69-L77]]"
  - id: retrieval-ranking-and-rules
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "推薦系統的即時管線：三路檢索、GBDT 排序與降級容錯"
    purpose: "把三路檢索、GBDT 排序與規則層接成服務時間線，並補上 fail soft 與更新節奏。"
    sources:
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L47-L87]]"
  - id: cold-start-and-proxy-trap
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "推薦系統的冷啟動解法與代理指標陷阱"
    purpose: "解掉新使用者與新影片的冷啟動，並用 shadow 模式避開 proxy trap。"
    sources:
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L87-L91]]"
      - "[[sources/grokking-ai/20261119/course/19. Design a Recommendation System.en.txt#L99-L111]]"
created: 2026-11-19
updated: 2026-12-04
---

# 設計推薦系統

## Lesson

五千萬支影片配兩百毫秒，答案不是更強的模型，而是漏斗：每一層只看更少的東西，因此能對每一件花更多力氣。這個 node 同時建立「排名題」的骨架——候選產生、排序、規則層——以及它帶來的兩個新麻煩：冷啟動與位置偏差。

## Steps

1. [機器學習系統設計：從規模與時間上限拆解排序與判定](recommendation-and-funnel/ranking-shape-and-scale.md)
2. [從五千萬部影片到螢幕上的二十個名額：推薦系統的漏斗、容量與指標落差](recommendation-and-funnel/funnel-goal-and-capacity.md)
3. [推薦系統如何記錄曝光標籤，並消除版位的位置偏差](recommendation-and-funnel/impression-labels-and-position-bias.md)
4. [推薦系統的即時管線：三路檢索、GBDT 排序與降級容錯](recommendation-and-funnel/retrieval-ranking-and-rules.md)
5. [推薦系統的冷啟動解法與代理指標陷阱](recommendation-and-funnel/cold-start-and-proxy-trap.md)
