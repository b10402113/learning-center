---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.1.part.txt
source_type: text
source_lines: 1035
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Lecture 19 (Prefetching & Prefetcher Design II) frames prefetching as predicting future addresses, laying out the what/when/where/how questions and the limits (capacity, conflict, coherence misses).
- Software prefetching uses ISA prefetch instructions inserted by programmer or compiler; it handles regular patterns but suffers from prefetch-distance portability and profiling/regularity issues.
- Hardware prefetchers trade simplicity and instruction bandwidth for pattern-detection complexity; covered designs are next-line, instruction-based and memory-region-based stride, stream buffers, and locality-based (Pentium-4-like) prefetchers.
- Classic designs and papers: Baer & Chen, Intel Core Smart Memory Access, Jouppi stream buffers, IBM POWER4 streaming, and Srinath et al.'s feedback-directed locality prefetcher.
- More complex and irregular access patterns (multi-stride, linked structures, indirect arrays, garbage) motivate multi-stride detection and path-confidence-based lookahead prefetching.
- Address correlation (Markov) prefetchers record likely-next addresses; they cover arbitrary patterns but need large tables and can be untimely or bandwidth-heavy.
- Content-directed prefetching scans fetched blocks for pointer-like values and prefetches them statelessly, enabling compulsory-miss elimination but indiscriminately prefetching all pointers.

# L2 detail

- `#L1-L43` — Title slide and lecture agenda (prefetching basics, metrics/throttling, advanced prefetchers, RL prefetching, runahead, multi-core issues).
- `#L44-L80` — The memory latency problem and recall of prefetching: idea, why it works, and which misses it can or cannot eliminate.
- `#L81-L113` — The four prefetching questions: what, when, where, and how.
- `#L114-L179` — Challenges in "how": software, hardware, and execution-based prefetching classified.
- `#L180-L289` — Software prefetching I–III: x86 PREFETCH, code examples, prefetch distance/portability, compiler insertion and profiling issues.
- `#L290-L338` — Hardware prefetching idea and tradeoffs versus software prefetching.
- `#L339-L361` — Next-line (next sequential) prefetchers and their tradeoffs (stride=2, descending traversal).
- `#L362-L433` — Stride prefetchers and instruction-based stride prefetching (PC-indexed table, timeliness and lookahead).
- `#L434-L491` — Memory-region based stride prefetching and its tradeoffs versus instruction-based; stream buffers as the N=1 special case.
- `#L492-L579` — Classic stride/stream designs: Baer & Chen, Intel Core Smart Memory Access, Jouppi stream buffers, IBM POWER4 streaming prefetcher.
- `#L580-L647` — Locality-based prefetching: Pentium-4-like tracking entry states (invalid/allocated/training/monitor-request), Srinath et al. HPCA 2007, bandwidth issues.
- `#L648-L715` — Prefetching more complex access patterns: multi-stride and irregular cases (linked structures, indirect arrays, random accesses).
- `#L716-L812` — Multi-stride detection and path-confidence-based lookahead prefetching (bootstrapped stride predictions).
- `#L813-L960` — Address correlation / Markov prefetchers: Markov model, correlation table, accuracy/coverage/timeliness/bandwidth tradeoffs.
- `#L961-L1035` — Content-directed prefetching I–II: identifying pointer values in cache blocks, stateless pointer prefetching, and its limitations.
