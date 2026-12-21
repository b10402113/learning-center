---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.2.part.txt
source_type: text
source_lines: 1488
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Refines content-directed prefetching with compiler hints for pointer usefulness and hybrid hardware prefetchers that combine multiple mechanisms.
- Defines prefetcher evaluation metrics (accuracy, coverage, timeliness, bandwidth, pollution) and how prefetch distance/degree control aggressiveness.
- Presents feedback-directed prefetcher throttling (FDP) using performance feedback and BPKI bandwidth measure.
- Surveys multi-core prefetching issues, coordinated prefetch control, prefetch-aware DRAM/cache management, and GPU prefetching.
- Introduces Pythia, an online reinforcement-learning prefetcher: state features, action offsets, reward levels, Q-value store and evaluation queue.
- Reports Pythia performance across core counts, DRAM bandwidths, and reward customization, plus its storage/area/power overhead.
- Transitions to Hermes, perceptron-based off-chip load prediction, motivating remaining off-chip loads and cache-hierarchy latency.

# L2 detail

- `#L1-L3` — Continuation of content-directed prefetching figure from prior part.
- `#L5-L24` — Making content-directed prefetching efficient with compiler profiling hints (Ebrahimi et al., HPCA 2009).
- `#L25-L297` — Shortcomings of CDP on linked structures (HashLookup example), how hints overcome them, and paper citation.
- `#L298-L311` — Hybrid hardware prefetchers: multiple prefetchers for coverage/timeliness vs complexity, bandwidth, interference.
- `#L313-L373` — Prefetcher performance metrics: accuracy, coverage, timeliness, bandwidth consumption, cache pollution.
- `#L374-L445` — Aggressiveness (prefetch distance and degree) and how very aggressive vs conservative designs trade metrics.
- `#L446-L532` — Performance plots: IPC gain vs accuracy and aggressive/conservative configurations across benchmarks.
- `#L533-L650` — Feedback-directed prefetcher throttling: dynamic monitoring, throttling heuristic, BPKI, and results/paper citation.
- `#L651-L798` — Multi-core prefetching: coordinated control, shared-resource management, DRAM control, cache policy, GPUs and citations.
- `#L799-L828` — Advanced prefetching intro: self-optimizing prefetchers and Pythia paper citation.
- `#L829-L868` — RL basics, Pythia overview, and state definition (control-flow and data-flow features).
- `#L869-L900` — Pythia action space (prefetch offsets) and reward definition (usefulness plus system feedback).
- `#L901-L1079` — Reward levels, steering objectives via reward values, and basic Pythia configuration.
- `#L1081-L1378` — Pythia mechanism (QVStore, Evaluation Queue), speedups across core count and DRAM bandwidth, customization, overhead, open source.
- `#L1379-L1431` — Pythia resources and the "Can We Do Better?" transition: remaining off-chip loads after prefetching.
- `#L1432-L1456` — Hermes introduction: perceptron-based off-chip load prediction (MICRO 2022 best paper).
- `#L1457-L1488` — Hermes key problem: long-latency off-chip loads stalling ROB; traditional solutions and key observations.
