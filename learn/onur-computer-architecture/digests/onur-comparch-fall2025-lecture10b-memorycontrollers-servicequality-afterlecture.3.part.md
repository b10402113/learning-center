---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.3.part.txt
source_type: text
source_lines: 1467
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Concludes ATLAS: consistently highest throughput across core counts and memory controllers, low complexity, but unfair to low/medium-ranked threads.
- Introduces Thread Cluster Memory Scheduling (TCM): previous schedulers are biased toward either throughput or fairness; TCM groups threads into non-intensive and intensive clusters and applies different policies.
- Explains TCM clustering by MPKI and memory-bandwidth threshold, prioritizing the non-intensive cluster for throughput, ranking non-intensive threads by MPKI, and shuffling intensive-cluster priorities for fairness.
- Analyzes why random-access vs streaming threads differ (bank-level parallelism vs row-buffer locality), defines niceness, and details TCM's quantum-based operation, scheduling algorithm, storage cost and results.
- Presents the Blacklisting Memory Scheduler (BLISS): grouping applications into vulnerable vs interference-causing rather than fully ranking, blacklisting applications with many consecutive requests, achieving high performance/fairness at much lower area and critical-path latency.
- Covers Parallel Application Memory Scheduling (PAMS) for multithreaded applications: critical sections, barriers, pipeline stages, limiter-thread identification and prioritizing limiter threads.
- Discusses heterogeneous SoC memory scheduling (CPUs, GPUs, HWAs, DMA), staged memory scheduling and DASH as references, then begins the predictable-performance section.

# L2 detail

- `#L1-L52` — ATLAS throughput continuation across core counts and memory controllers; ATLAS pros/cons.
- `#L53-L88` — ATLAS reference and TCM paper introduction.
- `#L89-L157` — Why previous scheduling algorithms are biased: throughput-vs-fairness scatter plot across workloads.
- `#L158-L262` — Throughput-biased vs fairness-biased approaches, achieving both, and TCM grouping into non-intensive and intensive clusters.
- `#L263-L299` — TCM clustering: sorting threads by MPKI and splitting by memory-bandwidth usage threshold.
- `#L300-L331` — TCM prioritization between clusters: non-intensive cluster gets higher priority for throughput without hurting fairness.
- `#L332-L390` — TCM non-intensive cluster: prioritize threads by MPKI to maximize progress potential.
- `#L391-L436` — TCM intensive cluster: periodic priority shuffling, with the two-thread random-vs-streaming case study showing unequal slowdowns.
- `#L437-L469` — Why threads differ: random-access threads have high bank-level parallelism but are vulnerable; streaming threads have high row-buffer locality.
- `#L470-L583` — Niceness metric, quantum-based monitoring/operation, TCM scheduling algorithm, implementation cost and summary of prior work.
- `#L584-L743` — TCM throughput/fairness results, fairness-throughput trade-off, OS support, conclusion, pros/cons and references.
- `#L744-L1047` — Blacklisting Memory Scheduler (BLISS): full-ranking overhead, grouping vs ranking, blacklisting consecutive-request applications, performance/fairness/simplicity and complexity results.
- `#L1048-L1086` — More BLISS references (ICCD 2014 and TPDS 2016 versions).
- `#L1087-L1339` — Parallel application memory scheduling (PAMS): multithreaded application behavior, critical sections, barriers, pipelined stages, limiter-thread estimation and scheduling, pros/cons and related bottleneck work.
- `#L1340-L1439` — Heterogeneous SoC architectures, Apple M1 example, lecture links, staged memory scheduling and DASH references, and CPU-IO interference.
- `#L1440-L1467` — Transition to predictable performance and strong memory service guarantees (continues in part 4).
