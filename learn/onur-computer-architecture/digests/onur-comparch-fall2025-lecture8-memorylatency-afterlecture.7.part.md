---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.7.part.txt
source_type: text
source_lines: 1337
part: 7
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Explains the motivation for a runtime-accessible hardware PUF (challenge-response authentication, detecting swapped components) and why DRAM is a promising substrate, while existing DRAM PUFs are slow and degrade at low temperature.
- Presents the DRAM Latency PUF: latency failure probability stems from random manufacturing process variation, and failure patterns are repeatable and unique per device, so cells with high failure probability under reduced tRCD form a PUF response.
- Shows the DRAM Latency PUF evaluates in a constant 88.2 ms across temperatures, and is 102x/860x faster on average than previous retention PUFs at the same 64KiB overhead.
- Summarizes ChargeCache: row-level temporal locality means recently accessed rows are likely accessed again, so the memory controller tracks recent rows and applies lower tRCD/tRAS on hits, with small area/power overhead and meaningful performance/energy gains.
- Details ChargeCache evaluation on single-core, eight-core, and multi-core workloads, plus DRAM energy reduction, followed by pointers to partial-restoration work.
- Introduces the VAMPIRE DRAM power characterization: SoftMC-based measurement of 50 DDR3L modules (200 chips across three vendors), showing power varies widely from datasheet IDD values, depends on data values, and varies structurally across banks/rows.

# L2 detail

- `#L1-L39` — PUF motivation: system component authentication, PUF response and challenge-response protocol, need for a fast runtime-accessible PUF with minimal interference, DRAM ubiquity and the slowness of current DRAM PUFs.
- `#L40-L129` — Characterization of 223 LPDDR4 devices: latency failure probability from random process variation, failure patterns repeatable and unique; DRAM Latency PUF key idea of using high-failure-probability cells under reduced tRCD; 88.2 ms evaluation claim.
- `#L130-L619` — PUF evaluation latency results across 8KiB, 64KiB, and 64MiB segments and 56–70°C: DRAM latency PUF maintains fast constant latency (88.2 ms) versus retention PUF; average 102x/860x speedup at same capacity overhead.
- `#L620-L666` — Other results in the paper: PUF requirement analysis, manufacturer comparison, evaluation time analysis, retention PUF optimization, system interference, evaluation algorithm, design considerations, and overhead; paper citation and video.
- `#L667-L780` — ChargeCache executive summary: highly charged rows allow low latency, access restores charge, and recently accessed rows are likely to be re-accessed (row-level temporal locality); observations of 44% lower tRCD and 37% lower tRAS; how rows become highly charged via refresh or access.
- `#L781-L903` — Row-level temporal locality measurements; ChargeCache key idea of tracking recently accessed rows and using lower timings on hits; controller overview with hits/misses; CACTI area and power overhead (about 5KB, 0.24% of 4MB LLC area, 0.23% of LLC power).
- `#L904-L1135` — ChargeCache methodology (Ramulator, SPEC/TPC/STREAM workloads), single-core and eight-core speedups, DRAM energy savings, and paper/source/video references.
- `#L1136-L1149` — Citation for charge-level-aware look-ahead partial restoration work.
- `#L1150-L1200` — On DRAM power consumption: VAMPIRE citation, power measurement platform hardware, and measurement methodology (50 DDR3L modules, 200 chips, three vendors, repeated runs and current sampling).
- `#L1201-L1337` — VAMPIRE experimental observations begin: real module power differs widely from datasheet IDD values with vendor-specific guardbands, power depends on data values in a cache line, and structural variation affects read/idle current across banks and rows.
