---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.2.part.txt
source_type: text
source_lines: 1899
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes Memory Channel Partitioning (MCP): separate applications by memory intensity and by row-buffer locality, classify/partition/assign channels per interval, and combine with scheduling in IMPS; hardware cost and performance vs. FRFCFS/ATLAS/TCM.
- Source Throttling (FST, ASPLOS 2010): manage interference at cores rather than shared resources by estimating unfairness/slowdowns and dynamically throttling MSHR quotas and request injection rates; system-software-configurable fairness targets and pros/cons.
- Brief pointers to related throttling, app-to-core mapping, A-DRM, and fair SSD controller work.
- Fair SSD controllers (FLIN, ISCA 2018): NVMe bypasses OS fairness mechanisms; identifies four sources of unfairness in SSDs (I/O intensity, access patterns, read/write ratio, garbage collection) and resolves them with a three-stage firmware I/O scheduler.
- FLIN's stages: fairness-aware queue insertion, priority-aware queue arbitration, and wait-balancing transaction selection; reported 70% fairness and 47% performance improvements.
- Course summary: fundamental interference-control techniques, smart vs. dumb resource approaches, combined techniques being most powerful, topics not covered, and future directions.
- Backup slides: SMS (Staged Memory Scheduling) three-stage decomposition for scalable heterogeneous CPU-GPU scheduling; DASH deadline-aware scheduler with distributed priority for accelerators and CPU-intensity-aware ordering; start of predictable-performance backup material.

# L2 detail

- `#L1-L313` — MCP key principles (separate low/high memory intensity, separate row-buffer locality), key insights, MCP hardware/software mechanism, interval-based operation, IMPS integration, hardware cost, performance results, bad partitioning example
- `#L314-L371` — Combining multiple interference-control techniques, MCP/IMPS pros and cons, and paper citation
- `#L372-L706` — Fairness via Source Throttling (FST): key idea, runtime unfairness evaluation and dynamic request throttling, MSHR quota and injection rate table, system software fairness objectives, takeaways, advantages/disadvantages, related throttling papers, app-to-core mapping, A-DRM, FLIN citation
- `#L707-L1249` — Fair SSD controllers and FLIN: NVMe host-interface protocols eliminating OS fairness, tpcc/tpce unfairness example, MQSim interference study, four unfairness sources (I/O intensity, access patterns, read/write ratio, garbage collection), FLIN goals and three-stage scheduler, fairness and performance evaluation, paper citation
- `#L1250-L1359` — Lecture summary: fundamental interference-control techniques, memory QoS approaches and techniques, memory interference and QoS conclusions, topics not covered, future directions
- `#L1360-L1899` — Backup slides: title slide, heterogeneous system scheduling, SMS executive summary and staged memory controller diagram, SMS complexity and performance, DASH exec summary/goals/key observations/policy, predictable performance reading pointers and goal
