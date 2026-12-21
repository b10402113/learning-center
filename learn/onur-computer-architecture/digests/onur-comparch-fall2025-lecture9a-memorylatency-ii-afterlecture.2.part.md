---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.2.part.txt
source_type: text
source_lines: 1574
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues D-RaNGe: weak cells under reduced tRCD fail randomly, producing true random numbers (717.4 Mb/s, 64 bits in <1µs).
- QUAC-TRNG activates four rows simultaneously with conflicting data to harvest randomness from entropy-rich sense amplifiers (up to 5.4 Gb/s, 256-bit RN in 274ns).
- PiDRAM provides an end-to-end FPGA framework for processing-in-DRAM techniques like RowClone and D-RaNGe on real commodity chips.
- CODIC gives fine-grained control of internal DRAM circuit timings for security applications and cold boot prevention.
- ChargeCache reduces latency by tracking recently accessed (highly charged) rows via row-level temporal locality; VRL-DRAM and HiRA address refresh latency.
- VAMPIRE shows real DRAM power varies by vendor, data values, bank/row structure, and generation, outperforming datasheet-based models.
- Lecture summary: reduce memory latency by changing mindset, intelligent memory controllers, shorter/lower "one-size-fits-all" timing, and data-centric design; backup slides repeat Solar-DRAM, Voltron, and Power/VAMPIRE details.

# L2 detail

- `#L1-L30` — Bitline charge sharing, cell process variation, and failure threshold vs tRCD (continuation of part 1).
- `#L31-L65` — DRAM accesses and failures: weaker cells have higher probability to fail; guardband illustration.
- `#L66-L124` — D-RaNGe key idea: RNG cells that fail randomly with reduced tRCD produce random values satisfying NIST tests; evaluation metrics.
- `#L125-L191` — D-RaNGe evaluation and executive summary (211x throughput, 180x latency gains), paper citation and talk links.
- `#L192-L263` — QUAC-TRNG introduction, uses of TRNGs, DRAM-based TRNG benefits for PIM, limitations of prior TRNGs, and QUAC (quadruple row activation) observation.
- `#L264-L337` — QUAC-TRNG mechanism: activate rows with conflicting data, Shannon-entropy characterization of sense amplifiers, SHA-256 postprocessing workflow.
- `#L338-L406` — Experimental methodology on 136 DDR4 chips (SoftMC/DRAM Bender), key results (5.4 Gb/s, 274ns latency, NIST), and QUAC-TRNG summary.
- `#L407-L448` — QUAC-TRNG closing/talk link and DR-STRaNGe/PiDRAM real processing-using-memory prototype intro.
- `#L449-L528` — PiDRAM prototype, RowClone microbenchmark throughput gains (119x/89x), executive summary, open-source links, TACO citation.
- `#L529-L601` — Security overview recap and CODIC paper citation + executive summary (fine-grained DRAM internal timing control, ~25ns latency variants, PUF and cold boot prevention).
- `#L602-L678` — CODIC talk video and Multi-RowCopy in-DRAM row replication (SiMRA-DRAM open source).
- `#L679-L694` — Reducing refresh latency: VRL-DRAM citation (variable refresh latency).
- `#L695-L730` — ChargeCache executive summary: row-level temporal locality, track recently accessed rows, use lower timings; 8.6–10.6% speedup and 7.9% DRAM energy reduction.
- `#L731-L780` — Related work: partial cell-charge restoration, parallelizing refreshes with accesses, and HiRA hidden row activation.
- `#L781-L838` — DRAM power consumption: VAMPIRE model citation, power measurement platform, and DRAM Bender infrastructure.
- `#L839-L912` — Summary: low-latency memory solutions, tackling long memory latency with intelligent controllers and better-than-worst-case design.
- `#L913-L957` — Applying the ideas to other technologies: SSD read-retry, phase-change memory partition-level parallelism and data-content-aware access.
- `#L958-L1014` — Major current research topics: robust/secure, energy-efficient, low-latency/predictable, intelligent/evolving, ML/AI-assisted, and domain-specific architectures.
- `#L1015-L1077` — Closing slide and backup slides on Solar-DRAM: spatial distribution of activation failures and short-term/temporal stability of weak bitlines, plus write operations with reduced tRCD.
- `#L1078-L1268` — Solar-DRAM static weak-bitline profile and three components: variable-latency cache lines (VLC), reordered subarray columns (RSC), and reduced latency for writes (RLW); paper/video links.
- `#L1269-L1343` — Backup voltage-latency-reliability section: paper citation, high DRAM power, low-voltage memory options, goals, key questions.
- `#L1344-L1438` — SoftMC platform, tested modules, reliability below Vmin, SPICE error source and latency-voltage curve.
- `#L1439-L1510` — Latency distribution at lower voltage, spatial locality of errors, experimental observations, and voltage adjustment tradeoff.
- `#L1511-L1574` — Voltron overview, linear model and regression-based performance-loss prediction, multiple-application handling, and comparison to prior DRAM voltage scaling.
