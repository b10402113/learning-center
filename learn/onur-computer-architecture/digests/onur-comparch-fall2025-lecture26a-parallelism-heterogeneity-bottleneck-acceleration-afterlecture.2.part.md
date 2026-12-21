---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture26a-parallelism-heterogeneity-bottleneck-acceleration-afterlecture.2.part.txt
source_type: text
source_lines: 1829
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Contrasts large-core (IBM POWER5) and small-core (Sun Niagara) chips and frames the area/performance conflict between serial and parallel phases.
- Introduces Asymmetric Chip Multiprocessor (ACMP): one large core plus many small cores; shows tile-large vs tile-small vs ACMP area accounting and a modified Amdahl's Law with L large and S small cores.
- Extends the argument from serial bottlenecks to parallel bottlenecks: contended critical sections, barriers, and limiter stages.
- Presents Accelerated Critical Sections (ACS): hardware/software ships critical sections to the large core via CSCALL/CSDONE and a Critical Section Request Buffer, with SEL counters to avoid false serialization.
- Analyzes ACS tradeoffs (faster critical sections, lock/shared-data locality vs fewer parallel threads, transfer overhead, private data misses) and equal-area simulation results (34% faster than SCMP, 23% than ACMP).
- Generalizes to Bottleneck Identification and Scheduling (BIS): dynamically identify code segments causing the most thread waiting and accelerate them on large cores.
- Explains BIS software instrumentation (BottleneckCall/BottleneckWait/BottleneckReturn for critical sections, barriers, pipeline stages) and hardware structures (Bottleneck Table, thread waiting cycles).
- Ends mid-explanation of BIS acceleration mechanism and Bottleneck Table tracking.

# L2 detail

- `#L1-L23` — IBM POWER5 and Sun Niagara (UltraSPARC T1) core examples, including Niagara's 4-way multithreaded in-order core.
- `#L24-L60` — Remember the demands: large vs small cores; performance/parallelism assumptions for area/performance comparison.
- `#L61-L142` — Tile-Large, Tile-Small, and "best of both worlds" motivation for asymmetric cores.
- `#L143-L282` — Asymmetric Chip Multiprocessor (ACMP) design: one large core plus many small cores.
- `#L283-L328` — Accelerating serial bottlenecks by executing single-threaded phases on the large core.
- `#L329-L440` — ACMP area/performance comparison table and modified Amdahl's Law for asymmetric multiprocessors.
- `#L441-L493` — Caveats of parallelism revisited and accelerating parallel bottlenecks (contended critical sections, slow stages).
- `#L494-L582` — Agenda, readings, and recall of Amdahl's Law and the bottleneck-acceleration idea.
- `#L583-L719` — Contention for critical sections and their impact on scalability (MySQL example).
- `#L720-L771` — A case for asymmetry: why programmers cannot easily shorten serialized code.
- `#L772-L852` — Accelerated Critical Sections (ACS) mechanism: CSCALL request, CSRB, CSDONE response, remote execution.
- `#L853-L889` — False serialization and Selective Acceleration of Critical Sections (SEL) with saturating counters.
- `#L890-L987` — ACS performance tradeoffs: faster critical sections and lock locality vs reduced parallel throughput and private-data misses.
- `#L988-L1140` — ACS comparison points (SCMP, ACMP, ACS) and execution diagrams.
- `#L1141-L1172` — ACS simulation methodology: workloads, core configurations, memory hierarchy.
- `#L1173-L1457` — ACS performance results across 12 workloads (coarse/fine-grain locks, equal-area speedups).
- `#L1458-L1512` — ACS summary and citation; transition to generalizing the idea to all bottlenecks.
- `#L1513-L1571` — Bottlenecks in multithreaded applications (definition, examples) and how limiting bottlenecks change over time.
- `#L1572-L1611` — BIS key insight and software/hardware cooperation interface.
- `#L1612-L1684` — BIS code modifications for critical sections, barriers, and pipeline stages.
- `#L1685-L1738` — BIS hardware overview and ways to accelerate bottlenecks.
- `#L1739-L1829` — BIS determination of thread waiting cycles per bottleneck and remote bottleneck acceleration.
