---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.1.part.txt
source_type: text
source_lines: 1928
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course framing: QoS in shared memory is a safety and security concern; recall the smart-resource vs. dumb-resource approaches and four fundamental interference-control techniques (scheduling, data mapping, source throttling, thread scheduling).
- Reviews STFM, PAR-BS, and ATLAS memory schedulers; ATLAS prioritizes the thread with least attained service, boosting throughput but starving intensive threads and hurting fairness.
- Thread Cluster Memory Scheduling (TCM): groups threads by MPKI into non-intensive and intensive clusters, prioritizes the non-intensive cluster for throughput, shuffles priorities in the intensive cluster with "niceness" awareness for fairness, and quantifies storage cost (<4kbits).
- The Blacklisting Memory Scheduler (BLISS): replaces full application ranking with two-group classification, deprioritizes applications serving long runs of consecutive requests, and clears the blacklist periodically to achieve high performance, fairness, and simplicity.
- Parallel (multithreaded) application interference: critical sections, barriers, and pipeline stages define "limiter threads"; PAMS estimates and prioritizes limiter-thread requests, with bottleneck identification work (Joao+ ASPLOS 2012) following.
- Motivation for heterogeneous SoC scheduling: CPUs, GPUs, HWAs, and DMA share memory; introduces SMS, DASH, CPU-IO interference (DDMA), and predictable-performance readings (FST, MISE, ASM, DASH).
- Begins the "other QoS approaches" survey with Memory Channel Partitioning (MCP, MICRO 2011): map data of badly interfering applications to different channels to eliminate interference.
- Each scheduler subsection includes the original paper citation and the pros/cons of the technique.

# L2 detail

- `#L1-L62` — Lecture title, Maslow's hierarchy analogy for QoS, and recall of QoS-aware memory design approaches and the four fundamental interference-control techniques
- `#L63-L269` — STFM, PAR-BS, and ATLAS memory scheduler citations; ATLAS summary (least attained service), 24-core and 4-MC throughput results, pros/cons and paper notes
- `#L270-L931` — TCM (Thread Cluster Memory Scheduling): throughput vs. fairness bias of prior schedulers, clustering by MPKI, priority between clusters, non-intensive vs. intensive cluster policies, niceness and asymmetric shuffling, quantum operation, scheduling algorithm, implementation cost, evaluation, fairness-throughput tradeoff, OS support, conclusion, pros/cons, paper citations
- `#L932-L1271` — Blacklisting Memory Scheduler (BLISS): application-aware ranking overhead motivation, "group rather than rank" and consecutive-request observations, blacklisting mechanism, performance/fairness/complexity comparison vs. FRFCFS, PAR-BS, ATLAS, TCM, paper citations
- `#L1272-L1532` — Handling interference in multithreaded applications: critical sections, barriers, pipelined stages, limiter-thread identification, PAMS prioritization, pros/cons, bottleneck identification and utility-based acceleration citations
- `#L1533-L1758` — Memory scheduling for heterogeneous systems: SoC agent mix, SMS, DASH, CPU-IO interference (DDMA) citations, predictable performance motivation, and related readings (FST, MISE, ASM, DASH, DDMA)
- `#L1759-L1928` — Other QoS approaches: recall of interference-control techniques, Memory Channel Partitioning (MCP) motivation, multi-channel observation, conventional page mapping causing interference, channel partitioning concept, and MCP goal/basic idea
