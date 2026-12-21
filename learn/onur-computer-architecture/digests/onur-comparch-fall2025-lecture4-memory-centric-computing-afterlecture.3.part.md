---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture4-memory-centric-computing-afterlecture.3.part.txt
source_type: text
source_lines: 1997
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Flash-Cosmos performs in-flash bitwise operations via multi-wordline sensing: intra-block MWS yields AND, inter-block MWS yields OR, and ESP improves reliability with single-bit-cell programming.
- Emerging NVM can compute: Pinatubo brings RowClone/bitwise ops to PCM, and crossbar arrays perform analog dot products via Kirchhoff's laws.
- Processing-near-memory accelerators: Tesseract accelerates graph processing with 3D-stacked logic+memory and simple cores.
- Mensa speeds up edge ML inference by replacing a monolithic Edge TPU with heterogeneous accelerators specialized for layer families.
- PAPI and CENT show PIM-enabled systems for LLM inference.
- PIM for mobile devices (Google consumer workloads) shows data movement dominates energy and offloading simple kernels reduces energy and runtime.
- GenStore introduces in-storage filtering for genome sequence analysis to cut data movement.

# L2 detail

- `#L1-L284` — Flash-Cosmos MWS: intra-block bitwise AND, inter-block bitwise OR, and other bitwise operations in NAND flash.
- `#L285-L383` — ESP enhanced SLC-mode programming, real-device characterization, and performance/energy results.
- `#L384-L524` — In-flash homomorphic encryption, Pinatubo (PCM), crossbar-array analog computation, and NVM readings.
- `#L525-L700` — PIM two approaches, memory-as-accelerator, and Tesseract graph-processing motivation and system architecture.
- `#L701-L1045` — Tesseract communication/prefetching, evaluated systems, graph performance, bandwidth/programming-model effects, energy, and related works (SISA).
- `#L1046-L1431` — Accelerating NN inference: Google edge models, Edge TPU analysis, layer diversity, and Mensa high-level overview.
- `#L1432-L1589` — Mensa layer families, energy and throughput results, and its paper reference.
- `#L1590-L1873` — PAPI/CENT LLM inference systems, PIM for mobile devices (Google workloads), and PIM-core/accelerator results.
- `#L1874-L1997` — GenStore in-storage genomic data filtering: motivation, compute-centric vs. in-storage filtering, and performance claims.
