---
id: labels-and-training-data
title: "訓練資料與標籤從哪裡來"
subject: grokking-ai
tier: 2
order: 8
status: written
tone: monke
goal: "依成本、延遲與偏差選標籤來源，並處理類別不平衡、時間切分與洩漏。"
digests:
  - "9. Where Training Data Comes From.en.md"
prerequisites:
  - learn/grokking-ai/nodes/training-vs-serving.md
steps:
  - id: label-sources-and-tradeoffs
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "標籤從哪裡來：三種訓練資料來源與各自的風險"
    purpose: "依延遲、成本與偏差選出自然結果、使用者行為或人工標註，並說出各來源的風險。"
    sources:
      - "[[sources/grokking-ai/20261119/course/9. Where Training Data Comes From.en.txt#L1-L39]]"
  - id: human-labeling-process
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "讓人工標註不出錯的三道關卡與一個提醒"
    purpose: "用版本化指南、標註者一致性與 gold questions 建立可監控品質的人工標註流程。"
    sources:
      - "[[sources/grokking-ai/20261119/course/9. Where Training Data Comes From.en.txt#L41-L63]]"
  - id: llm-prelabeling-and-audit
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "讓 LLM 先標註、人類只看難題：用 audit slice 修掉系統性錯誤"
    purpose: "用 LLM 預先標註再以抽樣與困難案例複核，並用 audit slice 修掉系統性錯誤。"
    sources:
      - "[[sources/grokking-ai/20261119/course/9. Where Training Data Comes From.en.txt#L65-L81]]"
  - id: class-imbalance-and-negatives
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "類別不平衡怎麼救：降採樣、重加權與負樣本的挑選"
    purpose: "用降採樣或重加權加重新校準修正類別不平衡，並選出合適的負樣本。"
    sources:
      - "[[sources/grokking-ai/20261119/course/9. Where Training Data Comes From.en.txt#L83-L111]]"
  - id: honest-splits-and-leakage
    polish_tone_name: "Monke"
    polish_tone: "monke"
    polish_model: "z-ai/glm-5.3-flash"
    author: "z-ai/glm-5.3-flash"
    title: "別讓未來偷跑進訓練資料：用時間切分與洩漏檢查取得誠實分數"
    purpose: "用時間切分與洩漏檢查取得誠實分數，並以成熟窗與代理標籤補上延遲的標籤。"
    sources:
      - "[[sources/grokking-ai/20261119/course/9. Where Training Data Comes From.en.txt#L113-L145]]"
created: 2026-11-19
updated: 2026-12-04
---

# 訓練資料與標籤從哪裡來

## Lesson

標籤是一個設計決定，不是「我們用歷史資料」一句話帶過。自然結果便宜但遲到、使用者行為免費但偏頗、人工標註可控但貴而慢；三種來源各有它的延遲、偏差與成本，選完之後還有類別不平衡、時間切分與洩漏三件事要處理。

## Steps

1. [標籤從哪裡來：三種訓練資料來源與各自的風險](labels-and-training-data/label-sources-and-tradeoffs.md)
2. [讓人工標註不出錯的三道關卡與一個提醒](labels-and-training-data/human-labeling-process.md)
3. [讓 LLM 先標註、人類只看難題：用 audit slice 修掉系統性錯誤](labels-and-training-data/llm-prelabeling-and-audit.md)
4. [類別不平衡怎麼救：降採樣、重加權與負樣本的挑選](labels-and-training-data/class-imbalance-and-negatives.md)
5. [別讓未來偷跑進訓練資料：用時間切分與洩漏檢查取得誠實分數](labels-and-training-data/honest-splits-and-leakage.md)
