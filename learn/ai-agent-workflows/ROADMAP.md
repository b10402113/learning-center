---
subject: ai-agent-workflows
status: draft
path: concept-first
created: 2026-12-04
---

# ROADMAP — ai-agent-workflows

## Goal

從「盒子與箭頭」的心智模型出發，依序學會 agent 的能力、知識與思考，再到 workflow、single-agent、multi-agent 的控制權取捨，最後能用 context／reliability／cost 計分板量測並選出最簡單可行的架構。

## Learning path

**Concept-first。** 先建立詞彙與計分板（誰畫箭頭、agent 是什麼），再補齊 agent 的三層積木（能做什麼、知道什麼、怎麼想），之後才進到由開發者畫箭頭的 workflow，接著把箭頭交給模型的 single-agent，最後是協調多個 agent 的 multi-agent 與上線前的 evaluations。每個拓撲都回到同一張 context／reliability／cost 計分板比較，並以職涯顧問產品貫穿範例。

## How to use

Read the nodes in order. Each node is a Markdown container whose `steps` array sets the teaching order. Run `/nodes <subject>/<node-id>` to confirm a node and write its steps.

## Nodes

### Tier 1 — 心智模型

1. **[盒子與箭頭：Agent、LLM 與計分板](nodes/boxes-and-arrows.md)**
   - Goal: 用「盒子與箭頭」說明 agent、LLM、workflow 的差別，並用 context／reliability／cost 計分板比較各層系統。

### Tier 2 — Agent 的積木

2. **[Agent 能做什麼：Tools、MCP 與 Skills](nodes/what-an-agent-can-do.md)**
   - Goal: 說明工具、MCP 與 skill 各自解決什麼問題，並設計模型看得懂、選得對的工具介面。
3. **[Agent 知道什麼：RAG、Context 與 Memory](nodes/what-an-agent-knows.md)**
   - Goal: 說明 RAG、context 壓縮與三種記憶如何決定 agent 每一輪能看到什麼。

### Tier 3 — 開發者畫箭頭

4. **[開發者畫箭頭：LLM-powered Workflow](nodes/llm-powered-workflows.md)**
   - Goal: 用 prompt chaining、routing、parallelization、evaluator-optimizer 等由程式碼固定箭頭的 workflow 組出可測試的流程。

### Tier 4 — 模型接手迴圈

5. **[模型接手迴圈：Single-agent Systems](nodes/single-agent-systems.md)**
   - Goal: 說明 single-agent 的迴圈、停止條件，並比較 ReAct、plan-and-execute、reflexion、CodeAct 的取捨。

### Tier 5 — 協調、量測與取捨

6. **[多個 Agent 分工：Multi-agent Systems](nodes/multi-agent-systems.md)**
   - Goal: 說明 sequential、supervisor、dispatcher、peer-to-peer 等協調方式，以及多個 agent 如何交換 context 與結果。
7. **[量測與取捨：Evaluations 與系統選型](nodes/evaluations-and-selection.md)**
   - Goal: 用 evals、pass@k／pass^k 與計分板量測系統，並選出最簡單可行、值得上線的架構。

## Status

- [ ] Roadmap confirmed
- [ ] Node step lists written
- [ ] Articles written
