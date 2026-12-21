---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture5-memory-centric-computing-ii-afterlecture.1.part.txt
source_type: text
source_lines: 1602
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Motivates memory-centric computing from the energy cost of data movement and splits PIM into processing using memory and processing near memory.
- Surveys processing-using-DRAM results: RowClone copy/init, bulk bitwise AND/OR/NOT/MAJ/NAND/NOR, and lookup-table computation on commodity DRAM (Ambit, SIMDRAM, MIMDRAM).
- Characterizes commodity DRAM capability (copy one row to up to 31 rows, NOT on 32 operands, up to 16-input logic) and presents in-DRAM true random number generators D-RaNGe and QUAC-TRNG plus the DRAM latency PUF.
- Explains in-flash bulk bitwise execution (Flash-Cosmos multi-wordline sensing, enhanced SLC programming, reliability and speedup/energy results) and in-flash homomorphic string matching (CIPHERMATCH).
- Covers non-DRAM processing using memory: PCM RowClone/bitwise (Pinatubo) and analog dot-product computation in crossbar arrays (memristor/RRAM/PCM/STT-MRAM, ISAAC).
- Recaps the two PIM approaches and frames memory as an accelerator, then motivates in-memory graph analytics (random accesses, little compute) and describes the Tesseract 3D-stacked memory+logic graph system.
- Details Tesseract's architecture (in-order cores, message queues, remote function calls, prefetching), evaluated configurations, speedup and bandwidth results, and begins the bandwidth/programming-model comparison.

# L2 detail

- `#L1-L9` — Lecture title, speakers, institution, and date.
- `#L10-L56` — Data-movement motivation (memory access energy vs addition), processing-inside-memory goal, and the full-stack design questions from devices to algorithms.
- `#L57-L120` — Two PIM types and processing-using-DRAM overview: RowClone, Ambit, SIMDRAM, MIMDRAM and claimed 30X–257X improvements.
- `#L121-L156` — Capabilities of COTS DRAM chips: row copy to 31 rows, multi-operand NOT, and up-to-16-input AND/NAND/OR/NOR.
- `#L157-L205` — In-DRAM true random number generation: D-RaNGe motivation, problem, goal and headline evaluation numbers.
- `#L206-L294` — DRAM latency characterization of 282 LPDDR4 devices, process variation and guardband, and the D-RaNGe reduced-tRCD failure idea ("RNG cells").
- `#L295-L366` — D-RaNGe evaluation (NIST tests, 717.4 Mb/s, latency, power) and citation.
- `#L367-L396` — D-RaNGe paper reference, talk videos and pointer to DRAM latency TRNGs.
- `#L397-L487` — QUAC-TRNG: quadruple row activation of conflicting rows, Shannon entropy characterization, postprocessing pipeline and experimental methodology.
- `#L488-L535` — QUAC-TRNG methodology on 136 DDR4 chips, DRAM Bender infrastructure, key results (5.4 Gb/s, 15.08x), and entropy stability observations.
- `#L536-L600` — More QUAC-TRNG links, N-row activation recent results (IEDM 2024), and DR-STRaNGe end-to-end TRNG design.
- `#L601-L617` — In-DRAM physical unclonable functions: the DRAM latency PUF.
- `#L618-L635` — pLUTo: lookup-table-based massively parallel computation in DRAM.
- `#L636-L676` — In-flash bulk bitwise execution: Flash-Cosmos motivation and basic ideas (simultaneous sensing, eliminating raw bit errors).
- `#L677-L823` — Flash-Cosmos intra-block multi-wordline sensing: bitwise AND of multiple wordlines in one block via a single sensing operation.
- `#L824-L958` — Flash-Cosmos inter-block multi-wordline sensing: bitwise OR across blocks, plus other bitwise operations (NOT/NAND/NOR/XOR/XNOR).
- `#L959-L982` — Other bitwise operations and enhanced SLC-mode programming (ESP): single-bit-per-cell and precise programming for reliability margin.
- `#L983-L1060` — Real-device characterization (up to 48 AND operands, <10% latency increase) and performance/energy speedup results over baselines.
- `#L1061-L1076` — In-flash homomorphic encryption: CIPHERMATCH (ASPLOS 2025).
- `#L1077-L1088` — Pinatubo: RowClone and bitwise operations in PCM.
- `#L1089-L1125` — In-memory crossbar array operations: Kirchhoff-law analog dot products, peripheral ADC/DAC needs, and ISAAC.
- `#L1126-L1148` — Additional processing-using-NVM readings (PRIME, memristor/CIM papers).
- `#L1149-L1164` — Recap of the two PIM approaches and the "Modern Primer on Processing in Memory".
- `#L1165-L1223` — Mindset shift: memory as an accelerator with specialized compute capability alongside CPU/GPU cores.
- `#L1224-L1280` — In-memory graph analytics motivation: large graphs, scalability challenge, frequent random memory accesses and little computation.
- `#L1281-L1289` — Opportunity of 3D-stacked logic+memory and other true-3D technologies.
- `#L1290-L1410` — Tesseract system architecture: 3D-stacked memory+logic chips, in-order cores, LP/MTP message queues, remote function calls and prefetching.
- `#L1411-L1472` — Evaluated systems (DDR3-OoO, HMC-OoO, HMC-MC, Tesseract variants) and their core counts and bandwidths.
- `#L1473-L1570` — Tesseract graph-processing performance: >13X speedup over five algorithms and memory bandwidth consumption comparisons.
- `#L1571-L1602` — Effect of bandwidth and programming model comparison (HMC-MC vs Tesseract bandwidth/prefetching; begins here and continues next part).
