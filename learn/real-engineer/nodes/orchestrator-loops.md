---
id: orchestrator-loops
title: "orchestrator 的 loop：改善、ratchet、rebase、慢查詢"
subject: real-engineer
tier: 7
order: 16
status: written
tone: gary-chen
goal: "能設計自己排程的 loop，用門檻與 label 控制節奏，讓失敗走回人手上。"
digests:
  - 091 Improve Codebase Architecture.en.md
  - 092 Improve Codebase Architecture Solution.en.md
  - 093 The Ratchet.en.md
  - 094 The Ratchet Solution.en.md
  - 095 The Morning Rebase.en.md
  - 096 The Morning Rebase Solution.en.md
  - 097 The Slow-Query Monitor.en.md
  - 098 The Slow-Query Monitor Solution.en.md
prerequisites:
  - learn/real-engineer/nodes/seams-and-adapters.md
  - learn/real-engineer/nodes/lint-mutation-and-data-sources.md
  - learn/real-engineer/nodes/choosing-infrastructure.md
steps:
  - id: improve-codebase-loop
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "設計 Codebase 架構改善 Loop：用標籤、門檻與人工審查控制自動化節奏"
    purpose: "能設計每日跑一次、用 label 與張數門檻防重複開票的 codebase 改善 loop，並決定人在哪一步接手。"
    sources:
      - "[[sources/real-engineer/20261116/course/091 Improve Codebase Architecture.en.txt#L1-L27]]"
      - "[[sources/real-engineer/20261116/course/092 Improve Codebase Architecture Solution.en.txt#L1-L71]]"
  - id: ratchet-loop
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "設計 Ratchet Loop：用兩桶 Lint 規則與 Merge 事件將代碼庫逐步升級至 Strict"
    purpose: "能設計 ratchet loop，用 merge 事件與兩桶 lint 規則把規則一格格升級到 strict。"
    sources:
      - "[[sources/real-engineer/20261116/course/093 The Ratchet.en.txt#L1-L19]]"
      - "[[sources/real-engineer/20261116/course/094 The Ratchet Solution.en.txt#L1-L55]]"
  - id: morning-rebase
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "設計 Auto Rebase 迴圈：從確定性腳本到 Agent 自動解衝突"
    purpose: "能設計 auto rebase loop：先確定性 rebase，失敗才叫 agent，修不了的 PR 標成 blocked 交回人手。"
    sources:
      - "[[sources/real-engineer/20261116/course/095 The Morning Rebase.en.txt#L1-L19]]"
      - "[[sources/real-engineer/20261116/course/096 The Morning Rebase Solution.en.txt#L1-L95]]"
  - id: slow-query-pull
    polish_tone_name: "Gary Chen"
    polish_tone: "gary-chen"
    polish_model: "google/gemini-3.8-flash"
    author: "google/gemini-3.8-flash"
    title: "慢查詢監控：用拉取佇列、分組與嚴重度門檻控制告警節奏"
    purpose: "能把高頻 alert 從 push 改成 pull queue，用分組 runner 與 severity 門檻控制節奏。"
    sources:
      - "[[sources/real-engineer/20261116/course/097 The Slow-Query Monitor.en.txt#L1-L25]]"
      - "[[sources/real-engineer/20261116/course/098 The Slow-Query Monitor Solution.en.txt#L1-L71]]"
created: 2026-11-16
updated: 2026-12-06
---

# orchestrator 的 loop：改善、ratchet、rebase、慢查詢

## Lesson

orchestrator 的真正價值是能自己排程：每天起一次 loop、依事件再 spawn 一台 runner，讓工廠從「你按一下它跑一次」變成「它自己找事做」。四個 loop 示範同一組設計肌肉——先做確定性的部分再叫 agent、用 label 與張數門檻避免重複開票、把 push 改成 pull 以奪回節奏，以及沒人接手時把失敗退回人手上。

## Steps

1. [設計 Codebase 架構改善 Loop：用標籤、門檻與人工審查控制自動化節奏](orchestrator-loops/improve-codebase-loop.md)
2. [設計 Ratchet Loop：用兩桶 Lint 規則與 Merge 事件將代碼庫逐步升級至 Strict](orchestrator-loops/ratchet-loop.md)
3. [設計 Auto Rebase 迴圈：從確定性腳本到 Agent 自動解衝突](orchestrator-loops/morning-rebase.md)
4. [慢查詢監控：用拉取佇列、分組與嚴重度門檻控制告警節奏](orchestrator-loops/slow-query-pull.md)
