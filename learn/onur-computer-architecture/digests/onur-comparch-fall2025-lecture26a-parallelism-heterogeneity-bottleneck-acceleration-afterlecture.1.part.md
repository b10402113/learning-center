---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.1.part.txt
source_type: text
source_lines: 1562
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Wraps up instruction prefetching: sequential next-N-line and SN4L prefetchers track usefulness of prefetched instruction blocks.
- Later instruction prefetchers (entangling, FDIP) anticipate branches; FDIP runs a branch-predictor-driven fetch engine ahead of execution through a Fetch Target Queue (FTQ), and is deployed in commercial CPUs.
- Recommends further prefetching lectures and pitches SAFARI research opportunities, projects, and alumni.
- Introduces parallelism and heterogeneity: asymmetry equals specialization, because workloads/phases and design metrics vary and one-size-fits-all symmetric designs are suboptimal.
- Reviews prior asymmetric designs: CRAY-1 scalar/vector, hybrid DRAM+PCM, thread-cluster memory scheduling, RAIDR, Tiered-Latency DRAM, Tilera heterogeneous networks.
- Defines asymmetry's benefits (multi-metric optimization, adaptation, special-purpose gains) and costs (design/verification complexity, scheduling, switching).
- Frames three future-system problems (memory, efficiency/scalability, predictability) and shows growing heterogeneity in modern SoCs (Apple M1, Intel Alder Lake).
- Motivating parallelism caveats with Amdahl's Law and serialized sections (critical sections, barriers, limiter stages), using MySQL as an example, and contrasts large vs small cores and IBM POWER4.

# L2 detail

- `#L1-L9` — Lecture 26a title and date.
- `#L10-L29` — Instruction prefetching concept and how it differs from data prefetching.
- `#L30-L59` — Next sequential instruction prefetcher and IBM System/360 Model 91 history.
- `#L60-L84` — Selective Next-4-Line (SN4L) prefetcher with metadata and tradeoffs.
- `#L85-L108` — Entangling instruction prefetcher: correlate misses with earlier accesses, trigger earlier.
- `#L109-L157` — Fetch Directed Instruction Prefetching (FDIP) key observation and idea.
- `#L158-L220` — FDIP decoupled fetch, Fetch Target Queue, and MICRO 1999 Test of Time award.
- `#L221-L301` — Commercial FDIP implementations (IBM, AMD, ARM, Samsung) and comparison to dedicated prefetchers.
- `#L302-L381` — Recommended prefetching lecture recordings and links.
- `#L382-L629` — SAFARI research group pitch, mission, newsletters, alumni, and research opportunities.
- `#L630-L675` — Parallelism and heterogeneity agenda and key readings.
- `#L676-L705` — Heterogeneity/asymmetry as specialization and its general system-design meaning.
- `#L706-L760` — Why asymmetry: workload/phase diversity and multiple design metrics.
- `#L761-L835` — Symmetric one-size-fits-all vs asymmetric customization diagram.
- `#L836-L882` — Prior asymmetric examples and the CRAY-1 scalar/vector design.
- `#L883-L942` — Hybrid DRAM/PCM memories, throughput vs fairness, thread-cluster memory scheduling overview.
- `#L943-L1013` — Thread Cluster Memory Scheduling mechanism (clusters, priorities, shuffled ranking).
- `#L1014-L1020` — RAIDR heterogeneous DRAM retention times.
- `#L1021-L1084` — Tiered-Latency DRAM: area vs latency tradeoff and isolation-transistor proposal.
- `#L1085-L1122` — Heterogeneous interconnect networks in Tilera.
- `#L1123-L1141` — Heterogeneity examples from life.
- `#L1142-L1193` — General-purpose vs special-purpose, asymmetry pros/cons, CPU-GPU heterogeneity.
- `#L1194-L1264` — Three key problems in future systems and commercial asymmetric designs.
- `#L1265-L1313` — Heterogeneity in modern SoCs (Apple M1, Intel Alder Lake, heterogeneous agents/memories).
- `#L1314-L1368` — Many cores on chip: expected linear speedup vs what we actually get.
- `#L1369-L1426` — Amdahl's Law and causes of serialized code sections.
- `#L1427-L1472` — MySQL example showing critical-section serialization limits speedup.
- `#L1473-L1531` — Conflicting demands: large core for serial parts vs many small cores for parallel parts; large vs small core traits.
- `#L1532-L1562` — Grochowski large-vs-small core reference and IBM POWER4 symmetric large-core example.
