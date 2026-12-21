---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture8-memorylatency-afterlecture.4.part.txt
source_type: text
source_lines: 1498
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- QUAC-TRNG continuation: motivation for DRAM-based TRNGs, why prior designs are slow, the QUadruple ACtivation (QUAC) observation, operating steps (initialize rows, QUAC, read block, SHA-256 postprocess), 136 DDR4 chips evaluation, and results (5.4 Gb/s max, 256-bit value in 274 ns, NIST tests passed).
- Refresh and access-pattern latency reduction: VRL-DRAM, ChargeCache (row-level temporal locality), partial cell-charge restoration, parallelizing refreshes with accesses, and HiRA.
- DRAM power analysis: VAMPIRE power model and measurement platform; DRAM Bender testing infrastructure.
- Lecture takeaways: reduce memory latency with a change of mindset, intelligent memory controllers, data-centric design, better-than-worst-case operation, heterogeneity, and adaptability; ideas extend to other technologies such as SSD read-retry.
- Closing slides review major research topics, followed by a large backup appendix repeating LISA, CROW, CLR-DRAM, SALP, and latency-variation/AL-DRAM material from earlier in the lecture.

# L2 detail

- `#L1-L81` — QUAC-TRNG title/authors continuation, use cases of true random numbers, DRAM-based TRNG advantages, motivation (prior retention/startup/timing-failure TRNGs are slow), and the QUAC key observation of activating four rows at once.
- `#L82-L161` — QUAC-TRNG design: using conflicting row data to generate random bits, Shannon-entropy-based characterization, four operating steps and SHA-256 postprocessing, experimental methodology on 136 DDR4 chips, and DRAM Bender tooling.
- `#L162-L224` — QUAC-TRNG key results and summary, paper/video references, and the start of reducing refresh latency (VRL-DRAM).
- `#L225-L280` — Exploiting memory access patterns: ChargeCache overview (row-level temporal locality, lower timing parameters for recently accessed rows), partial restoration, and parallelizing refreshes with accesses.
- `#L281-L367` — HiRA hidden row activation for refresh latency, DRAM power consumption motivation, VAMPIRE DRAM power model and measurement platform, and DRAM Bender.
- `#L368-L458` — Low-latency memory summary, lecture takeaways (mindset change, intelligent controllers), solution principles, and the SSD read-retry application.
- `#L459-L494` — Review of major current research topics and the lecture closing title slide.
- `#L495-L812` — Backup appendix: LISA slides (problem of bulk data movement, RBM command, RISC, VILLA, LIP, results, references).
- `#L813-L951` — Backup appendix: CROW slides (DRAM scaling challenges, copy row operation, use cases, results, references).
- `#L952-L1132` — Backup appendix: CLR-DRAM slides (motivation, open-bitline baseline, capacity/performance modes, latency and system results, references).
- `#L1133-L1322` — Backup appendix: SALP slides (bank-conflict problem, per-subarray latches, global row-buffer sharing, results, references).
- `#L1323-L1498` — Backup appendix: rationale for long memory latency, fixed-latency mindset, latency variation, conservative timing margins, process variation, and the start of charge/timing-margin explanation.
