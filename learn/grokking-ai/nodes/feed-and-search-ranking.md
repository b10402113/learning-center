---
id: feed-and-search-ranking
title: "設計動態牆與搜尋排序"
subject: grokking-ai
tier: 3
order: 17
status: written
tone: gary-chen
goal: "說出多目標價值公式怎麼組，以及「多了一個 query」改變了檢索與排序的哪些部分。"
digests:
  - "20. Design Feed Ranking.en.md"
  - "21. Design Search Ranking.en.md"
prerequisites:
  - learn/grokking-ai/nodes/recommendation-and-funnel.md
steps:
  - id: feed-objectives-and-value-formula
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "動態牆排序：多任務模型與貼文價值分數"
    purpose: "能說明「好有很多種」如何變成多任務模型的多個 head，並用產品設定的權重組成一篇貼文的價值分數。"
    sources:
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L15-L21]]"
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L23-L33]]"
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L55-L85]]"
  - id: feed-candidates-and-serving
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "動態牆排序系統設計：候選檢索、負向訊號與分層排序"
    purpose: "能從社交候選池的三個來源產生候選、用罕見負向事件當標籤，並用輕／重排序器與 fan-out 在延遲預算內服務。"
    sources:
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L11-L13]]"
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L35-L53]]"
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L87-L107]]"
  - id: feed-integrity-and-feedback
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "動態消息排序：完整性層、防回饋迴路與十萬 QPS 的工程設計"
    purpose: "能說明完整性層與 holdback 如何防回饋迴路，並用微批次與特徵快取撐住十萬次／秒的排序負載。"
    sources:
      - "[[sources/grokking-ai/20261119/course/20. Design Feed Ranking.en.txt#L109-L139]]"
  - id: search-query-understanding-and-retrieval
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "搜尋系統的查詢理解與雙軌檢索：硬條件過濾與字面語意互補"
    purpose: "能說明查詢理解如何把 query 變成硬條件，以及字面與語意兩條檢索為何必須同時跑、各自漏什麼。"
    sources:
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L1-L23]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L25-L27]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L61-L75]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L99-L105]]"
  - id: search-ranking-serving-and-business
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "搜尋排序架構：從偏好對修正偏差到 L1/L2 與業務層的分工設計"
    purpose: "能講清偏好對如何修正位置偏差、L1/L2 排序與業務層如何在延遲預算內保住相關性與成本。"
    sources:
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L29-L41]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L53-L59]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L75-L97]]"
      - "[[sources/grokking-ai/20261119/course/21. Design Search Ranking.en.txt#L107-L121]]"
created: 2026-11-19
updated: 2026-12-04
---

# 設計動態牆與搜尋排序

## Lesson

這兩個設計都建立在推薦漏斗上，但各只加一個需求。動態牆加的是「好有很多種」：一次要滿足按讚、留言、不隱藏、值得花時間，所以需要多任務模型加上一個由產品團隊設定的價值公式。搜尋加的是「使用者自己打了查詢」，於是多了查詢理解，也多了字面與語意兩條檢索必須並行。

## Steps

1. [動態牆排序：多任務模型與貼文價值分數](feed-and-search-ranking/feed-objectives-and-value-formula.md)
2. [動態牆排序系統設計：候選檢索、負向訊號與分層排序](feed-and-search-ranking/feed-candidates-and-serving.md)
3. [動態消息排序：完整性層、防回饋迴路與十萬 QPS 的工程設計](feed-and-search-ranking/feed-integrity-and-feedback.md)
4. [搜尋系統的查詢理解與雙軌檢索：硬條件過濾與字面語意互補](feed-and-search-ranking/search-query-understanding-and-retrieval.md)
5. [搜尋排序架構：從偏好對修正偏差到 L1/L2 與業務層的分工設計](feed-and-search-ranking/search-ranking-serving-and-business.md)
