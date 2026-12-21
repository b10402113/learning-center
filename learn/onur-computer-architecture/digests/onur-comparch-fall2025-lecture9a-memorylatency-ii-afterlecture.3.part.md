---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture9a-memorylatency-ii-afterlecture.3.part.txt
source_type: text
source_lines: 1583
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Voltron cuts DRAM array voltage while keeping peripheral circuitry at high frequency; raises latency only for banks that error under low voltage.
- Full backup walkthroughs of DRAM latency PUFs, ChargeCache, VAMPIRE DRAM power model, and CODIC substrate.
- ChargeCache's row-level temporal locality (97% of accesses within 8ms hit recently accessed rows) enables lower tRCD/tRAS on hot rows without DRAM changes.
- VAMPIRE measurements show real DRAM power differs from datasheet IDD values, depends on data values and bank/row structure, and generational savings are overstated.
- CODIC provides fine-grained (1ns steps over 25ns window) control of wordline, sense_p/sense_n, and EQ signals, yielding signature- and deterministic-value variants.
- CODIC enables security applications: PUF signatures and cold boot attack prevention by self-destructing DRAM contents at power-on.

# L2 detail

- `#L1-L37` — Voltron block diagrams comparing prior whole-DRAM low-voltage scaling to Voltron's array-only low voltage with high-frequency peripheral circuitry.
- `#L38-L63` — Exploiting spatial locality of voltage-induced errors: increase latency only for banks that observe errors under low voltage.
- `#L64-L141` — Voltron evaluation methodology (Ramulator/McPAT/DRAMPower, 4-core DDR3L, SPEC/YCSB), energy savings comparison vs MemDVFS, advantages/disadvantages.
- `#L142-L177` — Voltron paper citation and talk link.
- `#L178-L224` — Security primitives section: DL-PUF executive summary (88.2ms evaluation, 102x/860x speedup over prior DRAM PUFs).
- `#L225-L275` — PUF motivation and latency characterization of 223 LPDDR4 devices; failure probabilities come from random process variation and are repeatable/unique.
- `#L276-L374` — DRAM Latency PUF key idea and evaluation: reduce tRCD and compose response from high-failure-probability cells; results include 88.2ms latency.
- `#L375-L461` — PUF evaluation latency comparisons (33,806x, 318x, 869.8x, 108.9x, 17.3x, 11.5x), other paper analyses, paper link, talk links.
- `#L462-L482` — Access-pattern exploitation intro and ChargeCache executive summary (no DRAM modifications, RLTL, lower timings).
- `#L483-L612` — DRAM charge evolution during activate/restore/precharge, observations on highly charged rows (tRCD 44%, tRAS 37% reduction), RLTL statistics, key idea and ChargeCache hit/miss example.
- `#L613-L678` — ChargeCache area/power overhead (~5KB, 0.24% of 4MB LLC) and simulation methodology.
- `#L679-L768` — Single-core, eight-core, and DRAM energy results, plus ChargeCache citation and talk link.
- `#L769-L820` — VAMPIRE DRAM power model citation, power measurement platform and SoftMC-based measurement methodology (50 DDR3L modules / 200 chips).
- `#L821-L904` — Observation 1: real DRAM power varies widely from datasheet IDD values across vendors with vendor-specific guardbands.
- `#L905-L1032` — Observations 2–4: data-value-dependent power, bank/row structural variation, and smaller-than-advertised generational savings; summary of power observations.
- `#L1033-L1164` — VAMPIRE model inputs/outputs, model error comparison (6.8% gmean vs 32.4% DRAMPower and 160.6% Micron), example studies, paper citation.
- `#L1165-L1233` — CODIC title, paper citation, and executive summary (fixed DRAM internal timings problem; CODIC-sig/CODIC-det, PUF, cold boot prevention).
- `#L1234-L1338` — CODIC background: DRAM organization, internal signals (wl, sense_p, sense_n, EQ), activate and precharge operations.
- `#L1339-L1415` — Limitations of fixed internal circuit timings, potential of controlling DRAM circuits, and CODIC goals.
- `#L1416-L1486` — CODIC substrate overview (four key signals, 1ns steps in 25ns window, 3004 variants), CODIC-sig signature generation and CODIC-det deterministic value generation.
- `#L1487-L1563` — Additional CODIC details in paper (area overhead, interface changes, lower-latency/no-destructive variants); application domains; PUF limitations in state-of-the-art DRAM PUFs.
- `#L1564-L1580` — CODIC-sig PUF characteristics: short latency, repeatable responses without filtering, temperature resilience, data-content independence.
- `#L1581-L1583` — Application 2 introduction: cold boot attacks (continued in part 4).
