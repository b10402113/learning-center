---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.1.part.txt
source_type: text
source_lines: 1568
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Frames memory latency as a first-order problem: DRAM capacity and bandwidth grew 128x and 20x while latency improved only 1.3x.
- Two root causes: DRAM microarchitecture optimizes capacity/area over latency, and "one size fits all" timing assumes worst-case temperature, chip, region, voltage, and data.
- Adaptive-Latency DRAM (AL-DRAM) tunes timing to current temperature and module; FLY-DRAM, Solar-DRAM, and DIVA exploit within-chip spatial latency variation and design-induced slow regions.
- Data-aware approaches: EDEN lowers DRAM latency/voltage for error-tolerant DNN layers; Heterogeneous-Reliability Memory matches data vulnerability to memory reliability.
- Voltage-latency-reliability tradeoff: SoftMC/DRAM Bender test platforms, low-voltage error behavior, and Voltron's regression-based voltage selection under a performance target.
- DRAM latency can be repurposed for security: DRAM latency PUFs authenticate devices from repeatable latency-failure patterns, characterized on 223 LPDDR4 chips.
- D-RaNGe turns random latency failures into a true random number generator, introduced at the end of the part.

# L2 detail

- `#L1-L8` — Lecture 9a title slide: Memory Latency II, ETH Zürich, Fall 2025.
- `#L9-L38` — Problem framing: the need for fundamentally low-latency architectures; DRAM capacity/bandwidth/latency scaling review showing latency stays almost flat.
- `#L39-L59` — Why memory latency stays long: capacity-oriented DRAM microarchitecture plus worst-case "one size fits all" timing specs across temperature, chips, chip regions, supply voltage, and data.
- `#L60-L112` — Adaptive-Latency DRAM: optimize timing for the common case (more cell charge at low temperature → faster sensing/restore/precharge); advantages, testing-cost drawbacks, and HPCA 2015 citation.
- `#L113-L129` — Latency variation across time and chips vs the question of within-chip variation.
- `#L130-L150` — Restatement of the two reasons for long memory latency.
- `#L151-L177` — Experimental evidence of activation-latency variation across 240 chips and spatial concentration of activation errors.
- `#L178-L191` — FLY-DRAM mechanism: partition memory into regions and give the controller per-region latency profiles.
- `#L192-L287` — FLY-DRAM configurations and results: distribution of tRCD/tRP profiles and 19.5%/17.6% performance gains on 40 workloads.
- `#L288-L317` — FLY-DRAM advantages/disadvantages and SIGMETRICS 2016 citation.
- `#L318-L342` — Transition to Solar-DRAM and its ICCD 2018 paper/video.
- `#L343-L378` — Design-induced variation: cell access times vary systematically with distance from wordline driver and sense amplifiers.
- `#L379-L417` — DIVA online profiling of inherently slow regions plus ECC to correct random slow cells.
- `#L418-L490` — DIVA-DRAM read/write latency reductions at 55°C/85°C and its advantages (automated runtime profiling) and drawbacks (ECC, profiling overhead, complex controller).
- `#L491-L526` — SIGMETRICS 2017 design-induced variation citation and restatement of the "one size fits all" problem.
- `#L527-L561` — EDEN idea: DNN layers tolerate errors, so map error-tolerant layers to lower-voltage/lower-latency DRAM partitions while preserving accuracy.
- `#L562-L621` — EDEN iterative overview and results: ~21% DRAM energy reduction on CPU, ~8% system speedup; 31–37% energy reductions on GPU/Eyeriss/TPU; MICRO 2019 citation.
- `#L622-L662` — Using memory error tolerance to cut cost: heterogeneous-reliability memory (reliable/ECC vs low-cost less-tested memory).
- `#L663-L733` — Heterogeneous-Reliability Memory two-step method (classify app error tolerance, map data to reliability tiers) and DSN 2014 citation.
- `#L734-L760` — Restatement of latency reasons and transition to voltage-latency-reliability relationship.
- `#L761-L795` — SIGMETRICS 2017 voltage study citation; DRAM consumes >40% of system power; key questions on voltage vs errors, latency, and energy mechanisms.
- `#L796-L823` — Supply-voltage control on DRAM module and SoftMC FPGA platform that exposes DRAM commands and controls voltage.
- `#L824-L849` — DRAM Bender extensible FPGA testing infrastructure, its prototypes, and open-source links.
- `#L850-L877` — Tested 124 DDR3L chips (31 SO-DIMMs) swept from 1.35V to 1.0V; reliability worsens below Vmin with increasing errors.
- `#L878-L913` — SPICE modeling of DRAM cell array shows reliable low-voltage operation needs longer activate/precharge latency.
- `#L914-L950` — Measured minimum safe activate latency rises at lower voltage (2.5ns granularity); voltage-induced errors have spatial locality.
- `#L951-L991` — Voltron overview: user gives performance-loss target; linear regression on application characteristics predicts performance loss to choose minimum DRAM voltage.
- `#L992-L1074` — Voltron energy savings (7.3% at high memory intensity), advantages/disadvantages, and talk link.
- `#L1075-L1103` — Using memory for security: DRAM-based true random numbers (D-RaNGe, QUAC-TRNG, PiDRAM), PUFs (DRAM Latency PUF), and fast data destruction (Dataplant, CoDiC).
- `#L1104-L1163` — DRAM Latency PUF paper citation and motivation: runtime-accessible PUFs for device authentication; commodity DRAM is ubiquitous but prior DRAM PUFs are slow.
- `#L1164-L1342` — Effective PUF characteristics: repeatability, diffuseness, uniform randomness, uniqueness, unclonability, low latency, and low system interference.
- `#L1343-L1406` — DRAM Latency PUF key idea and evaluation: reduced tRCD makes cells fail based on random process variation; threshold cells over 100 trials in an 8KiB segment (~88.2ms evaluation).
- `#L1407-L1495` — PUF evaluation latency results (102x/860x faster than prior DRAM PUF), executive summary over 223 LPDDR4 devices, slides/video.
- `#L1496-L1519` — Recap of memory-for-security categories.
- `#L1520-L1568` — D-RaNGe paper/intro, latency characterization of 282 LPDDR4 devices, and start of cell failure-probability analysis.
