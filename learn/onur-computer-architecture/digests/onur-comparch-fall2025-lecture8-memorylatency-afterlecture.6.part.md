---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.6.part.txt
source_type: text
source_lines: 1504
part: 6
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues D-RaNGe: weaker DRAM cells fail with higher probability at reduced tRCD, and repeatedly accessing such "RNG cells" produces data that passes the NIST randomness suite at 717.4 Mb/s, under 1µs for 64 bits, and 4.4 nJ/bit.
- Surveys further latency-reduction directions: QUAC-TRNG, VRL-DRAM variable refresh latency, ChargeCache exploiting row-level temporal locality to reuse lower timing parameters for recently accessed rows, partial restoration, and parallelizing refreshes with accesses.
- Introduces DRAM power analysis tools: VAMPIRE power model, the FPGA-based power measurement platform, and DRAM Bender.
- Summarizes the low-latency memory section (area-optimized DRAM, one-size-fits-all timing), key takeaways, solution principles (data-centric design, intelligent controllers, flexibility, better-than-worst-case), and four future architecture directions.
- Provides backup slides for Solar-DRAM: activation failures localized to local bitlines, static weak-column profiling, write operations safe at 77% reduced tRCD, and the three components VLC, RSC, and RLW.
- Provides backup slides for the voltage-latency-reliability study and Voltron: reliability/error behavior under reduced voltage, error locality, latency increase, and Voltron's regression-based voltage selection, bank-level latency adjustment, comparison to MemDVFS, and evaluation.
- Provides backup slides for DRAM-based security: D-RaNGe details, QUAC-TRNG, DRAM Latency PUF, and the DL-PUF executive summary (223 LPDDR4 devices, 88.2 ms evaluation, 102x/860x speedup).

# L2 detail

- `#L1-L78` — Continuation of D-RaNGe: DRAM accesses and failures, weak cells failing more often, process variation giving cells unique behavior and failure probabilities at reduced tRCD.
- `#L79-L200` — D-RaNGe key idea of RNG cells that fail randomly under reduced tRCD; evaluation results (NIST-passing data, 717.4 Mb/s, <1µs per 64 bits, 4.4 nJ/bit), citations and talk video, and QUAC-TRNG introduction.
- `#L201-L236` — Reducing refresh latency: VRL-DRAM variable refresh latency (DAC 2018).
- `#L237-L286` — ChargeCache executive summary: highly charged rows can be accessed at low latency, rows are recharged on access, row-level temporal locality motivates tracking recently accessed rows; performance/energy results; partial restoration and parallelizing refreshes citations.
- `#L287-L329` — DRAM power consumption: VAMPIRE model citation, power measurement platform with DC current probe and FPGA, and DRAM Bender infrastructure citation.
- `#L330-L413` — Summary of low-latency memory: two causes of long latency, takeaways (reduce latency with a change of mindset; main memory needs intelligent controllers), solution principles, and four key current architecture directions.
- `#L414-L428` — Backup slides divider and Solar-DRAM heading.
- `#L429-L695` — Solar-DRAM backup: activation failures constrained to local bitlines, short-term stability of weak bitlines enabling static profiling, write operations with 77% reduced tRCD, three components VLC/RSC/RLW, citations, and video links.
- `#L696-L956` — Backup voltage-latency-reliability characterization: paper citation, DRAM power problem, low-voltage memory basics, goals and key questions, SoftMC voltage platform, 124 DDR3L chips, reliability versus voltage, SPICE-derived error source, higher latency requirements, spatial error locality, observation summary, and the voltage-latency energy tradeoff.
- `#L957-L1191` — Backup Voltron: overview, linear/regression model with memory intensity and stall time, handling multiple applications, comparison to MemDVFS (array-only voltage reduction vs whole-DRAM scaling), exploiting spatial error locality across banks, evaluation methodology with Ramulator, energy savings, advantages/disadvantages, citations, and video.
- `#L1192-L1504` — Backup DRAM security: using memory for TRNG/PUF/data destruction, D-RaNGe slides on latency failure characterization and RNG cells, QUAC-TRNG, DRAM Latency PUF citation, and DL-PUF executive summary (motivation, design, 223 devices, 88.2 ms, 102x/860x speedup).
