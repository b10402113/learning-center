---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10a-memorycontrollers-ii-afterlecture.txt
source_type: text
source_lines: 2457
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Reviews DRAM-controller duties (timing, refresh, request buffering, power) and the FCFS/FR-FCFS scheduling policies that prioritize row hits to maximize throughput.
- Explains open-row, closed-row and adaptive row-buffer management, DRAM power modes, and why 50+ timing constraints (tRCD, tWTR, tRC, etc.) make controller design hard under process variation and heterogeneous agents.
- Introduces reinforcement-learning self-optimizing memory controllers (Ipek et al., ISCA 2008): states, actions, rewards and long-term data-bus utilization, plus later learning-based prefetchers (Pythia), load predictors (Hermes) and hybrid SSD controllers (Sibyl).
- Frames the broader thesis of data-centric, data-driven and data-aware architectures, and outlines intelligent-architecture and memory-centric computing tutorials.
- Presents Self-Managing DRAM (SMD): a single interface change (activate rejection/nack) lets the DRAM chip autonomously perform maintenance, easing JEDEC standard bottlenecks and improving performance/energy.
- Details inter-thread and inter-application memory interference: the STREAM vs RANDOM "memory performance hog", FR-FCFS unfairness, denial of service and the need for QoS-aware memory systems.
- Lists the evolution of QoS-aware schedulers (STFM, PAR-BS, ATLAS, TCM, BLISS, PAMS, SMS, DASH, MISE, ASM) and motivating readings.
- Backup slides survey data-aware architectures: expressive interfaces (XMem, Locality Descriptor), hybrid memory, heterogeneous-reliability memory, EDEN for DNNs, SMASH, VBI, NERO, NATSA, GenASM and genome analysis.

# L2 detail

- `#L1-L8` — Lecture title, instructors, institution and date.
- `#L9-L46` — Recall of DRAM controller functions (correct operation, timing, command translation, request scheduling, power) and the modern controller overview.
- `#L47-L73` — FCFS and FR-FCFS DRAM scheduling policies and command-level prioritization of column over row commands.
- `#L74-L105` — DRAM bank operation: row buffer hits vs conflicts and why scheduling matters.
- `#L106-L162` — Scheduling-policy prioritization signals (age, row hit/miss, request type, criticality) and open/closed/adaptive row-buffer management policies.
- `#L163-L240` — Open vs closed row policy command costs and DRAM power management (active, power-down, self-refresh).
- `#L241-L300` — Difficulty of DRAM controller design: many timing constraints (tWTR, tRC), resource tracking, refresh, power and QoS.
- `#L301-L381` — Why timing constraints exist (guardbands, process variation), more DRAM operation references, and heterogeneous CPU/GPU/HWA memory interference.
- `#L382-L457` — Self-optimizing memory controllers: reinforcement-learning motivation, memory controller as RL agent, reward formulation.
- `#L458-L574` — RL controller design details: states, actions, reward for reads/writes, performance results, pros/cons and open questions.
- `#L575-L689` — Retrospective on the RL controller, MORSE multi-objective scheduler, data-driven architecture vision, and learning-based Pythia/Hermes/Sibyl systems.
- `#L690-L772` — Today's architecture limitations and the data-centric, data-driven, data-aware architecture proposal.
- `#L773-L873` — Blueprint and tutorials for fundamentally better architectures and processing-in-memory.
- `#L874-L1289` — Self-Managing DRAM: rigid DRAM interface, maintenance mechanisms, JEDEC barriers, SMD autonomous-maintenance idea, access-maintenance conflict, nack mechanism, results and conclusions.
- `#L1290-L1312` — SMD single interface change overview, references and talk link.
- `#L1313-L1534` — Memory interference: uncontrolled thread interference, memory performance hog (STREAM vs RANDOM), FR-FCFS unfairness, slowdown measurements and denial-of-service.
- `#L1535-L1738` — QoS-aware memory scheduling motivation, extensive related-work readings, evolving complexity with heterogeneous agents and closing thoughts.
- `#L1739-L1786` — End title slide and transition to backup slides.
- `#L1787-L2048` — Backup slides on data-aware architectures, limited expressiveness, expressive memory interfaces (XMem), and the Locality Descriptor for GPUs.
- `#L2049-L2261` — Backup slides on hybrid memory management, heterogeneous-reliability memory and EDEN data-aware DRAM for DNN inference.
- `#L2262-L2457` — Backup slides on SMASH, Virtual Block Interface, NERO, NATSA, FPGA near-memory acceleration, pointer chasing, GenASM, genome-analysis fast print and closing stack rethink.
