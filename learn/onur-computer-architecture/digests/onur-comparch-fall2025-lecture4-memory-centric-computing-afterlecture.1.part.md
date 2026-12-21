---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.1.part.txt
source_type: text
source_lines: 1987
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Memory access costs ~100–1000× the energy of a complex addition, motivating a paradigm shift to memory-centric computing that minimizes data movement.
- Processing in/near memory is an old idea (Kautz 1969, Stone 1970) revived today by data-access, energy, and DRAM scaling problems such as RowHammer.
- A PIM taxonomy has two natures: processing-near-memory (add logic close to memory) and processing-using-memory (use memory cells/circuitry for computation), across technologies and locations.
- DRAM fundamentals: cell capacitor, sense amplifier, subarray (row buffer), bank, chip, and the ACTIVATE / READ-WRITE / PRECHARGE sequence.
- RowClone performs in-DRAM bulk copy/initialization via two consecutive ACTs, cutting bulk-copy latency and energy, and is demonstrated on off-the-shelf DRAM via PiDRAM.
- LISA, FIGARO, and Network-on-Memory extend in-DRAM data movement (inter-subarray, fine-grained, inter-bank).
- Ambit enables bulk bitwise AND/OR via triple row activation and NOT via a dual-contact cell, accelerating bitmap-index database queries.
- SIMDRAM generalizes in-DRAM bit-serial SIMD computing, and MIMDRAM targets PUD's underutilization, limited computation support, and programming-model limitations through fine-grained DRAM plus compiler/OS support.

# L2 detail

- `#L1-L8` — Lecture 4 title slide: Memory-Centric Computing I (Onur Mutlu, ETH Zürich, Fall 2025).
- `#L9-L104` — Data movement energy motivation, paradigm shift, slicing the computing stack, and historical logic-in-memory proposals.
- `#L105-L258` — Why in-memory computation now; DRAM scaling problems including RowHammer and related surveys.
- `#L259-L344` — PIM two types (near vs. using), PIM taxonomy, and the current industry/experimental landscape.
- `#L345-L511` — PIM primer, courses, tutorials, and the call to think differently from past approaches.
- `#L512-L640` — "Memory as an accelerator" mindset, processing-using-DRAM focus, and the start of DRAM background.
- `#L641-L758` — DRAM module/chip structure, design goals, sense amplifier states/operation, and cell capacitor basics.
- `#L759-L979` — DRAM subarray, bank, chip organization, and the ACTIVATE / READ-WRITE / PRECHARGE operation.
- `#L980-L1091` — Processing-using-DRAM scope and the cost of bulk copy/initialization in today's systems vs. in-memory copy.
- `#L1092-L1289` — RowClone in-DRAM copy mechanism, latency/energy savings, off-the-shelf DRAM, PiDRAM prototype, and inter-bank copy.
- `#L1290-L1468` — LISA, FIGARO, Network-on-Memory, and the memory-as-accelerator framing.
- `#L1469-L1540` — Truly in-memory computation: in-DRAM AND/OR via triple row activation and the BULKAND command sequence.
- `#L1541-L1663` — Ambit NOT (dual-contact cell), Ambit performance/energy vs. DDR3, bitmap-index workloads, and key papers.
- `#L1664-L1828` — SIMDRAM framework and results, then MIMDRAM introduction and executive summary.
- `#L1829-L1987` — MIMDRAM background (majority/NOT) and the three limitations of PUD systems.
