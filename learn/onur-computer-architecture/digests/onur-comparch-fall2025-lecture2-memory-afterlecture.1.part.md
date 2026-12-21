---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.1.part.txt
source_type: text
source_lines: 1498
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Opens Lecture 2 (Memory Systems: Challenges & Opportunities) by explaining why computer architecture matters: enabling better, robust, sustainable, high-performance, personalized computing through the expanded transformation hierarchy.
- Argues the expanded view of architecture (problem → algorithm → program → system software → ISA → microarchitecture → logic → devices → electrons) is needed for co-design across layers, and frames the current paradigm shift in industry.
- Shows that modern systems are bottlenecked by data storage and movement, with main memory critical across servers, mobile, embedded, desktops, FPGAs, GPUs, and accelerators.
- Uses data-intensive workloads (in-memory databases, graph processing, analytics, Chrome, TensorFlow Mobile, genomics/read mapping) to demonstrate that memory is the performance bottleneck.
- Quantifies the memory gap: core count doubles faster than DRAM capacity, bandwidth per core lags, and DRAM latency has barely improved while capacity grew.
- Surveys modern memory hierarchies (caches, HBM/stacked DRAM, AMD 3D V-Cache, Apple M1 Ultra) to show most of a platform is dedicated to storing and moving data.
- Turns to the energy perspective: off-chip memory hierarchy accounts for ~40–50% of energy, DRAM >40% of power, and a memory access costs up to ~6400× a simple integer add; mobile and ML workloads spend >60–90% of energy on data movement.
- Concludes with the need for a paradigm shift toward data-centric computing and processing-in-memory (PIM), then introduces the fourth major trend: DRAM technology scaling is ending, which threatens capacity, energy, and robustness.

# L2 detail

- `#L1-L22` — Title slide and section divider for Lecture 2 on memory systems challenges and opportunities.
- `#L23-L113` — Why study computer architecture: future platform goals (robust, sustainable, high performance, personalized/private), the transformation hierarchy, and how architecture enables new applications and solutions.
- `#L114-L236` — Computer Architecture Today: industry paradigm shift, difficult problems (power, scaling, memory bottleneck, reliability, security), expanded-view diagram with pressures from top and bottom, and the co-design axiom.
- `#L237-L300` — Historical opportunities at the bottom/top, the "plenty of room" argument, and the course's framing around questioning limits and advocating principled approaches.
- `#L301-L399` — Increasingly demanding applications and the key realization that modern systems are bottlenecked by data storage and movement; memory across processors, FPGAs, GPUs, and accelerators.
- `#L400-L520` — Importance of main memory from performance, energy, and robustness perspectives; data-intensive workloads (AI/ML, genomics); memory demand growing by orders of magnitude.
- `#L521-L720` — Memory as performance bottleneck across workload classes (databases, graph processing, analytics, datacenter, Chrome, TensorFlow Mobile, video codecs) and genome analysis (short-read mapping, sequencing, alignment); Oxford Nanopore sequencing.
- `#L721-L832` — State of the main memory system and major trends: capacity/bandwidth/QoS demand, energy/power, DRAM scaling ending; memory capacity gap (core count vs DIMM capacity) and DRAM capacity/bandwidth/latency trends.
- `#L833-L987` — Repeated "memory is critical for performance" evidence, "It's the Memory, Stupid!", runahead execution (Mutlu et al., HPCA 2003) as a performance-perspective example, and Google datacenter workload profiling.
- `#L988-L1152` — Memory in a modern system: AMD Barcelona layout, Pentium Pro, Pentium 4, and deeper/larger cache hierarchies (Apple M1, Ryzen 5000, POWER10, Nvidia Ampere, AMD 3D V-Cache, Apple M1 Ultra, Cerebras).
- `#L1153-L1285` — Energy perspective: off-chip memory energy share, DRAM periodic refresh power, data movement vs computation energy (Dally), 32-bit operation energy breakdown showing 6400× gap for a DRAM access.
- `#L1286-L1375` — Energy waste in mobile devices (62.7% on data movement) and edge ML models (>90% on memory/interconnect), with per-workload energy breakdowns.
- `#L1376-L1466` — "We do not want to move data": paradigm shift toward minimal data movement, computing where data resides, processing inside memory/storage, and the many open design questions.
- `#L1467-L1498` — Major trend IV: DRAM technology scaling ending, benefits that scaling provided, and the opening citation to "Memory Scaling: A Systems Architecture Perspective" (IMW 2013).
