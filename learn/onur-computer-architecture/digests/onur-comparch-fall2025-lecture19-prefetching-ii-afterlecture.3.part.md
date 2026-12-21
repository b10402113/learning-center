---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.3.part.txt
source_type: text
source_lines: 1554
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Hermes targets the on-chip cache-access latency on the critical path of off-chip loads, using POPET, a perceptron-based off-chip load predictor, to start main-memory fetches early while accessing the cache hierarchy concurrently.
- Popet predicts and trains with simple table lookups, weight adds/comparisons; Hermes achieves high accuracy/coverage with 4 KB storage, 5.4% performance gain, and better performance-per-bandwidth.
- Surveyed data-driven and specialized prefetchers include ML approaches (LSTM, GNN, MLP, bandit RL) and graph-analytics/functional-language prefetchers.
- Execution-based prefetchers pre-execute a pruned program slice in a speculative thread (separate core, thread context, or idle cycles) purely to prefetch, trading branch/value prediction dependence and wasted work for arbitrary-pattern coverage.
- Runahead execution checkpoints architectural state on a long-latency miss, speculatively pre-executes with INV values marking miss-dependent results, pseudo-retires instructions, and uses a small runahead cache for store/load communication.
- Runahead is accurate, follows program path, reuses the main context, and is deployed in Sun ROCK, IBM POWER6, and NVIDIA Denver, but is limited by branch mispredictions, dependent misses, MLP, and short runahead distance.
- Enhancements include efficient runahead, AVD prediction, wrong-path event handling, Continuous Runahead (covering 70% of runahead-reachable misses), and Decoupled Vector Runahead.
- Instruction prefetching exploits sequential instruction access; discussed designs are next-sequential (IBM 360/91), SN4L, Entangling prefetcher, and Fetch Directed Instruction Prefetching (FDIP).

# L2 detail

- `#L1-L57` — Hermes key observations (on-chip cache latency; caches bigger and slower), goal, key contribution, and overview.
- `#L58-L194` — Hermes overview and POPET predictor: hashed perceptron features and weights, prediction threshold, and training.
- `#L195-L263` — Hermes single-core performance, main-memory request increase, and performance with varying memory bandwidth.
- `#L264-L374` — Hermes across baseline prefetchers, storage/power overhead, summary metrics, and open-source release.
- `#L375-L436` — Data-driven/ML prefetchers (LSTM, GNN, MLP, bandit RL) and graph-analytics specialized prefetchers.
- `#L437-L467` — Prefetching for functional languages; "covered until here in lecture" marker and further-study slides header.
- `#L468-L536` — Execution-based prefetchers I–II: pre-executing pruned program pieces, speculative thread construction, where it runs, purely speculative nature.
- `#L537-L604` — Thread-based pre-execution literature (Assisted Execution, SSMT, speculative slices) and issues: where to execute, when to start/terminate.
- `#L605-L637` — Pre-execution example, ISA extensions, SMT results, problem instructions, fork point, and thread construction.
- `#L638-L727` — Runahead execution introduction: checkpoint on long-latency miss, speculatively pre-execute, restore on return; example timeline.
- `#L728-L895` — Runahead benefits and mechanism details: INV results, pseudo-retirement, runahead cache, branch handling, processor diagram.
- `#L896-L994` — Runahead pros/cons, performance vs large windows, Sun ROCK, related papers, IBM POWER6 and NVIDIA Denver implementations.
- `#L995-L1112` — Runahead enhancements and baseline limitations: efficient runahead, AVD prediction, wrong-path events, continuous runahead motivation.
- `#L1113-L1203` — Continuous Runahead I–III (CRE in memory controller, coverage and performance gains) and Decoupled Vector Runahead.
- `#L1204-L1277` — Runahead as an execution-based prefetcher: pure speculation, pruning for misses, execution-based prefetcher pros/cons.
- `#L1278-L1414` — Historical context, precedents/inspirations, future outlook, Test-of-Time citation, research principles, video/thesis links.
- `#L1415-L1554` — More runahead videos; instruction prefetching: sequential access, IBM 360/91 next-sequential, SN4L, Entangling prefetcher, FDIP intro.
