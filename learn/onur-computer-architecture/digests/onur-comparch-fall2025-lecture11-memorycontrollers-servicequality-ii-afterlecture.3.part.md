---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture11-memorycontrollers-servicequality-ii-afterlecture.3.part.txt
source_type: text
source_lines: 1964
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Strong memory service guarantees: goal is satisfying performance/SLA requirements for heterogeneous agents by accurately estimating slowdowns and building partitioning/prioritization mechanisms.
- MISE (HPCA 2013) slowdown estimation: unpredictable application slowdowns, performance proportional to request service rate, estimating Request Service Rate Alone by periodically granting highest priority and removing interference cycles, and combining with memory phase fraction α for non-memory-bound apps; average error 8.2% vs. STFM 29.4%.
- MISE-QoS: provides soft slowdown guarantees by allocating just enough bandwidth to QoS-critical applications via feedback on estimated slowdown, improving system performance (~10%) for non-critical apps; accuracy table and pros/cons.
- Extends MISE to shared caches via the Application Slowdown Model (ASM, MICRO 2015).
- Other interference handling: application-to-core mapping (A2C) — clustering threads to memory controllers, isolating interference-sensitive applications, reducing communication distance; results 17% performance gain and 52% network power reduction.
- Interference-aware thread scheduling in virtualized clusters: OS-level metrics miss microarchitecture interference (cache capacity, memory bandwidth); A-DRM adds architecture-aware profiling, interference detection, and VM migration, with reported 49% IPC improvement.
- Summary of the whole lecture: four techniques, smart vs. dumb resources, combining approaches, future directions (ML, prototypes), and SoftMC open-source DRAM infrastructure.

# L2 detail

- `#L1-L82` — Heterogeneous SoC sharing, strong memory service guarantees goal and approach (MISE, ASM citations), predictable performance readings (FST, MISE, ASM) and MISE title slide
- `#L83-L201` — MISE motivation: unpredictable slowdowns example (leslie3d with gcc vs. mcf), need for predictable performance, outline, slowdown definition
- `#L202-L624` — MISE model key observations (performance vs. request service rate, RSRAlone via highest priority, interference cycles removal, compute vs. memory phase, α fraction), formula for memory-bound and non-memory-bound apps, interval-based implementation, model summary
- `#L625-L829` — Prior slowdown estimation work (STFM, FST, cycle accounting), MISE advantages, simulation methodology, quantitative comparison vs. STFM on SPEC CPU2006 workloads
- `#L830-L1092` — Controlling slowdown: soft slowdown guarantees basic idea, MISE-QoS feedback mechanism, methodology, workload example, bound-enforcement accuracy table, non-QoS-critical performance results, other results, summary, MISE pros/cons
- `#L1093-L1122` — More on MISE citation and extension to shared caches (ASM, MICRO 2015)
- `#L1123-L1256` — Other ways of handling memory interference: recall of fundamental techniques and QoS-aware design approaches, source throttling references, application-to-core mapping key ideas (clustering, isolation, proximity)
- `#L1257-L1419` — Multi-core to many-core: on-chip communication, spatial task scheduling problem/challenges, radial mapping/clustering/isolation concepts, Step 1 clustering, system performance (17% improvement), network power (52% reduction), A2C citation
- `#L1420-L1830` — Interference-aware thread scheduling in virtualized clusters: conventional DRM vs. microarchitecture-level interference, OS metrics vs. LLC/memory bandwidth metrics, performance impact, A-DRM architecture and citation, thread scheduling advantages/disadvantages
- `#L1831-L1964` — Final lecture summary (fundamental techniques, QoS approaches/techniques, interference and QoS, topics not covered, future directions) and SoftMC open-source DRAM infrastructure
