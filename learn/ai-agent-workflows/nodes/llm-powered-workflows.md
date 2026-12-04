---
id: llm-powered-workflows
title: "開發者畫箭頭：LLM-powered Workflow"
subject: ai-agent-workflows
tier: 3
order: 4
status: written
tone: gary-chen
goal: "用 prompt chaining、routing、parallelization、evaluator-optimizer 等由程式碼固定箭頭的 workflow 組出可測試的流程。"
digests:
  - 8-prompt-chaining.md
  - 9-prompt-chaining-example-workflow.md
  - 10-routing.md
  - 11-parallelization-other-workflows.md
  - 12-workflows-scorecard.md
  - practical-ai-agents-code-exercise-main.md
prerequisites:
  - learn/ai-agent-workflows/nodes/boxes-and-arrows.md
steps:
  - id: prompt-chaining
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Prompt Chaining：把大任務拆成鏈式呼叫，用 Gate 與小模型換取準確度"
    purpose: "能說明 prompt chaining 如何讓一次呼叫的輸出成為下一次的輸入，並用 gate 與小模型換取準確度。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/8-prompt-chaining.txt#L52-L64]]"
      - "[[sources/ai-agent-workflows/20261204/course/8-prompt-chaining.txt#L65-L77]]"
      - "[[sources/ai-agent-workflows/20261204/course/8-prompt-chaining.txt#L94-L147]]"
      - "[[sources/ai-agent-workflows/20261204/course/8-prompt-chaining.txt#L148-L184]]"
      - "[[sources/ai-agent-workflows/20261204/course/8-prompt-chaining.txt#L185-L209]]"
      - "[[sources/ai-agent-workflows/20261204/course/9-prompt-chaining-example-workflow.txt#L144-L209]]"
      - "[[sources/ai-agent-workflows/20261204/course/9-prompt-chaining-example-workflow.txt#L233-L356]]"
      - "[[sources/ai-agent-workflows/20261204/course/9-prompt-chaining-example-workflow.txt#L376-L408]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerPromptChainWorkflow.js#L1-L104]]"
  - id: routing
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "路由工作流：用分類器把請求精準分派到專案路徑"
    purpose: "能用分類器把輸入分派到單一條預先寫好的路徑，並說出 routing 是分岔而非序列。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/10-routing.txt#L4-L31]]"
      - "[[sources/ai-agent-workflows/20261204/course/10-routing.txt#L32-L76]]"
      - "[[sources/ai-agent-workflows/20261204/course/10-routing.txt#L77-L116]]"
      - "[[sources/ai-agent-workflows/20261204/course/10-routing.txt#L117-L153]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerRoutingWorkflow.js#L1-L150]]"
  - id: parallelization
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "平行化工作流程：以分段與投票併發呼叫 LLM 並彙整結果"
    purpose: "能用 sectioning 與 voting 併發多次 LLM 呼叫，再以程式碼或 LLM 彙整結果。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/11-parallelization-other-workflows.txt#L1-L54]]"
      - "[[sources/ai-agent-workflows/20261204/course/11-parallelization-other-workflows.txt#L55-L129]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerParallelWorkflow.js#L1-L154]]"
  - id: evaluator-optimizer-and-orchestrator-workers
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Evaluator-Optimizer 與 Orchestrator-Workers：固定評估迴圈與動態拆解任務的差別"
    purpose: "能分辨 evaluator-optimizer 的固定生成—評估迴圈與 orchestrator-workers 由模型決定子任務的差異。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/11-parallelization-other-workflows.txt#L130-L210]]"
      - "[[sources/ai-agent-workflows/20261204/course/11-parallelization-other-workflows.txt#L211-L269]]"
      - "[[sources/ai-agent-workflows/20261204/course/11-parallelization-other-workflows.txt#L270-L342]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerEvaluatorOptimizerWorkflow.js#L1-L155]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/workflows/careerOrchestratorWorkersWorkflow.js#L1-L177]]"
  - id: workflow-scorecard
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Workflow 計分板：從 Context、可靠性與成本看工作流極限與錯誤處理"
    purpose: "能用 context、reliability、cost 計分板說明 workflow 何時失效，並在停止條件成立時回傳錯誤。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/12-workflows-scorecard.txt#L1-L40]]"
      - "[[sources/ai-agent-workflows/20261204/course/12-workflows-scorecard.txt#L41-L73]]"
      - "[[sources/ai-agent-workflows/20261204/course/12-workflows-scorecard.txt#L74-L105]]"
      - "[[sources/ai-agent-workflows/20261204/course/12-workflows-scorecard.txt#L106-L150]]"
      - "[[sources/ai-agent-workflows/20261204/course/12-workflows-scorecard.txt#L151-L218]]"
created: 2026-12-04
updated: 2026-12-04
---

# 開發者畫箭頭：LLM-powered Workflow

## Lesson

Workflow 就是開發者寫好的控制流，LLM 只是其中一個盒子，不能決定下一步。這個 node 逐一拆解 prompt chaining、routing、parallelization、evaluator-optimizer 與 orchestrator-workers，並用同一張計分板說明為什麼固定結構讓 context、測試與成本都比較好控制。

## Steps

1. [Prompt Chaining：把大任務拆成鏈式呼叫，用 Gate 與小模型換取準確度](llm-powered-workflows/prompt-chaining.md)
2. [路由工作流：用分類器把請求精準分派到專案路徑](llm-powered-workflows/routing.md)
3. [平行化工作流程：以分段與投票併發呼叫 LLM 並彙整結果](llm-powered-workflows/parallelization.md)
4. [Evaluator-Optimizer 與 Orchestrator-Workers：固定評估迴圈與動態拆解任務的差別](llm-powered-workflows/evaluator-optimizer-and-orchestrator-workers.md)
5. [Workflow 計分板：從 Context、可靠性與成本看工作流極限與錯誤處理](llm-powered-workflows/workflow-scorecard.md)
