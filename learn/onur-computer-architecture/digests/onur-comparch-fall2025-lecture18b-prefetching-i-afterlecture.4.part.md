---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture18b-prefetching-i-afterlecture.4.part.txt
source_type: text
source_lines: 1204
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes runahead performance comparison versus large instruction windows and in-order vs out-of-order cores, plus Sun ROCK, IBM POWER6, NVIDIA Denver implementations.
- Covers runahead enhancements: efficient runahead, AVD prediction, wrong-path events, continuous runahead, and decoupled vector runahead.
- Summarizes execution-based prefetching pros/cons and reflects on runahead's research impact and test-of-time award.
- Introduces instruction prefetching and its sequential-access simplification (IBM 360/91 next-sequential prefetcher).
- Describes advanced instruction prefetchers: SN4L, entangling prefetcher, and Fetch Directed Instruction Prefetching (FDIP) with FTQ and branch-predictor-driven fetching.
- Lists commercial FDIP implementations and surveys SAFARI research, alumni, and research opportunities.

# L2 detail

- `#L1-L124` — Runahead performance results, comparison with large windows, in-order vs out-of-order, and Sun ROCK effect.
- `#L126-L201` — Runahead papers, Sun ROCK/POWER6/Denver implementations, and runahead enhancement references.
- `#L203-L368` — Baseline runahead limitations and continuous runahead: short intervals, CRE hardware, reachable miss coverage and gains.
- `#L370-L454` — Decoupled vector runahead, runahead as execution-based prefetcher, pros and cons of execution-based prefetching.
- `#L456-L589` — Historical perspective on early 2000s window growth, inspiration papers, future outlook, test-of-time citation, research principles.
- `#L590-L665` — Instruction prefetching basics, next-sequential prefetcher, IBM 360/91 instruction prefetch, and SN4L prefetcher.
- `#L666-L738` — Entangling instruction prefetcher and Fetch Directed Instruction Prefetching (FDIP) idea and algorithm.
- `#L740-L882` — FDIP with decoupled fetch and FTQ, paper citation, commercial implementations, and FDIP vs other instruction prefetchers.
- `#L884-L1001` — Recommended prefetching lectures, research contact invitation, and SAFARI mission overview.
- `#L1003-L1204` — SAFARI newsletters, alumni, research opportunities, application call, and closing title slide.
