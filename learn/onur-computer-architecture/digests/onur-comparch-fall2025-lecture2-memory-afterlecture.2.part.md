---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture2-memory-afterlecture.2.part.txt
source_type: text
source_lines: 1490
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues Lecture 2 with the DRAM scaling problem: charge-based storage requires large capacitors and low-leakage access transistors, making scaling beyond ~35–40nm difficult and DRAM capacity, cost, and energy hard to improve.
- Documents reliability consequences of scaling (large-scale DRAM error analysis from Facebook fleets) and the experimental infrastructures used to study them (SoftMC, DRAM Bender FPGA platforms).
- Begins the "further study" slides on data retention and refresh: location/value/time-dependent retention profiles, RAIDR, retention failure analysis, and a long line of mitigation works (AVATAR, PARBOR, REAPER, on-die ECC modeling, BEER, HARP).
- Introduces RowHammer as a predictable disturbance-error phenomenon: repeatedly activating a row flips bits in adjacent victim rows; simple unprivileged programs can induce many errors; real systems are affected and the bug enables security exploits.
- Explains related read-disturbance findings: RowPress (keeping aggressor row open amplifies disturbance), aging effects, spatial variation, and variable/unpredictable read-disturbance thresholds.
- Covers industry responses and evaluation: intelligent DRAM controllers, JEDEC updates, Microsoft Panopticon, Ramulator 2-based evaluations, and Chronus showing industry mitigations can be insecure; proposes Self-Managing DRAM (SMD) to partition maintenance work between controller and chip.
- Moves to emerging memory technologies (PCM, 3D-XPoint/Optane, STT-RAM, ReRAM, hybrid DRAM+NVM) and their tradeoffs: bandwidth/capacity/latency/power/endurance, motivating hybrid main memory managed by hardware/software.
- Covers memory interference in heterogeneous systems (CPU/GPU/accelerator agents), scheduling and QoS approaches (Staged Memory Scheduling, DASH, MISE, ASM), and the future of intelligent/ML-based memory controllers.
- Ends with "How Do We Solve The Memory Problem?": fix it with smarter memory/controllers, eliminate/minimize it with new technologies, or embrace heterogeneity, and starts Solution 1: new memory architectures.

# L2 detail

- `#L1-L20` — Continuation of the IMW 2013 position paper citation and the 2025 update "Memory-Centric Computing: Solving Computing's Memory Problem".
- `#L21-L81` — The DRAM scaling problem: capacitor charge storage, sensing and leakage limits, difficulty scaling beyond 40–35nm, and consequences for capacity, cost, and energy.
- `#L82-L111` — Limits of charge memory, reliability degradation with scaling, and large-scale failure analysis of DRAM chips across Facebook's server fleet (Meza et al., DSN 2015).
- `#L112-L224` — Experimental infrastructures for DRAM studies: error/retention characterization papers, FPGA test platforms, SoftMC, DRAM Bender prototypes and fine-grained command/timing/temperature/voltage control.
- `#L225-L239` — Lecture break and "Further Slides for Your Own Study" divider before optional material.
- `#L240-L402` — Data retention and refresh: retention profiles, RAIDR heterogeneous refresh, retention failure analysis, mitigation techniques, AVATAR, PARBOR, REAPER, on-die ECC, BEER, HARP, and refresh tutorial link.
- `#L403-L450` — Introduction to disturbance errors: predictable bit flips in commodity DRAM, RowHammer overview, fundamental vulnerability, and the first RowHammer paper citation.
- `#L451-L575` — RowHammer mechanism: victim/aggressor rows, repeated activation inducing disturbance, DRAM vulnerability by generation, and a simple `mov`/`clflush`/`mfence` program inducing errors.
- `#L576-L649` — Observed real-system error rates on Intel/AMD CPUs, kernel-privilege exploit (Seaborn 2015), and RowHammer security exploits (system takeover, data disclosure, VM escape, corruption, secret theft).
- `#L650-L755` — Robustness perspective: RowHammer retrospectives, surveys, PhD thesis, RowHammer in HBM, RowPress amplification (long open time reduces required activations by 1–2 orders of magnitude).
- `#L756-L837` — Intelligent memory controllers: position papers, industry DRAM controller approaches, JEDEC 2024 updates, evaluation of industry solutions, and Chronus read-disturbance security analysis.
- `#L838-L952` — Better partitioning of DRAM and controller: Self-Managing DRAM (SMD) autonomous maintenance, nack interface, and SMD-based refresh/RowHammer/scrubbing mechanisms.
- `#L953-L1046` — Recent read-disturbance findings: aging worsens RowHammer, spatial variation, variable read-disturbance threshold, papers at HPCA/ASPLOS/ISCA/DRAMSec 2025, and key takeaways.
- `#L1047-L1180` — Major trend V: emerging memory technologies and tradeoffs (3D-stacked DRAM, reduced-latency DRAM, low-power DRAM, NVM), hybrid main memory systems, and a foreshadowing of intelligent controllers.
- `#L1181-L1225` — Additional slides on industry intelligent controllers (including Microsoft Panopticon, JEDEC 2024, Ramulator 2 evaluation).
- `#L1226-L1360` — Memory interference: shared-memory contention among cores and heterogeneous CPUs/GPUs/HWAs; predictable performance goals; Staged Memory Scheduling, DASH, MISE, and ASM citations.
- `#L1361-L1490` — Future of memory controllers, RL-based self-optimizing controllers, framing "How Do We Solve The Memory Problem?" (fix, eliminate/minimize, embrace), and start of Solution 1: new memory architectures.
