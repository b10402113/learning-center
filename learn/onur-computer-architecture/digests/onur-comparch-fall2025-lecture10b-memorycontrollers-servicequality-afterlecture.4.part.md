---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.4.part.txt
source_type: text
source_lines: 1715
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Connects heterogeneous-agent interference to the need for predictable performance and lists related readings (source throttling, MISE, ASM, DASH, decoupled DMA).
- Reviews the four fundamental interference-control techniques and surveys non-scheduling QoS approaches: memory channel partitioning (MCP) and source throttling (FST), plus application-to-core mapping and architecture-aware DRM.
- Explains Memory Channel Partitioning (MCP): separating low/high memory-intensity and row-buffer locality applications across channels; integrates with scheduling as IMPS, with low hardware cost and performance gains.
- Explains Fairness via Source Throttling (FST): estimating application slowdowns and throttling core request injection rates and MSHR quotas to enforce fairness targets; reviews pros/cons and extensions (HAT, network congestion).
- Summarizes the memory-QoS lesson: smart vs dumb resources, all four techniques work, combined approaches are strongest.
- Backup slides detail Staged Memory Scheduling (SMS) for heterogeneous CPU-GPU systems: batch formation, batch scheduler and DRAM command scheduler stages for scalability and lower area/power.
- Backup slides detail DASH deadline-aware memory scheduling for CPUs and hardware accelerators, prioritizing accelerators based on progress/deadline and CPU memory-intensity.
- Ends with the strong memory service guarantees framing and predictable-performance readings.

# L2 detail

- `#L1-L13` — Continuation of heterogeneous system diagram and predictable-performance question.
- `#L14-L98` — Predictable performance lecture links, readings (FST, MISE, ASM, DASH, decoupled DMA) and source-throttling/fairness references.
- `#L99-L155` — Other QoS approaches: recall of four interference-control techniques and lecture links.
- `#L156-L250` — Memory channel partitioning introduction: multiple channels, conventional mapping problem, partitioning channels between applications, overview and mechanism.
- `#L251-L342` — MCP key principles: separate applications by memory intensity.
- `#L343-L476` — MCP key insights: separate by row-buffer locality; mechanism, interval-based operation and profiling observations.
- `#L477-L537` — MCP mechanism steps, interval operation, observations, IMPS integration and hardware cost.
- `#L538-L643` — MCP performance results, bad partition example, combining techniques, pros/cons and references.
- `#L644-L718` — Source throttling introduction and Fairness via Source Throttling (FST) key idea.
- `#L719-L837` — FST interval operation, runtime unfairness evaluation, dynamic request throttling levels (MSHR quota and injection rate).
- `#L838-L949` — FST system-software fairness objectives, results/takeaways, advantages/disadvantages and more source-throttling references (HAT, on-chip networks).
- `#L950-L978` — Application-to-core mapping and architecture-aware DRM references.
- `#L979-L1103` — Summary slides (four techniques, approaches vs techniques, interference/QoS lessons, future work), end title and backup divider.
- `#L1104-L1151` — Backup: heterogeneous system scheduling lectures and SMS introduction.
- `#L1152-L1298` — SMS executive summary, three stages (batch formation, batch scheduler, DRAM command scheduler) and how they fit together.
- `#L1299-L1415` — SMS complexity/area/power reductions and system performance across GPU weights.
- `#L1416-L1428` — More SMS references.
- `#L1429-L1562` — DASH memory scheduler: SoC CPU/HWA interference, executive summary, observations on distributing priority, accelerator deadlines and CPU memory intensity, results and scheduling policy.
- `#L1563-L1595` — More DASH references.
- `#L1596-L1673` — Predictable performance framing and strong memory service guarantees goal/approach.
- `#L1674-L1715` — Predictable performance readings I-III (FST, MISE, ASM), continuing into part 5.
