---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.6.part.txt
source_type: text
source_lines: 679
part: 6
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- AR2's two necessary conditions: a large ECC margin in the final retry step (near-optimal VREF) and sufficient reliability margin in pessimistically set read-timing parameters.
- Real-device characterization on 160 3D TLC NAND chips (FPGA flash controller, 11,059,200 pages) confirms a large ECC margin and shows a 25% tR reduction is safe under worst-case conditions, though the safe point varies with operating conditions.
- Pipelined + adaptive read-retry uses a read-timing parameter table and SET FEATURE/RESET commands with no chip changes and no impact on threshold-voltage states, so it combines with other techniques.
- Evaluation in MQSim with 12 real-world I/O workloads against IDEAL, BASE, and SOTA (Shim MICRO'19) baselines shows up to 42% (26% average) response-time improvement, and up to 29% when combined with SOTA.
- The paper's executive summary and other analyses round off the read-retry work (ASPLOS 2021 paper by Park, Kim, Chun, Orosa, Kim, Mutlu).
- A second paper begins: Evanesco (ASPLOS 2020), architecture support for efficient data sanitization in flash-based storage systems, using on-chip access-permission flags instead of physical destruction.
- Motivation: secure deletion is hard on NAND flash because erase-before-write means no overwrite, while physical destruction has high performance and reliability overheads; data versioning leaves obsolete pages recoverable.

# L2 detail

- `#L1-L4` — Continuation: additional errors must stay below the ECC margin.
- `#L5-L27` — AR2 necessary conditions: ECC margin in final retry step and reliability margin in read-timing parameters.
- `#L29-L48` — Real-device characterization goals and methodology (160 chips, 11M pages, FPGA controller with test-mode commands).
- `#L50-L89` — ECC margin in the final retry step across P/E cycles and retention age.
- `#L91-L177` — Effect of reducing read-timing parameters: safe tR reduction points and AR2 characterization takeaways.
- `#L179-L243` — Pipelined & Adaptive read-retry timing table and SET FEATURE/RESET flow; no chip changes needed.
- `#L245-L261` — Talk outline repeated (read-retry, PR2, AR2, evaluation).
- `#L263-L295` — Evaluation methodology: MQSim simulator, 12 workloads (MSRC and YCSB), IDEAL/BASE/SOTA baselines.
- `#L297-L447` — Performance results: PR2+AR2 vs BASE, SOTA, and IDEAL across retention/P/E conditions.
- `#L449-L506` — Combining PnAR2 with SOTA: up to 29% additional improvement.
- `#L508-L530` — Other analyses in the paper.
- `#L532-L563` — Executive summary of the read-retry paper.
- `#L565-L575` — Title slide: "Reducing Solid-State Drive Read Latency by Optimizing Read-Retry" (ASPLOS 2021).
- `#L576-L586` — Title slide: Evanesco (ASPLOS 2020), architectural support for data sanitization.
- `#L587-L627` — Evanesco executive summary: access-control flags inside a NAND flash chip, reliability and performance results.
- `#L629-L649` — Evanesco outline.
- `#L651-L679` — Secure deletion motivation and the data versioning problem (obsolete pages remaining in SSDs).
