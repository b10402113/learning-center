---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.5.part.txt
source_type: text
source_lines: 1500
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Explains why DRAM timing is set for the worst case: process variation makes cells unequal (cell capacitance, contact resistance, transistor performance), and temperature-dependent leakage forces extra timing margin, so common-case cells hold far more charge.
- Presents Adaptive-Latency DRAM (AL-DRAM): the manufacturer supplies reliable timing sets per temperature, the system tracks DRAM temperature, and looser common-case timings speed sensing, restore, and precharge — with measured read/write latency cuts and real-system speedups.
- Characterizes activation-latency variation across DIMMs (activation errors concentrate spatially in certain cells) and introduces FLY-DRAM, which divides memory into regions with different latencies and uses lower latency where no slow cells exist.
- Covers design-induced spatial variation in a chip (distance from wordline driver and sense amplifier), DIVA online profiling combined with ECC to lower latency automatically, and its higher latency reductions versus AL-DRAM at both 55°C and 85°C.
- Explores data-aware and reliability-aware DRAM: EDEN maps error-tolerant DNN layers to low-voltage/latency DRAM partitions for energy savings, and Heterogeneous-Reliability Memory classifies application error tolerance to place data on reliable versus low-cost memory.
- Details the voltage-latency-reliability relationship: SoftMC-based voltage testing of 124 DDR3L chips shows reliability degrades below Vmin, errors are spatially localized, and reliable low-voltage operation needs higher latency; Voltron predicts performance loss with a regression model and picks the lowest voltage meeting a target.
- Introduces DRAM as a security substrate (latency PUFs, true random number generation, fast data destruction), then explains D-RaNGe: intentionally access cells with reduced tRCD and harvest their random failure probabilities as true random bits.

# L2 detail

- `#L1-L103` — Temperature dependence of DRAM leakage; cell-to-cell variation in size, charge, and access latency from process variation (capacitance, contact resistance, transistor speed); two reasons for timing margin and why DRAM timing parameters are dictated by the worst-case cell at highest temperature.
- `#L104-L182` — Adaptive-Latency DRAM idea: optimize timing for the current temperature and module because common-case cells store more charge, giving faster sensing, restore, and precharge; DRAM characterization infrastructure and SoftMC open-source FPGA platform.
- `#L183-L251` — AL-DRAM experimental observations: faster sensing at low temperature (17% lower tRCD), reduced restore time (37% read tRAS, 54% write tWR), and the online temperature-aware timing-parameter mechanism.
- `#L252-L328` — Typical DRAM operating temperatures versus the 85°C standard; latency reduction summary across 115 DIMMs; real-system evaluation setup (AMD 4386, DDR3-1600) and single-/multi-core performance improvements with energy reduction.
- `#L329-L450` — AL-DRAM advantages/disadvantages and paper citation; taxonomy of latency variation across time and chips, question of within-chip variation, why memory latency is long (area-optimized microarchitecture and one-size-fits-all timing), and why the one-size-fits-all approach persists.
- `#L451-L638` — Variation in activation errors across 240 chips, spatial locality of errors, and FLY-DRAM: divide memory into latency regions, use low latency where there are no slow cells, DIMM profiles, performance gains, and advantages/disadvantages.
- `#L639-L678` — Citation for the latency-variation characterization paper and introduction of Solar-DRAM.
- `#L679-L841` — Design-induced spatial latency variation from wordline-driver and sense-amplifier distance; DIVA online profiling of slow regions plus ECC for random slow cells; DIVA-DRAM latency reductions versus AL-DRAM at 55°C/85°C and its trade-offs.
- `#L842-L955` — Recap of long-latency causes and data-aware DRAM latency/voltage for DNN inference: EDEN's iterative mapping of error-tolerant layers to lower-voltage partitions, 21% DRAM energy reduction, 8% speedup, and energy results on GPU, Eyeriss, and TPU.
- `#L956-L1091` — Heterogeneous-Reliability Memory: classify application memory error tolerance, map vulnerable data to reliable memory and tolerant data to parity software-recovery or low-cost memory; cost/availability results and citation; recap of long-latency reasons.
- `#L1092-L1271` — Voltage-latency-reliability study: high DRAM power motivation, SoftMC voltage-control platform, 124 DDR3L chips tested from 1.35V to 1.0V, reliability worsening below Vmin, SPICE error source, longer minimum latency at reduced voltage, spatial locality of errors, and summary of observations.
- `#L1272-L1391` — Voltron overview: user-specified performance-loss target, linear regression prediction from memory intensity and stall time, voltage selection, energy savings versus MemDVFS at bounded performance loss, advantages/disadvantages, and paper video.
- `#L1392-L1500` — Memory for security: true random numbers, PUFs, rapid data destruction; DRAM Latency PUF and D-RaNGe TRNG motivation; characterization of 282 LPDDR4 devices; start of latency-failure and guardband explanation.
