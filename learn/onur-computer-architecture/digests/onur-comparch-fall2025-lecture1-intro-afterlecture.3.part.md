---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.3.part.txt
source_type: text
source_lines: 1787
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Genome analysis as a memory-bound application: the sequencing → read mapping → variant calling → scientific discovery pipeline, and new sequencing technologies (Nanopore MinION) that make download/analysis a data-movement bottleneck.
- State of main memory: rising capacity/bandwidth/QoS demands, energy/power concerns, the end of DRAM technology scaling; the memory capacity and bandwidth gaps (cores doubling faster than DRAM capacity), and the fact that capacity has improved greatly while latency lags behind.
- Memory is the performance bottleneck across datacenter, mobile, graph, database, ML and genome workloads ("It's the Memory, Stupid!"); the Runahead Execution line of work and warehouse-scale profiling evidence; modern systems dedicate a large fraction of the platform to caches and memory.
- Memory is also the energy bottleneck: data movement costs ~100–1000× (up to 6400× for a DRAM access vs an integer add) the energy of computation; 62.7% of mobile system energy and >90% of large-ML energy go to data movement/memory; motivation for data-centric architectures and processing in memory.
- The DRAM scaling problem: charge-based storage (capacitor + access transistor) becomes unreliable and hard to scale below ~40–35 nm; cell leakage, reduced reliability, and manufacturing difficulty; memory error rates grow (Facebook fleet study).
- Experimental DRAM characterization ecosystem: SoftMC and DRAM Bender FPGA-based infrastructures; data retention profiles and mitigation research (RAIDR, AVATAR, PARBOR, REAPER, BEER, HARP); the RowHammer disturbance phenomenon, real-system error counts, security exploits, RowPress, and the difficulty of mitigation.
- Emerging memory technologies as scaling alternatives (3D-stacked DRAM, reduced-latency DRAM, low-power DRAM, NVM such as PCM/STT-RAM/ReRAM/3D XPoint) each with tradeoffs, leading into hybrid main memory.

# L2 detail

- `#L1-L112` — Genome analysis pipeline slide (sequencing, read mapping, variant calling, scientific discovery) showing genome data flow and the memory bottleneck.
- `#L113-L132` — New genome sequencing technologies (Oxford Nanopore MinION) and why analysis becomes memory-bound.
- `#L133-L204` — State of the main memory system: trends creating new requirements, DRAM/controller limitations, emerging NVM opportunities; major trends I/II (capacity/bandwidth/QoS, energy, DRAM scaling ending); memory capacity gap between core count and DRAM capacity.
- `#L205-L280` — DRAM capacity/bandwidth/latency trends: capacity up 128×, bandwidth 20×, latency only 1.3×; memory capacity improved greatly while latency lags behind.
- `#L281-L372` — Memory critical for performance: in-memory databases, graph/tree processing, in-memory analytics, datacenter workloads; Chrome, TensorFlow Mobile, video codecs; "It's the Memory, Stupid!" (Sites, 1996).
- `#L373-L434` — The performance perspective: Runahead Execution (Mutlu+ HPCA 2003 and IEEE Micro), memory bottleneck talks, and Google datacenter workload profiling (Kanev+ ISCA 2015).
- `#L435-L598` — Memory in a modern system (AMD Barcelona), large fraction of systems is memory (Pentium Pro/Pentium 4), and deeper/larger cache hierarchies: Apple M1, AMD Ryzen 5000, IBM POWER10, NVIDIA Ampere, AMD 3D stacked L3, Apple M1 Ultra, SambaNova; most of the platform is memory.
- `#L599-L728` — Major trends III (energy): ~40–50% energy in off-chip memory hierarchy and >40% power in DRAM; data movement vs computation energy and the 32-bit operation energy breakdown (6400× penalty for DRAM access vs integer add).
- `#L729-L817` — Energy waste in mobile devices (62.7% on data movement), memory critical for energy (>90% in large ML models at edge), and per-workload energy breakdowns (off-chip interconnect + DRAM dominate LSTMs/transducers).
- `#L818-L908` — "We do not want to move data": paradigm shift to computation with minimal data movement, computing where data resides, data-centric architectures; processing inside memory/storage and its open design questions; PIM primer reference.
- `#L909-L958` — Major trends IV: DRAM scaling ending, scaling benefits (capacity, cost, energy), robustness problems; early position paper (IMW'13) and recent short paper (IMW 2025) on memory-centric computing.
- `#L959-L1018` — The DRAM scaling problem: charge-based memory, capacitor sensing and transistor leakage constraints, scaling below 40–35 nm is challenging; limits of charge memory (DRAM, Flash).
- `#L1019-L1089` — Reliability as memory scales: Facebook fleet memory-error study (Meza+ DSN'15), large-scale failure analysis, and experimental infrastructures for understanding retention/disturbance/timing issues.
- `#L1090-L1163` — SoftMC open-source DRAM infrastructure, DRAM Bender FPGA-based infrastructure and its prototypes (fine-grained command/timing/temperature/voltage control), and the Laboratory for Understanding Memory.
- `#L1164-L1325` — Data retention: retention-time profiles (location/pattern/time dependent), RAIDR heterogeneous refresh (ISCA'12), retention-failure analysis (ISCA'13), and mitigation work (SIGMETRICS'14, AVATAR, PARBOR, MICRO'17, REAPER, on-die ECC, BEER, HARP) plus refresh/retention lecture links.
- `#L1326-L1407` — A curious phenomenon: predictably inducing DRAM errors; the RowHammer problem (Kim+ ISCA 2014), disturbance errors in adjacent rows, universal vulnerability of recent DRAM, and how it creates a system security issue.
- `#L1408-L1572` — RowHammer in detail: a simple program inducing many errors, observed error rates on real CPUs (Haswell, Ivy Bridge, Sandy Bridge, Piledriver), system takeover, many security exploits, robustness perspective papers, HBM RowHammer (DSN 2024), RowPress (ISCA 2023), evaluation of industry solutions (DRAMSec 2024).
- `#L1573-L1675` — RowHammer retrospective/survey papers, PhD thesis, key takeaways (read disturbance is a technology scaling problem with no easy solution), and industry mitigation evaluation.
- `#L1676-L1787` — Major trends V: DRAM scaling already very difficult, emerging memory technologies and their tradeoffs (3D-stacked DRAM, reduced-latency DRAM, low-power DRAM, NVM), and the start of hybrid main memory.
