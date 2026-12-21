---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.3.part.txt
source_type: text
source_lines: 1501
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- AL-DRAM in practice: DRAM operates below the 85°C standard in servers/desktops; real-system evaluation (AMD 4386, DDR3-1600) shows single- and multi-core speedups and 5.8% DRAM power reduction; advantages and testing-cost disadvantages.
- Spatial latency variation and FLY-DRAM: activation errors concentrate in certain columns/regions across chips; FLY-DRAM partitions memory into latency regions and adapts timing per region.
- Design-induced variation and DIVA-DRAM: systematic cell-access-time variation from wordline drivers and sense amplifiers; combined online profiling plus ECC lowers latency further.
- Data-aware DRAM latency for DNN inference (EDEN): error-tolerant layers/data are mapped to lower-voltage/latency DRAM partitions to save energy while meeting accuracy targets.
- Heterogeneous-reliability memory (HRM): classifies application data by error tolerance and maps vulnerable data to reliable memory and tolerant data to cheaper memory.
- Voltage-latency-reliability study: reducing DRAM supply voltage increases errors and requires higher latency; measured across 124 DDR3L chips; errors also show spatial locality; Voltron picks the minimum voltage meeting a performance-loss budget.
- Memory-based security primitives: DRAM latency PUFs, D-RaNGe true random number generator exploiting reduced-tRCD failure probabilities (282 LPDDR4 chips), and the start of QUAC-TRNG.

# L2 detail

- `#L1-L156` — AL-DRAM temperature data and real-system evaluation: common-case temperatures below standard, latency reductions at 55°C across timing parameters, benchmark suite, single-core and multi-core performance results, and DRAM power/energy savings.
- `#L157-L219` — AL-DRAM advantages and disadvantages, paper details, and the transition to other types of latency variation (within a chip) as the lecture ends and further-study slides begin.
- `#L220-L256` — Title replay, "further slides for your own study", and recap of the two reasons memory latency is long.
- `#L257-L389` — Activation-error variation across 240 chips, spatial locality of activation errors, and FLY-DRAM: dividing memory into regions of different latencies, configurations and profiles of real DIMMs, and performance results.
- `#L390-L444` — FLY-DRAM advantages/disadvantages, paper reference, and the Solar-DRAM segment.
- `#L445-L574` — Source of spatial latency variation within a chip: design-induced variation from wordline driver and sense amplifier distance, DIVA online profiling (slow regions plus ECC), and DIVA-DRAM latency-reduction results.
- `#L575-L607` — DIVA-DRAM advantages/disadvantages and the design-induced latency variation paper reference.
- `#L608-L628` — Recap: two reasons for long memory latency (design for capacity; one-size-fits-all latency specification).
- `#L629-L720` — Data-aware DRAM latency for DNN inference: error-tolerant DNN data/layers mapped to lower-voltage DRAM partitions, EDEN workflow, DRAM energy/performance results on CPU, GPU, Eyeriss, and TPU, and EDEN paper details.
- `#L721-L837` — Memory error vulnerability and heterogeneous-reliability memory: exploiting error-tolerant data with low-cost memory, Microsoft web-search workload example, characterizing application tolerance, and mapping data across reliable/parity/low-cost memory.
- `#L838-L949` — Voltage-latency-reliability motivation: high DRAM power, key questions about voltage/errors/latency, supply-voltage control, SoftMC/DRAM Bender testing platforms, and the analysis paper.
- `#L950-L1068` — Voltage experiments on 124 DDR3L chips: reliability worsening as voltage drops, SPICE error sources, minimum-error latency rising at low voltage, spatial locality of errors, and the experimental paper citation.
- `#L1069-L1193` — Voltron: selecting minimum DRAM voltage under a user performance-loss target, linear regression performance model, energy savings vs. targets by memory intensity, advantages/disadvantages, and paper/video references.
- `#L1194-L1258` — Using memory for security primitives: true random number generation, PUFs, fast in-memory data destruction, and DRAM latency PUFs (HPCA 2018).
- `#L1259-L1440` — D-RaNGe: executive summary, characterization of 282 LPDDR4 devices, latency failures from reduced timing, and the key idea of RNG cells that fail randomly with reduced tRCD.
- `#L1441-L1501` — D-RaNGe evaluation results (throughput, latency, power) and paper/video references, followed by the introduction to QUAC-TRNG (in-DRAM TRNG using quadruple row activation).
