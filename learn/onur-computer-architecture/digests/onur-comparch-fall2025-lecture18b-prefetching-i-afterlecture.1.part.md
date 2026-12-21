---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.1.part.txt
source_type: text
source_lines: 1510
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Frames the memory latency problem: DRAM capacity and bandwidth improved far more than latency, making memory latency a major performance bottleneck.
- Classifies latency mitigation into reduction (data-centric), hiding (caching, prefetching), and tolerance/amortization (multithreading, out-of-order, runahead).
- Defines prefetching's core idea, why mispredictions do not threaten correctness, and its effect on miss rate and miss latency.
- Introduces the four prefetching design questions: What address to prefetch, When to initiate, Where to place data/prefetcher, and How (software, hardware, execution-based).
- Explains accuracy, coverage, timeliness and resource tradeoffs, with classic hardware prefetchers: next-line, stride (instruction- vs region-based), stream buffers, and locality-based prefetchers.
- Covers complex and irregular patterns, path-confidence lookahead, address-correlation (Markov) prefetchers, and content-directed prefetching for pointers.
- Reviews the memory hierarchy, hybrid memory, and remote/disaggregated memory context for where prefetching sits.

# L2 detail

- `#L1-L41` — Title slide and lecture agenda: prefetching intro, basic techniques, evaluation/control, advanced/RL prefetching, runahead, multicore issues.
- `#L43-L149` — The memory latency problem: DRAM latency lags capacity/bandwidth, datasheet survey, latency-critical workloads.
- `#L150-L278` — Latency reduction, hiding, and tolerance taxonomy; caching/prefetching/multithreading/OoO history and related lecture links.
- `#L279-L321` — Prefetching definition and rationale: eliminate compulsory misses, predict future addresses; correctness is safe on misprediction.
- `#L322-L344` — Basics: cache-block granularity, reduces miss rate and miss latency, who can prefetch (hardware, compiler, programmer, system).
- `#L346-L418` — How a HW prefetcher fits in memory system; the four questions (What/When/Where/How); accuracy = used/sent prefetches.
- `#L419-L462` — Predictable address patterns; the "When" challenge: too early (evicted) vs too late (latency not hidden); timeliness techniques.
- `#L464-L541` — The "Where" challenges: cache vs separate prefetch buffer, which cache level, replacement-policy treatment, where to place HW prefetcher.
- `#L542-L654` — Modern memory hierarchy, hybrid DRAM/PCM memory, remote/disaggregated memory, and section break slide.
- `#L655-L707` — The "How" classification: software, hardware, and execution-based prefetching.
- `#L708-L837` — Software prefetching: ISA prefetch instructions, x86 PREFETCH, array/list code examples, compiler placement and portability issues.
- `#L838-L877` — Hardware prefetching tradeoffs; next-line / next-sequential prefetcher and its accuracy/bandwidth limits.
- `#L878-L1000` — Stride prefetching: instruction-based vs memory-region-based, tradeoffs, Intel/stream examples.
- `#L1001-L1088` — Stream buffers (Jouppi) and IBM POWER4 streaming prefetcher; buffer FIFO operation and recommended paper.
- `#L1089-L1172` — Locality-based prefetcher (Pentium 4-like): tracking entry states, Prefetch Distance/Degree, bandwidth effects.
- `#L1173-L1285` — Complex patterns, multi-stride detection, path-confidence lookahead prefetching, and need for correlation/content-directed prefetching.
- `#L1286-L1435` — Address correlation (Markov) prefetchers: next-address table, accuracy, coverage, timeliness, bandwidth downsides.
- `#L1436-L1510` — Content-directed prefetching: identifying pointer values in fetched blocks and issuing prefetches for them.
