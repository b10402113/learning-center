---
id: fraud-detection
title: "設計詐騙偵測"
subject: grokking-ai
tier: 3
order: 19
status: written
tone: gary-chen
goal: "用成本不對稱設門檻，並處理對手、延遲標籤與被審查的資料。"
digests:
  - "23. Design Fraud Detection.en.md"
prerequisites:
  - learn/grokking-ai/nodes/offline-evaluation.md
steps:
  - id: fraud-as-judging-problem
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "設計詐騙偵測系統：判斷題、延遲預算與準確率的盲點"
    purpose: "把詐騙偵測定位成判斷題，說出規模、50ms 預算、對手造成的漂移，以及 0.2% base rate 為何讓準確率失去意義。"
    sources:
      - "[[sources/grokking-ai/20261119/course/23. Design Fraud Detection.en.txt#L1-L41]]"
  - id: asymmetric-cost-thresholds
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "詐欺偵測的兩道門檻：如何用期望成本決定交易動作"
    purpose: "用 $80 錯放與 $5 誤擋的期望成本推出兩道門檻與三種動作，並說明為何需要校準分數。"
    sources:
      - "[[sources/grokking-ai/20261119/course/23. Design Fraud Detection.en.txt#L41-L65]]"
  - id: slow-and-censored-labels
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "詐欺偵測的標籤困境：用暫時標籤與探索切片找回真相"
    purpose: "處理 2–8 週才到的拒付與被擋下就看不到的結果，用暫時標籤與有上限的探索切片補回真相。"
    sources:
      - "[[sources/grokking-ai/20261119/course/23. Design Fraud Detection.en.txt#L65-L77]]"
  - id: features-rules-and-models
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "即時防詐架構設計：特徵、模型演進與 50 毫秒服務路徑"
    purpose: "用支付、歷史、速度與圖特徵抓詐騙環，組出規則引擎→LR→GBDT，再走完 50ms 服務路徑與斷線備援。"
    sources:
      - "[[sources/grokking-ai/20261119/course/23. Design Fraud Detection.en.txt#L77-L109]]"
  - id: serving-monitoring-and-cost
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "延遲標籤下的防詐模型驗證：無標籤監控、三階段上線與成本帳"
    purpose: "用無標籤的分段監控、三階段上線與成本帳，回答延遲標籤下怎麼知道模型變好。"
    sources:
      - "[[sources/grokking-ai/20261119/course/23. Design Fraud Detection.en.txt#L111-L149]]"
created: 2026-11-19
updated: 2026-12-04
---

# 設計詐騙偵測

## Lesson

詐騙偵測是「判斷題」：一筆付款、一個決定。它與其他判斷題最大的差別是有對手——有人正在研究你的模型並繞過它——以及兩種錯誤的代價相差十幾倍。0.2% 的發生率讓準確率變成一個沒有意義的數字，而標籤要等到幾週後的拒付才出現。

## Steps

1. [設計詐騙偵測系統：判斷題、延遲預算與準確率的盲點](fraud-detection/fraud-as-judging-problem.md)
2. [詐欺偵測的兩道門檻：如何用期望成本決定交易動作](fraud-detection/asymmetric-cost-thresholds.md)
3. [詐欺偵測的標籤困境：用暫時標籤與探索切片找回真相](fraud-detection/slow-and-censored-labels.md)
4. [即時防詐架構設計：特徵、模型演進與 50 毫秒服務路徑](fraud-detection/features-rules-and-models.md)
5. [延遲標籤下的防詐模型驗證：無標籤監控、三階段上線與成本帳](fraud-detection/serving-monitoring-and-cost.md)
