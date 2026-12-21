---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.1.part.txt
source_type: text
source_lines: 1501
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course framing: major current research topics and the case for fundamentally low-latency, data-centric architectures (Maslow-style hierarchy of needs, genome sequencing, edge computing).
- Memory latency lags far behind DRAM capacity and bandwidth gains; latency is a performance bottleneck for in-memory databases, graph processing, analytics, and datacenter workloads; new DRAM types (DDR4, GDDR5, HBM, HMC, LPDDR) often increase latency even as they add parallelism.
- Experimental study of workload–DRAM interactions (Ghose et al., SIGMETRICS 2019): 115 applications across 9 modern DRAM types; key takeaways on bank parallelism, spatial locality, and low-power memory.
- Conventional latency-tolerance techniques (caching, prefetching, multithreading, out-of-order execution) and how runahead execution extends them; why each is passive or limited.
- Two root causes of long DRAM latency: a microarchitecture tuned for capacity/area, and one-size-fits-all worst-case timing specifications.
- DRAM chip organization: cells, sense amplifiers, bitlines, row decoders, subarrays, banks, shared buses; the ACTIVATE / READ-WRITE / PRECHARGE operation sequence.
- The long-bitline trade-off between die area and latency, and the Tiered-Latency DRAM (TL-DRAM) proposal that adds isolation transistors to get a fast near segment and a dense far segment.

# L2 detail

- `#L1-L116` — Title slide (Lecture 8: Memory Latency) and research framing: major current research topics (robust, energy-efficient, memory-centric, low-latency, intelligent architectures), "solving the hardest problems" motivation, Maslow-like hierarchy of needs (energy, robustness, speed), and the challenge/opportunity of fundamentally low-latency computing.
- `#L117-L211` — Further motivation for low latency: edge computing, real-time genome sequencing (MinION/SmidgION, the 2007 dream of minute-scale genome analysis and its memory bottleneck), and the properties of data-centric/memory-centric architectures (processing in and near memory, low-latency/low-energy access, low-cost high-capacity storage, intelligent controllers).
- `#L212-L304` — Memory latency as a fundamental tradeoff: review slide showing capacity/bandwidth improving much faster than latency, data from the DRAM Datasheet Survey, and literature showing latency lags behind; recommended reading.
- `#L305-L490` — Why DRAM latency matters: critical workloads (in-memory databases, graph/tree processing, analytics, datacenter) and the Ghose et al. SIGMETRICS 2019 study of workload–DRAM interactions, including the comparison of modern DRAM types against DDR3 (bank groups, 3D stacking, narrower rows, higher latency).
- `#L490-L607` — The need for lower access latency: new DRAM types raise latency to provide more banks and throughput, some workloads (OS routines, netperf, IOzone) cannot compensate; key takeaways and conclusion of the workload–DRAM study.
- `#L607-L678` — The memory latency problem, its growing severity with multi-core contention, and a retrospective of conventional latency-tolerance techniques (caching, prefetching, multithreading, out-of-order execution) with their limitations.
- `#L679-L842` — Runahead execution: example comparing perfect caches, a small OoO window, and runahead; effect in Sun ROCK; required/recommended readings; then the two major sources of latency inefficiency (DRAM not designed for latency; worst-case timing margins).
- `#L843-L1001` — Why DRAM latency is long (microarchitecture focused on capacity/area; one-size-fits-all specification), followed by a brief review of DRAM internals: chip/module goals, sense amplifier operation and two stable states, the DRAM cell capacitor (small, read-destructive), charge sharing with the sense amplifier, and the subarray.
- `#L1002-L1240` — DRAM hierarchy and operation: bank organization, multiple banks/chip with shared internal bus, ACTIVATE row → READ/WRITE column → PRECHARGE sequence, and the introduction of Tiered-Latency DRAM as an answer to the capacity-centered design.
- `#L1241-L1501` — Anatomy of subarray latency: channel/I/O vs. subarray latency, why long bitlines slow access and save area, the area-vs-latency trade-off curve, and TL-DRAM's isolation-transistor design (near/far segments), with tRC, power, and ~3% area-overhead results.
