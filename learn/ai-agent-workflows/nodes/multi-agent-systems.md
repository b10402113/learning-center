---
id: multi-agent-systems
title: "多個 Agent 分工：Multi-agent Systems"
subject: ai-agent-workflows
tier: 5
order: 6
status: written
tone: gary-chen
goal: "說明 sequential、supervisor、dispatcher、peer-to-peer 等協調方式，以及多個 agent 如何交換 context 與結果。"
digests:
  - 19-sequential-agents.md
  - 20-sequential-agents-workflow-example.md
  - 21-multi-agent-parallelization.md
  - 22-supervisor.md
  - 23-dispatcher.md
  - 24-evaluator-optimizer.md
  - 25-peer-to-peer.md
  - 26-multi-agent-systems-summary.md
  - practical-ai-agents-code-exercise-main.md
prerequisites:
  - learn/ai-agent-workflows/nodes/llm-powered-workflows.md
  - learn/ai-agent-workflows/nodes/single-agent-systems.md
steps:
  - id: sequential-and-parallel
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "固定流程的兩大架構：循序與平行多代理人的運作機制與 Context 交換"
    purpose: "能說明 sequential 與 parallelization 都由程式碼固定箭頭，並比較兩者如何交換 context 與結果。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/19-sequential-agents.txt#L39-L106]]"
      - "[[sources/ai-agent-workflows/20261204/course/19-sequential-agents.txt#L132-L171]]"
      - "[[sources/ai-agent-workflows/20261204/course/19-sequential-agents.txt#L191-L240]]"
      - "[[sources/ai-agent-workflows/20261204/course/20-sequential-agents-workflow-example.txt#L38-L74]]"
      - "[[sources/ai-agent-workflows/20261204/course/20-sequential-agents-workflow-example.txt#L119-L158]]"
      - "[[sources/ai-agent-workflows/20261204/course/20-sequential-agents-workflow-example.txt#L199-L253]]"
      - "[[sources/ai-agent-workflows/20261204/course/21-multi-agent-parallelization.txt#L1-L84]]"
      - "[[sources/ai-agent-workflows/20261204/course/21-multi-agent-parallelization.txt#L172-L229]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSequentialMultiAgent.js#L1-L126]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSequentialMultiAgent.js#L127-L184]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerParallelMultiAgent.js#L1-L145]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerParallelMultiAgent.js#L146-L260]]"
  - id: supervisor
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Supervisor 模式：動態任務拆解、Context 隔離與高昂成本的權衡"
    purpose: "能說明 supervisor 如何動態拆解任務並委派子 agent，以及它換到的 context 與付出的成本。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/22-supervisor.txt#L1-L209]]"
      - "[[sources/ai-agent-workflows/20261204/course/22-supervisor.txt#L233-L281]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSupervisorMultiAgent.js#L1-L154]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerSupervisorMultiAgent.js#L155-L242]]"
  - id: dispatcher
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "Dispatcher 模式：用分類器分流專門 Agent 與錯誤路由的代價"
    purpose: "能用分類器把輸入分派到單一專門 agent，並說明錯誤路由為何難以回收。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/23-dispatcher.txt#L1-L38]]"
      - "[[sources/ai-agent-workflows/20261204/course/23-dispatcher.txt#L39-L116]]"
      - "[[sources/ai-agent-workflows/20261204/course/23-dispatcher.txt#L117-L157]]"
      - "[[sources/ai-agent-workflows/20261204/course/23-dispatcher.txt#L158-L189]]"
      - "[[sources/ai-agent-workflows/20261204/course/23-dispatcher.txt#L190-L256]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerDispatcherMultiAgent.js#L1-L153]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerDispatcherMultiAgent.js#L154-L262]]"
  - id: evaluator-optimizer
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "評估者與優化者架構：打造能自我修正且不卡死的回饋迴圈"
    purpose: "能設計生成者與評估者的回饋迴圈，並用外部訊號與停止條件避免無限迴圈。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/24-evaluator-optimizer.txt#L1-L46]]"
      - "[[sources/ai-agent-workflows/20261204/course/24-evaluator-optimizer.txt#L47-L120]]"
      - "[[sources/ai-agent-workflows/20261204/course/24-evaluator-optimizer.txt#L121-L168]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerEvaluatorOptimizerMultiAgent.js#L1-L161]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerEvaluatorOptimizerMultiAgent.js#L162-L261]]"
  - id: peer-to-peer-and-choice
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "誰畫箭頭？從 Peer-to-Peer 的除錯困境談多代理人架構選擇"
    purpose: "能說明 peer-to-peer 為何最難除錯，並用「誰畫箭頭」替需求選出最簡單可行的架構。"
    sources:
      - "[[sources/ai-agent-workflows/20261204/course/25-peer-to-peer.txt#L1-L89]]"
      - "[[sources/ai-agent-workflows/20261204/course/25-peer-to-peer.txt#L90-L136]]"
      - "[[sources/ai-agent-workflows/20261204/course/25-peer-to-peer.txt#L137-L208]]"
      - "[[sources/ai-agent-workflows/20261204/course/26-multi-agent-systems-summary.txt#L1-L87]]"
      - "[[sources/ai-agent-workflows/20261204/course/26-multi-agent-systems-summary.txt#L88-L151]]"
      - "[[sources/ai-agent-workflows/20261204/course/26-multi-agent-systems-summary.txt#L152-L205]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerPeerToPeerMultiAgent.js#L1-L166]]"
      - "[[sources/ai-agent-workflows/20261204/supplement/practical-ai-agents-code-exercise-main/multi-agent-systems/careerPeerToPeerMultiAgent.js#L167-L268]]"
created: 2026-12-04
updated: 2026-12-04
---

# 多個 Agent 分工：Multi-agent Systems

## Lesson

Multi-agent 把單一 agent 的重擔拆給多個各有模型、工具與 context 的 agent；workflow 的箭頭在這裡換成了 agent 與 agent 之間的交接。這個 node 走過 sequential、parallelization、supervisor、dispatcher、evaluator-optimizer 到 peer-to-peer，重點是誰決定下一個由誰接手，以及多一層協調換到什麼、賠掉什麼。

## Steps

1. [固定流程的兩大架構：循序與平行多代理人的運作機制與 Context 交換](multi-agent-systems/sequential-and-parallel.md)
2. [Supervisor 模式：動態任務拆解、Context 隔離與高昂成本的權衡](multi-agent-systems/supervisor.md)
3. [Dispatcher 模式：用分類器分流專門 Agent 與錯誤路由的代價](multi-agent-systems/dispatcher.md)
4. [評估者與優化者架構：打造能自我修正且不卡死的回饋迴圈](multi-agent-systems/evaluator-optimizer.md)
5. [誰畫箭頭？從 Peer-to-Peer 的除錯困境談多代理人架構選擇](multi-agent-systems/peer-to-peer-and-choice.md)
