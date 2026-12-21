---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.3.part.txt
source_type: text
source_lines: 1180
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues Hermes motivation: most off-chip loads still occur with prefetching, and on-chip cache latency adds to critical path; goal is to start memory fetches early.
- Explains POPET, a multi-feature hashed perceptron predicting off-chip loads, with prediction and weight-training mechanics.
- Shows Hermes performance, main-memory request overhead, bandwidth sensitivity, varying baseline prefetchers, and low storage/power overhead.
- Surveys ML-based prefetchers (LSTM, GNN, MLP, bandit) and specialized prefetchers for graph analytics and functional languages.
- Introduces execution-based prefetching: speculative pre-execution threads and their design issues.
- Details runahead execution: checkpointing, INV results, pseudo-retirement, runahead cache, branch handling, pros/cons and performance.

# L2 detail

- `#L1-L22` — Continuation of Hermes key observations: percentage of off-chip loads and ROB-blocking loads.
- `#L23-L60` — On-chip cache latency contribution; caches getting bigger/slower; Hermes goal to remove cache access from off-chip load critical path.
- `#L61-L188` — Hermes overview and POPET: hashed perceptron predictor, feature extraction, prediction threshold, weight training.
- `#L189-L350` — Single-core performance of Hermes alone and with Pythia, including vs ideal predictor.
- `#L352-L548` — Main memory request increase, bandwidth-efficiency, varying memory bandwidth, varying baseline prefetcher, Hermes overhead.
- `#L550-L600` — Hermes summary (accuracy/coverage, storage, performance per bandwidth) and open-source release.
- `#L602-L676` — ML-based prefetchers (LSTM, GNN, perceptron, bandit) and specialized prefetchers for graph analytics and functional languages.
- `#L677-L841` — Execution-based prefetching: pre-execution idea, speculative thread construction, where/when to execute, examples and papers.
- `#L843-L1094` — Runahead execution: motivation, entry/exit, INV results, pseudo-retirement, runahead cache, branch handling, diagram.
- `#L1096-L1180` — Runahead pros and cons, commercial implementations, and performance results (prefetcher vs runahead).
