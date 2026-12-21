---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.2.part.txt
source_type: text
source_lines: 1281
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Content-directed prefetching is made bandwidth-efficient by having the compiler profile pointer-usability and pass hints to hardware (Ebrahimi et al., HPCA 2009); the HashLookup linked-list example shows why indiscriminate pointer prefetching wastes bandwidth.
- Hybrid prefetchers combine several prefetchers for coverage and timeliness but add complexity, bandwidth pressure, and inter-prefetcher interference.
- Prefetcher evaluation metrics are accuracy, coverage, timeliness, bandwidth consumption, and cache pollution; prefetch distance and degree control aggressiveness and trade these metrics off.
- Feedback-directed prefetcher throttling dynamically monitors metrics and adjusts aggressiveness and cache insertion location; BPKI measures bus bandwidth usage and FDP improves performance per bandwidth.
- Multi-core prefetching raises coherence, bus-contention, cache-conflict, and DRAM-level contention issues, addressed by coordinated prefetchers, prefetch-aware shared resource/DRAM/cache management, and GPU prefetching.
- Pythia formulates hardware prefetching as online reinforcement learning over a state of control/data-flow features, an offset action space, and rewards balancing usefulness against bandwidth usage.
- Pythia's Q-value store and evaluation queue implement the RL loop with modest metadata (25.5 KB/core); it outperforms SPP, Bingo, MLOP, and scales across core counts and DRAM bandwidths.
- Pythia saves about 50% of memory requests, motivating Hermes' perceptron-based off-chip load prediction for the remaining long-latency off-chip loads that block the ROB.

# L2 detail

- `#L1-L31` — Continuation of content-directed prefetching (DRAM side) and making CDP bandwidth-efficient with compiler-provided pointer hints.
- `#L32-L203` — Shortcomings of CDP illustrated with the HashLookup linked-list example: prefetching all pointers wastes bandwidth.
- `#L204-L303` — Overcoming CDP shortcomings with hints; HPCA 2009 hybrid bandwidth-efficient prefetching paper reference.
- `#L304-L320` — Hybrid hardware prefetchers: coverage/timeliness benefits and complexity/bandwidth/interference costs.
- `#L321-L355` — Prefetcher performance metrics I: accuracy, coverage, timeliness, bandwidth consumption, cache pollution.
- `#L356-L394` — Prefetcher performance II: aggressiveness via prefetch distance and prefetch degree.
- `#L395-L441` — Prefetcher performance III–V: aggressive vs conservative tradeoffs and measured performance.
- `#L442-L558` — Feedback-directed prefetcher throttling I–III: dynamic metric monitoring, throttling decisions, BPKI, and results.
- `#L559-L597` — Related papers and motivation for multi-core prefetching coordination.
- `#L598-L703` — Real-system multi-core prefetching issues and related work: coherence/shared data, bus contention, coordinated control, resource management, DRAM controllers, prefetched-block caching, GPUs.
- `#L704-L743` — Advanced prefetching: self-optimizing prefetchers and Pythia (MICRO 2021) paper/code links.
- `#L744-L815` — Reinforcement learning basics and Pythia framing: state features, action offsets, reward components.
- `#L816-L978` — Pythia reward levels and reward-value steering, basic configuration, Q-Value Store and Evaluation Queue overview.
- `#L979-L1043` — Pythia detailed pipeline (Q-value lookup, reward assignment, EQ updates) and performance across core counts.
- `#L1044-L1203` — Pythia performance across DRAM bandwidths, customization gains, hardware overhead, open-source artifacts, talk and paper links.
- `#L1204-L1245` — RL book recommendation; remaining 50% off-chip requests; Hermes MICRO 2022 off-chip load prediction introduction.
- `#L1246-L1281` — Hermes motivation: off-chip loads stall the ROB; traditional solutions; observations on prefetched vs remaining off-chip loads.
