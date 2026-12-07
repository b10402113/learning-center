---
id: evaluations-and-selection
title: "量測與取捨：Evaluations 與系統選型"
subject: ai-agent-workflows
tier: 5
order: 7
status: written
tone: gary-chen
goal: "用 evals、pass@k／pass^k 與計分板量測系統，並選出最簡單可行、值得上線的架構。"
digests:
  - 27-evaluations.md
  - 28-wrapping-up.md
prerequisites:
  - learn/ai-agent-workflows/nodes/multi-agent-systems.md
steps:
  - id: benchmarks-hide-cost-and-context
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "為什麼 Benchmark 榜首的模型不一定適合上線？"
    purpose: "能說明 benchmark 只看可靠度、藏起成本與 context，為何高分模型不一定更適合上線。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L1-L15]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L16-L52]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L53-L73]]"
  - id: pass-at-k-vs-pass-hat-k
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "評估 AI Agent 的可靠度：搞懂 pass@k 與 pass^k 的差異"
    purpose: "能分辨 pass@k 與 pass^k 各自量到什麼，並依產品需求選對可靠度指標。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L74-L107]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L108-L160]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L161-L183]]"
  - id: eval-harness-and-scoring
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "為什麼基準測試不可全信？拆解影響 Agent 評測的五大關鍵變數"
    purpose: "能指出 harness、環境、評分方式、endpoint 與供應商如何左右分數，並避開被 eval 反過來利用的陷阱。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L184-L201]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L202-L250]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L251-L260]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L261-L294]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L295-L312]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L313-L335]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L336-L359]]"
  - id: build-your-own-evals
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "從 20 到 50 個真實任務開始：建立 Agent 評估集與避開評判偏誤"
    purpose: "能從 20–50 個真實任務開始建自己的 evals，涵蓋正反案例並避開 LLM-as-judge 的偏誤。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L360-L393]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L394-L427]]"
      - "[[sources/ai-agent-workflows/20261204/course/27-evaluations.txt#L428-L463]]"
  - id: choose-the-simplest-viable-system
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "控制權光譜與計分板：選出最簡單可行的 AI 系統架構"
    purpose: "能用計分板比較控制權光譜上的方案，選出最簡單可行、值得上線並持續量測的架構。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L1-L26]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L27-L55]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L56-L91]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L92-L127]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L128-L162]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L163-L177]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L178-L199]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L200-L211]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L212-L233]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L234-L251]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L252-L281]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L282-L315]]"
      - "[[sources/ai-agent-workflows/20261204/course/28-wrapping-up.txt#L316-L331]]"
created: 2026-12-04
updated: 2026-12-04
---

# 量測與取捨：Evaluations 與系統選型

## Lesson

Benchmark 只看得到 reliability 一欄，還會藏起 cost 與 context；真正的選擇要靠自己的 evals、pass@k／pass^k，以及同一張計分板。這個 node 收束整門課：如何用真實任務建立評測、如何解讀模型分數，最後沿著控制權光譜選出最簡單、可上線的架構。

## Steps

1. [為什麼 Benchmark 榜首的模型不一定適合上線？](evaluations-and-selection/benchmarks-hide-cost-and-context.md)
2. [評估 AI Agent 的可靠度：搞懂 pass@k 與 pass^k 的差異](evaluations-and-selection/pass-at-k-vs-pass-hat-k.md)
3. [為什麼基準測試不可全信？拆解影響 Agent 評測的五大關鍵變數](evaluations-and-selection/eval-harness-and-scoring.md)
4. [從 20 到 50 個真實任務開始：建立 Agent 評估集與避開評判偏誤](evaluations-and-selection/build-your-own-evals.md)
5. [控制權光譜與計分板：選出最簡單可行的 AI 系統架構](evaluations-and-selection/choose-the-simplest-viable-system.md)
