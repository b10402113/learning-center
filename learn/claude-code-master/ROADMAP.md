---
subject: claude-code-master
status: draft
path: course-order
created: 2026-12-03
---

# ROADMAP — claude-code-master

## Goal

用 Claude Code 把自己的工作區養成一套個人 agentic OS：能解釋 model / harness / context 三者在做什麼，並用 ARMS（Apps、Routines、Memory、Skills）四層把日常重複的工作交給 agent 自動跑。

## Learning path

**course-order** — 照課程自己的 Volume A→G 順序走，depth-first。

角度：不重排、不跳段，先把「agent = 模型 + harness + 你的 context」與 ARMS 心智模型立起來，再依課程安排的 Skills → Memory → Routines → Apps 逐層深入，最後走進品味設計、Agentic OS v2 與第二大腦。每一冊都完整吃過，才會遇到下一個問題。

優化的是**完整跑一遍的保真度**：每個模組都出現在課程原本的位置，學到的順序就是作者設計的依賴順序。分層往外擴：Tier 1 把引擎與工作區準備好，Tier 2 建起四層裡最基礎的兩個（技能、記憶），Tier 3 補上自動化、工具連接與實作，Tier 4 把四層各推上 v2 進階，Tier 5 整合成第二大腦。

適合：想完整、按部就班吃完整套 masterclass，並且最終要親手搭出自己 agentic OS 的人。

## How to use

Read the nodes in order. Each node is a Markdown container whose `steps` array sets the teaching order. Run `/nodes <subject>/<node-id>` to confirm a node and write its steps.

## Nodes

### Tier 1 — 心智模型與設定

1. **[作業系統思維與設定基礎](nodes/os-mindset-and-setup.md)**
   - Goal: 用 model / harness / context 與 ARMS 解釋 agentic OS，並完成 Claude Code 的安裝、介面與 workspace 設定。

### Tier 2 — 四層能力起點

2. **[技能（Skills）](nodes/skills.md)**
   - Goal: 把重複的指令與知識存成可重用的 recipe card，並安全安裝、盤點與管理技能。
3. **[記憶（Memory）](nodes/memory.md)**
   - Goal: 用 CLAUDE.md 與 MEMORY.md 分層管理長期記憶，控制 context 成本。

### Tier 3 — 自動化、連接與實作

4. **[例行任務（Routines）](nodes/routines.md)**
   - Goal: 用 local / cloud / deterministic routines 讓 Claude 按時自己工作。
5. **[應用與連接（Apps）](nodes/apps.md)**
   - Goal: 用 MCP、API、CLI 把外部工具接進 Claude Code，並自建需要的連接。
6. **[品味與設計（Craft 框架）](nodes/taste-and-design.md)**
   - Goal: 用 Craft 框架把網頁從設計、接後端、自我測試做到部署，產出有品味的成品。

### Tier 4 — Agentic OS 進階

7. **[Agentic OS：三個新等級](nodes/agentic-os-v2.md)**
   - Goal: 用 v2 的三個新等級，把 Skills、Routines、Memory、Apps 各推向進階。

### Tier 5 — 整合

8. **[第二大腦系統](nodes/second-brain.md)**
   - Goal: 把 ARMS 四層整合成可檢索、成本更低的第二大腦。

## Status

- [x] Roadmap confirmed
- [ ] Node step lists written
- [ ] Articles written
