---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture29a-simd-afterlecture.1.part.txt
source_type: text
source_lines: 1599
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Wraps up systolic arrays and TPU/ML accelerator examples (TPU1-4, Edge TPU, Cerebras WSE, Brainwave) before introducing SIMD.
- Presents Flynn's taxonomy (SISD/SIMD/MISD/MIMD), data parallelism, and the time-space duality between array processors and vector processors.
- Explains vector processor basics: vector registers, VLEN/VSTR/VMASK control, vector instruction execution, deep pipelined functional units, and stride-based matrix access.
- Lists vector processor advantages/disadvantages, Amdahl's law, and memory-bandwidth limitations.
- Describes CRAY-1 and CRAY X-MP machine organization, registers, functional units, and memory banking.
- Works through scalar vs vector code timing examples, bank interleaving, chaining, multiple memory ports, and vector performance numbers.
- Introduces vector stripmining and gather/scatter operations for irregular or indirect vector access.

# L2 detail

- `#L1-L8` — Lecture title, instructor, institution, and date.
- `#L9-L83` — Execution-paradigm recap, weekly readings, optional decoupled access/execute lecture, and systolic array TPU wrap-up.
- `#L84-L253` — TPU/TPU2-4, Edge TPU, Cerebras WSE-1/WSE-2, Brainwave FPGA, and performance/efficiency motivation.
- `#L254-L347` — Flynn's taxonomy, MISD/SIMD examples, and data parallelism concepts.
- `#L348-L491` — SIMD processing paradigm, vector registers, array vs vector processors, and VLIW comparison.
- `#L492-L570` — Vector processor definitions, vector control registers, vector stride example with matrix multiply.
- `#L571-L733` — Vector functional units, vector processor advantages/disadvantages, and Amdahl's law.
- `#L734-L788` — Amdahl's law details, vector processor limitations, and memory bandwidth bottleneck.
- `#L789-L851` — Vector registers (VLEN/VSTR/VMASK), deep pipelines, and CRAY-1 organization.
- `#L852-L1103` — CRAY-1/CRAY X-MP organization, CPU details, registers, functional units, configurations, and Seymour Cray aside.
- `#L1104-L1177` — Loading/storing vectors, memory banking, and sustaining one element per cycle.
- `#L1178-L1257` — Vector memory system, scalar element-wise average code, and scalar execution-time estimates.
- `#L1258-L1352` — Vectorizable loops, vectorized code, and basic vector performance without chaining.
- `#L1353-L1403` — Bank count rationale, stride issues, and vector memory system review.
- `#L1404-L1547` — Vector chaining, performance with chaining, and multiple memory ports.
- `#L1548-L1599` — Vector stripmining, irregular access, and gather/scatter introduction.
