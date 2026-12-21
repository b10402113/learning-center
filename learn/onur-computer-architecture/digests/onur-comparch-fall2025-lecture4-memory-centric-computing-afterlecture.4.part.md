---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.4.part.txt
source_type: text
source_lines: 1995
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- MegIS is the first in-storage processing system for end-to-end metagenomic analysis, co-designing host and SSD (task mapping, flow coordination, storage-aware algorithms, lightweight accelerators, FTL).
- MegIS evaluation shows large speedups and energy reductions over performance-optimized, accuracy-optimized, and PIM baselines with low area and power cost.
- DAMOV provides a methodology and benchmark suite to profile data-movement bottlenecks across 345 applications and classify six memory bottleneck classes.
- PIM adoption barriers involve applications, programmability, coherence/synchronization/virtual memory, runtime systems, and evaluation infrastructure.
- PEI exposes PIM operations as cache-coherent, virtually-addressed single-cache-block instructions and dynamically chooses host vs. PIM execution.
- Adoption-enabling works span GPU near-data processing (TOM), frameworks (DaPPA, SimplePIM), coherence (LazyPIM, CoNDA), synchronization (SynCron), and virtual memory.
- SimplePIM is a high-level PIM programming framework with iterators and collective communication, reducing code size and matching or beating hand-optimized UPMEM code.

# L2 detail

- `#L1-L13` — GenStore results wrap-up: speedup, energy reduction, and paper reference.
- `#L14-L144` — MegIS in-storage metagenomics: motivation, three analysis steps, and MegIS-enabled SSD overview.
- `#L145-L366` — MegIS hardware/software co-design: task partitioning, dataflow coordination, storage-aware algorithms, accelerators, and FTL specialization.
- `#L367-L702` — MegIS evaluation: methodology, speedup over software/PIM baselines, energy, accuracy/area/power, cost-efficiency, and summary.
- `#L703-L719` — MQSim SSD simulation framework reference.
- `#L720-L895` — Tools to decide what to execute where: DAMOV profiling methodology, workloads, and six memory-bottleneck classes.
- `#L896-L1013` — DAMOV paper, Ramulator 2.0, revisiting the computing stack, and PIM review references.
- `#L1014-L1196` — PIM landscape, adoption challenges/barriers, and PEI (PIM-enabled instructions) ideas.
- `#L1197-L1617` — PEI microarchitecture, evaluation on data-intensive workloads, and advantages/disadvantages.
- `#L1618-L1827` — Adoption work: TOM for GPU PIM, frameworks, DAMOV, coherence (LazyPIM/CoNDA), sync, virtual memory, Ramulator, and PIM tooling challenges.
- `#L1828-L1995` — SimplePIM executive summary, programming framework interfaces, general code optimizations, and productivity improvement examples/LoC results.
