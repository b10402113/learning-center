---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture5-memory-centric-computing-ii-afterlecture.3.part.txt
source_type: text
source_lines: 1798
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Presents DAMOV's workload profiling across 345 applications and its six classes of data-movement bottlenecks (DRAM bandwidth/latency, cache capacity, contention, compute-bound); lists Ramulator 2.0 and PIM reviews.
- Frames PIM adoption challenges (applications, programmability, coherence, synchronization, virtual memory, tooling) and PIM-enabled instructions (PEI) as a low-cost cache-coherent ISA extension with dynamic host-vs-PIM placement and results.
- Covers programmability efforts (TOM for GPUs, DaPPA, SimplePIM's iterators and collectives on UPMEM with 3–6x code reduction), coherence (LazyPIM, CoNDA), synchronization (SynCron) and virtual memory (pointer chasing).
- Surveys work on GPU PIM, linked data structures, dependent cache misses, runahead, climate modeling, and a long list of proposed accelerators: genome analysis (GRIM-Filter, GenASM, SeGraM, GenPIP, Swordfish), time series (NATSA, MATSA), graph mining (SISA), databases (Polynesia), ML inference and PIM-enabled instructions.
- Mentions in-storage raw-signal genomics (MARS), RAG (REIS), FPGA-based near-memory acceleration, and PIM security issues (homomorphic operations on PIM, amplified covert/side channels).
- Closes the main lecture arc with real-world PIM placement (landscape, tutorials) and hands off to further self-study slides.

# L2 detail

- `#L1-L12` — Reference footnotes for the near-data processing workload examples.
- `#L13-L61` — DAMOV step 1: application profiling across 345 applications and many domains.
- `#L62-L132` — DAMOV step 3: six classes of data movement bottlenecks characterized by MPKI, arithmetic intensity, LFMR and temporal locality.
- `#L133-L151` — DAMOV open-source benchmark suite and simulator announcement.
- `#L152-L185` — More on DAMOV methodology and Ramulator 2.0 for PIM systems.
- `#L186-L204` — We need to revisit the entire stack with a memory-centric mindset.
- `#L205-L271` — PIM review references, processing-in-memory adoption challenges and five potential barriers to adoption.
- `#L272-L298` — PIM landscape today (UPMEM, Samsung, SK Hynix, Alibaba) and how to keep adoption simple (PEI introduction).
- `#L299-L335` — PEI ideas: single cache block, cache-coherent, virtually-addressed instructions and dynamic execution-location decision.
- `#L336-L460` — PEI as ISA extensions: graph-loop example, in-memory addition, when in-memory execution hurts, pfence ordering and atomicity semantics.
- `#L461-L527` — Key practicality of the single-cache-block restriction and an abstract PEI microarchitecture (locality monitor, PCU, PMU, HMC controller).
- `#L528-L561` — PEI initial evaluation: 10 data-intensive workloads, three input sizes, 47% average speedup and 25% energy reduction.
- `#L562-L592` — Evaluated data-intensive applications (graph processing, analytics, ML/data mining).
- `#L593-L843` — PEI performance delta graphs for large, small and medium datasets plus off-chip transfer reductions.
- `#L844-L884` — PEI energy breakdown (cache, HMC link, DRAM, PCU, PMU) and advantages/disadvantages.
- `#L885-L895` — PEI paper citation.
- `#L896-L955` — Easing programmability: TOM programmer-transparent GPU near-data processing, DaPPA, SimplePIM.
- `#L956-L980` — Programmability citations and software frameworks.
- `#L981-L1044` — Maintaining coherence: LazyPIM and CoNDA support for hybrid CPU-PIM applications.
- `#L1045-L1059` — Synchronization support: SynCron.
- `#L1060-L1068` — Virtual memory support: accelerating pointer chasing in 3D-stacked memory.
- `#L1069-L1102` — PIM challenges across workload characterization, frameworks, compilers, OS support and end-to-end SoC design; tools and Ramulator 2.0.
- `#L1103-L1290` — SimplePIM programming framework: goal, interfaces (management, communication, processing), optimizations, UPMEM histogram examples, 2.98x–5.93x LoC reduction and performance.
- `#L1291-L1614` — GPU PIM (TOM, scheduling) and a broad accelerator survey: dependent cache misses, continuous runahead, NERO climate stencil, GRIM-Filter, GenASM, SeGraM, GenPIP, Swordfish, NATSA, MATSA, SISA, Polynesia, edge ML, PEI, MARS, REIS.
- `#L1615-L1625` — FPGA-based processing near memory (IEEE Micro).
- `#L1626-L1641` — Revisit the entire stack reminder.
- `#L1642-L1709` — Security issues in PIM: homomorphic operations on real PIM systems and PIM-amplified main-memory covert/side channels.
- `#L1710-L1766` — PIM in the real world: review, tutorials and workshops (MICRO/ISCA/ASPLOS/HPCA 2023–2025).
- `#L1767-L1798` — "We Covered Until Here", closing title slide, and further self-study slides start (FPGA near-memory acceleration).
