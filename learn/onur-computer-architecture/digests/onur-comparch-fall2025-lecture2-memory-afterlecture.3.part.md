---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.3.part.txt
source_type: text
source_lines: 1332
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues Solution 1 (new memory architectures) with a bibliography of memory-system research (retention, RowHammer, latency, PIM, in-DRAM computation, cache pollution avoidance) that maps the design space.
- Presents Solution 2: emerging memory technologies, focusing on Phase Change Memory (PCM) and 3D-XPoint/Optane as denser, non-volatile alternatives, while noting their shortcomings.
- Covers hybrid memory systems combining DRAM and NVM with hardware/software data management, including Heterogeneous-Reliability Memory (HRM) that maps error-tolerant data to cheaper memory and achieves cost savings at availability targets.
- Introduces data-aware architectures that exploit data properties (compressibility, approximability, locality, sparsity, criticality, access semantics, security) and data-aware DRAM management such as EDEN for DNN inference using approximate DRAM.
- Explains expressive memory interfaces (XMem, Locality Descriptor, MetaSys) that let software pass semantic information to hardware for cross-layer optimization.
- Surveys near-data processing and application-specific accelerators enabled by data-aware design: SMASH sparse matrix indexing, Virtual Block Interface, NERO weather modeling, NATSA time series, GenASM genome matching, PIM graph processing, SISA graph mining, and mobile PIM workloads.
- Argues the entire transformation stack must be rethought and introduces simulation infrastructure, especially Ramulator (many DRAM standards, 2.5× faster) and Ramulator 2.0 with RowHammer mitigation and DDR5 PRAC case studies.
- Closes by outlining the next lectures (PIM, retention/interference, RowHammer, low-latency memory, data-aware architectures, memory controllers/QoS), listing guiding papers and assignments, and summarizing memory-scaling challenges.

# L2 detail

- `#L1-L174` — Solution 1: new memory architectures; a long bibliography of DRAM architecture, reliability, latency, PIM, RowHammer, and cache/DRAM-avoidance papers.
- `#L175-L234` — Solution 2: emerging memory technologies; Phase Change Memory mechanism, scalability expectations, density, shortcomings, PCM-as-main-memory papers, and Intel Optane persistent memory.
- `#L235-L288` — Extended bibliography on emerging NVM/hybrid memory/persistent memory management (PCM, STT-RAM, crash consistency, hybrid management, SSD).
- `#L289-L353` — Combination: hybrid memory systems (DRAM + PCM), hardware/software data allocation, and Heterogeneous-Reliability Memory (HRM) using error-tolerant data mapping.
- `#L354-L466` — HRM details: characterizing application error tolerance, mapping vulnerable/tolerant data, evaluation tradeoffs, citation, and HRM as an example of the expanded-view axiom.
- `#L467-L557` — EDEN for DNNs: DRAM-intensive DNN inference, error-tolerant layers, mapping to lower-voltage/latency DRAM partitions, iterative process, energy and speedup results on CPU/GPU/Eyeriss/TPU, citation.
- `#L558-L615` — Data-aware architectures: why today's architectures are processor-centric, ignore data/metadata, and treat all data alike; properties to exploit.
- `#L616-L760` — Expressive memory interfaces: limited expressiveness problem, XMem atoms conveying data semantics, cross-layer optimization benefits, and XMem citation.
- `#L761-L839` — Expressive interfaces for GPUs: Locality Descriptor (cache/NUMA locality benefits) and MetaSys FPGA prototype for metadata management.
- `#L840-L1038` — Data-aware/near-data examples: HRM, EDEN, SMASH sparse indexing, Virtual Block Interface virtual memory, NERO weather accelerator, NATSA time series, FPGA near-memory acceleration, pointer chasing, GenASM genome matching, PIM graph processing, SISA graph mining, mobile PIM workloads.
- `#L1039-L1110` — Challenge/opportunity of data-aware architectures, rethinking the entire stack, simulation of memory systems, Ramulator motivation (changing standards/controllers, need for fast extensible simulator) and capabilities (~2.5× faster, many standards, case study).
- `#L1111-L1165` — Ramulator 2.0 paper and source, optional assignment (review/run/compare DDR4, LPDDR5, HBM2), and case studies on RowHammer mitigation overhead and DDR5 Per-Row Activation Counting.
- `#L1166-L1280` — Agenda for next lectures (PIM, data retention/interference, RowHammer, low-latency memory, data-aware architectures, memory controllers/QoS, guiding principles) and guiding/reference papers including Homework 1 reading.
- `#L1281-L1332` — RowHammer surveys/thesis references and a closing summary of challenges in memory scaling: retention/refresh, reliability/vulnerabilities, latency/parallelism, energy/power, and memory's limited function.
