---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture5-memory-centric-computing-ii-afterlecture.2.part.txt
source_type: text
source_lines: 1779
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes Tesseract results (bandwidth/programming-model comparison and >8X energy reduction) and cites the graph-mining SISA work.
- Analyzes Google Edge TPU inference across 24 edge models, shows layer heterogeneity, and introduces Mensa's heterogeneous layer-family accelerators (3.0X energy reduction, 3.1X throughput).
- Surveys near-memory LLM inference systems PAPI (dynamic task scheduling, 1.8x speedup) and CENT (GPU-free CXL PIM system, 2.3x throughput).
- Presents PIM for mobile consumer devices: data movement is 62.7% of energy; offloading simple functions to a PIM core/accelerator yields ~2.3X energy and 2.2X performance gains.
- Covers in-storage computing for genomics: GenStore filtering and the MegIS end-to-end metagenomic analysis system, including design, evaluation, accuracy and cost-efficiency.
- Lists MQSim for SSD simulation and leads into the DAMOV methodology for deciding what to execute where.

# L2 detail

- `#L1-L30` — Tail of Tesseract bandwidth/programming-model results and >8X energy reduction with prefetching.
- `#L31-L55` — Tesseract paper reference, ISCA-50 retrospective and mention of a 50-years-of-ISCA retrospective.
- `#L56-L72` — Accelerating graph pattern mining: SISA set-centric ISA for PIM.
- `#L73-L124` — Google Edge TPU edge ML inference analysis motivation and Mensa executive summary (3.0X performance and 3.1X energy).
- `#L125-L246` — 24 Google edge NN models, layer diversity across and within models, and variation in MAC intensity and FLOP/Byte.
- `#L247-L437` — Mensa high-level overview (monolithic vs heterogeneous accelerators) and grouping layers into families.
- `#L438-L508` — Identifying layer families: compute-centric vs data-centric families by parameter footprint, reuse and MAC intensity.
- `#L509-L584` — Mensa energy reduction (3.0X) and throughput improvement (3.1X) results.
- `#L585-L598` — Mensa paper citation and talk.
- `#L599-L649` — PAPI hybrid near-memory LLM inference system (1.8x speedup, 3.4x energy efficiency) and CENT GPU-free CXL system (2.3x throughput).
- `#L650-L868` — Google consumer-device workloads and PIM: 62.7% energy in data movement, PIM core and accelerator results (49.1%/55.4% energy reduction, 44.6%/54.2% runtime reduction).
- `#L869-L886` — Consumer-device PIM paper citation.
- `#L887-L997` — In-storage genomic data filtering: genome alignment data movement problem and GenStore's in-storage filtering idea.
- `#L998-L1040` — GenStore results (1.4x–33.6x speedup, 3.9x–29.2x energy reduction) and citation.
- `#L1041-L1091` — MegIS introduction: first in-storage end-to-end metagenomic analysis, three-step pipeline.
- `#L1092-L1379` — MegIS hardware-software co-design: task partitioning, data/computation flow coordination, storage-aware algorithms, in-storage accelerators, data mapping and FTL.
- `#L1380-L1409` — MegIS evaluation methodology: simulators, real-system setup, software and PIM baselines, SSD configurations.
- `#L1410-L1545` — MegIS speedup results over performance-optimized, accuracy-optimized and PIM baselines on SSD-C and SSD-P.
- `#L1546-L1597` — MegIS energy reduction, accuracy, area (0.04 mm2) and power (7.658 mW).
- `#L1598-L1667` — MegIS system cost-efficiency results (7.2x, 2.4x) and accessibility argument.
- `#L1668-L1732` — More-in-the-paper notes and MegIS summary of performance, accuracy, energy and area.
- `#L1733-L1748` — MQSim: realistic multi-queue SSD simulation framework.
- `#L1749-L1779` — Tools to decide what to execute where; DAMOV methodology, workload examples (GoogleWL2, Tesseract, Polynesia, NATSA) and near-data processing framing.
