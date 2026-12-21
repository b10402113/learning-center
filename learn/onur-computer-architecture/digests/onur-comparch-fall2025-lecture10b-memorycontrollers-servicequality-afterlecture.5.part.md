---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.5.part.txt
source_type: text
source_lines: 1882
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Introduces MISE (Memory Interference-induced Slowdown Estimation) for predictable performance in shared main memory, motivated by unpredictable application slowdowns in mobile and server systems.
- Explains MISE's key observations: performance is proportional to memory request service rate for memory-bound apps; request service rate alone (RSRAlone) can be estimated by giving an app highest priority; compute phases must be accounted for in non-memory-bound apps.
- Details the MISE model (Slowdown = RSRAlone/RSRShared, and weighted by memory phase fraction α), interval-based measurement of RSRShared and α, and epoch-based estimation of RSRAlone with interference-cycle accounting.
- Compares MISE against STFM (8.2% vs 29.4% average error), explains MISE-QoS for soft slowdown guarantees, and evaluates bound meeting/accuracy and performance of non-QoS-critical apps.
- Summarizes MISE pros/cons and notes ASM extends slowdown estimation to shared caches and memory.
- Reviews remaining QoS approaches: application-to-core mapping (clustering, isolation, radial mapping) for many-core systems, and interference-aware thread scheduling in virtualized data centers (A-DRM).
- Describes A-DRM: why OS-level metrics miss microarchitecture-level interference, and how monitoring LLC hit ratio/memory bandwidth and balancing resources across hosts improves performance.
- Closes with cross-lecture summaries (four interference-control techniques, smart vs dumb resources, combined approaches), future directions and the SoftMC open-source DRAM infrastructure.

# L2 detail

- `#L1-L8` — MISE paper title and authors.
- `#L9-L48` — Unpredictable application slowdowns depending on co-runners.
- `#L49-L115` — Need for predictable performance, lecture outline, slowdown definition.
- `#L116-L185` — Key observations 1-2: performance vs request service rate, and estimating alone service rate via highest priority.
- `#L186-L249` — Illustrations of alone vs shared vs high-priority execution and the MISE slowdown formula for memory-bound apps.
- `#L250-L326` — Key observation 3: memory-bound vs non-memory-bound slowdown models (memory phase fraction α).
- `#L327-L363` — Outline and interval-based MISE operation.
- `#L364-L403` — Measuring RSRShared and memory phase fraction α.
- `#L404-L474` — Estimating RSRAlone via high-priority epochs and the inaccuracy caused by residual interference.
- `#L475-L510` — Accounting for interference cycles in RSRAlone estimation and outline.
- `#L511-L570` — MISE model summary, previous slowdown-estimation work, and advantages over STFM.
- `#L571-L611` — Methodology: simulated system configuration and SPEC CPU2006 workloads.
- `#L612-L751` — Quantitative comparison of actual vs STFM vs MISE slowdowns and average error.
- `#L752-L830` — Outline, soft slowdown guarantees, MISE-QoS mechanism and methodology.
- `#L831-L928` — Worked workload example, effectiveness of MISE-QoS across 3000 data points and non-QoS-critical performance.
- `#L929-L1009` — Outline, other results, MISE summary and pros/cons.
- `#L1010-L1040` — More MISE references and extension to shared caches (ASM).
- `#L1041-L1100` — Other ways of handling memory interference: fundamental techniques and smart vs dumb resource approaches.
- `#L1101-L1150` — Source-throttling references and application-to-core mapping introduction.
- `#L1151-L1203` — Application-to-core mapping key ideas: clustering, isolating interference-sensitive apps, placement near controllers.
- `#L1204-L1327` — Multi-core to many-core spatial task scheduling: challenges, clustering/isolation/radial mapping, system performance and network power results.
- `#L1328-L1341` — More application-to-core mapping references.
- `#L1342-L1538` — Interference-aware thread scheduling: virtualized clusters, conventional DRM metrics, microarchitecture-level interference and its performance impact.
- `#L1539-L1726` — Microarchitecture-aware DRM motivation, performance impact example, A-DRM architecture and references.
- `#L1727-L1746` — Interference-aware thread scheduling advantages and limitations.
- `#L1747-L1882` — Summary of interference-control techniques and QoS approaches, uncovered topics, future directions and SoftMC open-source DRAM infrastructure.
