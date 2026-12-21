---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.1.part.txt
source_type: text
source_lines: 1565
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Frames robustness (reliability, security, safety) as a core computer architecture challenge, using bridge collapses as an analogy for unforeseen consequences.
- Introduces RowHammer: repeatedly activating a DRAM row predictably induces bit flips in adjacent rows in commodity chips, a simple hardware failure that becomes a widespread security vulnerability.
- Explains the DRAM scaling problem: charge-based cells and access transistors cannot shrink easily past 40–35nm, making memory unreliable as capacity scales, and cites large-scale field error studies.
- Surveys DRAM testing infrastructures (SoftMC, DRAM Bender, FPGA/FPGA+HBM setups) used to study retention, disturbance errors, and timing/voltage/temperature sensitivities.
- Covers data retention behavior, RAIDR refresh, retention failure analysis and mitigation papers, plus NAND flash error characterization infrastructure.
- Details the RowHammer mechanism (cell-to-cell coupling), the simple clflush hammer program, measured error rates on real CPUs, and the resulting security exploits from kernel privilege escalation to mobile, GPU, RDMA, and ECC-bypass attacks.
- Presents the original ISCA 2014 characterization results (adjacency, access interval, refresh interval, data patterns, repeatability, multi-bit errors) and traces how vulnerability worsens with technology scaling through 2024–2025 work (HBM, ZenHammer, spatial variation, aging).
- Starts the RowHammer solution space: immediate versus longer-term fixes, and approaches like stronger DRAM/ECC, higher refresh rate, physical isolation, reactive refresh, and proactive throttling.

# L2 detail

- `#L1-L48` — Lecture title, robust platform motivation, bridge/security analogies, and the "Challenge and Opportunity for Future" framing.
- `#L49-L89` — Definition of RowHammer and pointers to the 2013 position paper and 2025 updated memory-centric computing paper.
- `#L90-L135` — DRAM scaling physics: capacitor sensing, transistor leakage, and scaling limits beyond 40–35nm.
- `#L136-L184` — Facebook fleet memory error analysis and the research infrastructures/papers for retention and disturbance studies.
- `#L185-L300` — Testing hardware: SoftMC, DRAM Bender prototypes, DDR/HBM testbeds, and the Laboratory for Understanding Memory.
- `#L301-L464` — Data retention profiles, RAIDR heterogeneous refresh, and the series of retention profiling/mitigation papers (ISCA'13 through MICRO'21).
- `#L465-L521` — NAND flash testing infrastructure and NAND error analysis papers (DATE'12, ITJ'13, PIEEE'17).
- `#L522-L634` — RowHammer discovery: vulnerability rates across vendors, newer modules, and the cell-to-cell coupling explanation.
- `#L635-L764` — Higher-level implications across the computing stack and the simple clflush loop that induces hammering.
- `#L765-L869` — Observed per-CPU error access rates, memtest86 adoption, system takeover, and security exploit summaries.
- `#L870-L1002` — Google's original RowHammer privilege-escalation attack walkthrough (Seaborn & Dullien, BlackHat 2015), including PTE flips.
- `#L1003-L1140` — Broader security implications: Rowhammer.js, Drammer, GPU/WebGL, RDMA, FPGA key recovery, Half-Double, ECC attacks, and U-TRR findings on TRR.
- `#L1141-L1229` — RowHammer surveys, retrospectives, SoothSayer DSAC bypass, ZenHammer on DDR5, and recent dissertations.
- `#L1230-L1395` — Original 2014 analysis and characterization: test modules, adjacency results, access/refresh interval sensitivity, data patterns, and key observations.
- `#L1396-L1512` — Escalating vulnerability studies: Revisiting RowHammer, cloud-provider methodology, sensitivity dimensions, wordline voltage, HBM chips, spatial variation, and the 2024 PhD thesis.
- `#L1513-L1565` — Immediate vs. longer-term RowHammer solutions, PARA mention, and the taxonomy of mitigation approaches.
