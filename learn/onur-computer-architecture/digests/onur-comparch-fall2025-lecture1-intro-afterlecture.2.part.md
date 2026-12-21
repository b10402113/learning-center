---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.2.part.txt
source_type: text
source_lines: 1297
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continuation of the accelerator survey: Cerebras Wafer-Scale Engine generations (WSE-1 1.2T transistors/400K cores, WSE-2 2.6T/850K cores, WSE-3) versus reticle-limited GPUs (Titan V, Ampere GA100), and the proliferation of custom AI/ML chips from cloud vendors and startups.
- Processing-in-memory (PIM) examples in industry and academia: UPMEM PIM DIMMs with DPUs (8GB+128 DPUs per DIMM, 2,560-DPU system), experimental characterization and open questions; FPGA-based near-memory acceleration; Samsung Function-in-Memory and AxDIMM, SK Hynix AiM, and CXL-based processing-near-memory; the PIM landscape.
- Genome analysis as a motivating data-intensive application: sequencing/analysis demand growing orders of magnitude, portable Nanopore MinION/SmidgION devices, and the case for algorithm–architecture co-design and acceleration.
- The transformation-hierarchy axiom revisited, followed by the robustness, sustainability, efficiency, performance, personalization, and privacy challenges that motivate rethinking computing platforms.
- Definitions and motivation: what computer architecture is (designing hardware components and the HW/SW interface to meet functional, performance, energy, cost goals) and why to study it (faster/cheaper/smaller systems, enabling new applications, understanding how computers work).
- The state of computer architecture today: industry paradigm shift, power/energy/thermal limits, technology scaling difficulties, memory bottleneck, reliability and security issues, changing demands from users above and technology problems below — summarized by the expanded-view axiom.
- The key realization that modern systems are bottlenecked by data storage and movement: main memory is critical across servers, mobile, embedded and accelerators, and memory is the bottleneck for AI/ML, genomics, databases, datacenter and consumer workloads.

# L2 detail

- `#L1-L46` — Cerebras Wafer-Scale Engine-1 and Engine-2 compared with the largest GPUs (Titan V, Ampere GA100) and the Engine-3 announcement: transistor counts, area, core counts.
- `#L47-L86` — Many other AI/ML chips: cloud vendors (Alibaba, Amazon, Facebook, Google, Huawei, Intel, Microsoft, NVIDIA, Tesla) and startups building their own accelerators.
- `#L87-L121` — UPMEM processing-in-DRAM engine (2019): standard DDR4 R-DIMM modules with 128 DPUs per 8GB DIMM and UPMEM memory module generations.
- `#L122-L316` — 2,560-DPU PIM system architecture (host CPUs with PIM-enabled memory), experimental analysis of the UPMEM engine, and lectures on understanding a modern PIM architecture.
- `#L317-L410` — FPGA-based processing near memory (IBM POWER9 + HBM FPGA board, CAPI2/OCAPI), Samsung Function-in-Memory DRAM and AxDIMM, SK Hynix Accelerator-in-Memory, Alibaba PIM, CXL processing-near-memory (SK Hynix, Samsung), and the 2022 PIM landscape.
- `#L411-L624` — Future of genome sequencing and analysis: MinION/SmidgION platforms, accelerating genome analysis via algorithm–architecture co-design and IEEE Micro/ISCA/ASPLOS work, beginner reading, and genomics lecture links.
- `#L625-L688` — More genome-analysis talks, the genomics project course, and the BIO-Arch workshop at RECOMB 2023.
- `#L689-L752` — Huge demand for performance and efficiency (orders-of-magnitude growth in genome memory requirements), and personalization challenges/opportunities in medicine, comparative genomics, and robotics/privacy.
- `#L753-L797` — What is computer architecture (science and art of designing, selecting, and interconnecting hardware and the HW/SW interface) and why study it (better systems, new applications, better solutions, understanding computers).
- `#L798-L917` — Computer architecture today: paradigm shift and motivating problems (data hunger, power/thermal limits, scaling, memory bottleneck, reliability, programmability, security), stack-wide pressures from users and technology, heterogeneous/hybrid memory re-examination, and the expanded-view energy-efficiency axiom.
- `#L918-L978` — Lecture boundary marker ("we covered until here") and optional study slides: opportunities at the bottom and top of the stack, communicating and optimizing across layers, and the expanded view.
- `#L979-L1117` — What limits us in computing today, increasingly demanding applications, and the realization that modern systems are bottlenecked by data storage and movement; main memory is critical for all computing systems and must scale.
- `#L1118-L1192` — Perils of processor-centric design, data as the key for AI/ML/genomics, memory criticality for performance and efficiency, and memory as the bottleneck across workload classes.
- `#L1193-L1274` — Memory is critical for performance: in-memory databases, graph/tree processing, in-memory analytics, datacenter workloads, Chrome, TensorFlow Mobile, video codecs.
- `#L1275-L1297` — Genome read data illustration showing why genome analysis is memory-bound.
