---
id: three-question-families
title: 三種題型家族
subject: grokking-ai
tier: 1
order: 2
status: written
goal: 用「模型輸出什麼」判斷預測型／生成型／代理型，並各說出該家族的設計重心與經典錯誤。
digests:
  - 4. The Three Question Families.en.md
prerequisites:
  - learn/grokking-ai/nodes/ai-interview-landscape.md
steps:
  - id: the-family-test
    author: "google/gemini-3.8-flash"
    title: "用「模型輸出什麼」為 AI 系統設計題分類：三大家族檢驗法"
    purpose: 用「模型輸出什麼」把任何 AI 設計題歸類，並說明為何模型種類不決定家族。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/4. The Three Question
        Families.en.txt#L1-L21]]
    blocks:
      - question-family-test
  - id: predictive-family
    author: "google/gemini-3.8-flash"
    title: "預測型系統的四個評分重點：為什麼直接用 LLM 排序是經典錯誤"
    purpose: 說出預測型系統的四個評分重點，並解釋為何叫 LLM 直接排序是經典錯誤。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/4. The Three Question
        Families.en.txt#L23-L53]]
    blocks:
      - predictive-systems
  - id: generative-family
    author: "google/gemini-3.8-flash"
    title: "圍繞基礎模型的三項系統任務與評估設計"
    purpose: 說明生成型系統圍繞基礎模型的三件工作，以及為什麼評估要自己設計。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/4. The Three Question
        Families.en.txt#L55-L78]]
    blocks:
      - generative-systems
  - id: agentic-family
    author: "google/gemini-3.8-flash"
    title: "掌控代理迴圈：用程式碼建立工具介面、預算與核准閘"
    purpose: 描述代理迴圈，並用工具介面、預算與核准閘把控制寫在程式碼裡。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/4. The Three Question
        Families.en.txt#L79-L110]]
    blocks:
      - agentic-control
  - id: mixed-products-and-seams
    author: "google/gemini-3.8-flash"
    title: "面對混合型 AI 題目：點出家族、接縫與確認深入方向"
    purpose: 面對混合型題目時點出每個家族與接縫，並確認要在哪裡深入。
    sources:
      - >-
        [[sources/grokking-ai/20261119/course/4. The Three Question
        Families.en.txt#L111-L153]]
    blocks:
      - predictive-systems
      - question-family-test
      - generative-systems
      - agentic-control
      - mixed-family-seams
created: 2026-11-19T00:00:00.000Z
updated: 2026-12-02
---

# 三種題型家族

## Lesson

整個課程只有一個分類動作：問模型主要輸出什麼。  
輸出分數或標籤是預測型，輸出內容是生成型，輸出動作是代理型。  
這個判斷只有一句話，卻決定後面七十課要往哪個方向展開。

## Steps

1. [用「模型輸出什麼」為 AI 系統設計題分類：三大家族檢驗法](three-question-families/the-family-test.md)
2. [預測型系統的四個評分重點：為什麼直接用 LLM 排序是經典錯誤](three-question-families/predictive-family.md)
3. [圍繞基礎模型的三項系統任務與評估設計](three-question-families/generative-family.md)
4. [掌控代理迴圈：用程式碼建立工具介面、預算與核准閘](three-question-families/agentic-family.md)
5. [面對混合型 AI 題目：點出家族、接縫與確認深入方向](three-question-families/mixed-products-and-seams.md)
