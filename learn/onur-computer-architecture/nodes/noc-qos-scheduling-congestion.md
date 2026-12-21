---
id: noc-qos-scheduling-congestion
title: "NoC 的 QoS、排程與壅塞控制"
subject: onur-computer-architecture
tier: 5
order: 20
status: draft
goal: "用 Aergia slack、Kilo-NoC 拓撲感知 QoS 與 HAT 節流解釋 NoC 排程與壅塞。"
digests:
  - "onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.3.part.md"
  - "onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.4.part.md"
  - "onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.5.part.md"
prerequisites: 
  - learn/onur-computer-architecture/nodes/on-chip-network-bufferless-routers.md
steps: []
created: 2026-12-21
updated: 2026-12-21
---

# NoC 的 QoS、排程與壅塞控制

## Lesson

從應用感知封包排程切入，解釋以 slack 為基礎的 Aergia 如何優先處理會造成 stall 的封包。再介紹 Kilo-NoC 的拓撲感知 QoS 與 HAT 的異質應用節流，展示晶片內互連如何同時處理效能、公平性與壅塞。

## Steps

<!-- /nodes fills this ordered list — one link per step entry. -->
