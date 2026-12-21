---
source: sources/onur-computer-architecture/20261221/course/2025-05-22-Digital Design and Comp. Arch. - L23b_ Multi-Core Issues in Caching (Spring 2025).txt
source_type: text
source_lines: 227
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Frames multi-core caching as a resource-sharing problem: private vs shared caches across cores/threads, cache efficiency, limited cache space, scarce memory bandwidth, QoS, predictable performance, and inter-thread interference.
- Lists the benefits of shared caches: higher utilization, no replication of shared data, reduced communication latency, and natural compatibility with the shared-memory programming model; contrasts these with private-cache locality and customization.
- Details the downsides of uncontrolled sharing: contention, reduced per-thread performance, lack of performance isolation, unfair allocation, and cross-core eviction interference; gives a two-thread example where one streaming core starves another, and mentions quality-of-service mechanisms such as Intel's cache/bandwidth allocation controls.
- Introduces cache coherence: the shared-memory model's last-write requirement, synchronization assumptions, the stale-copy problem between private caches, and a write-back discrepancy example for block X.
- Explains broadcast-based coherence (invalidation vs update), its reliance on a broadcast bus, scalability limits, and a two-state valid/invalid write-through state machine.
- Explains directory-based coherence: logically centralized but physically distributed directories, per-block presence bit vectors, permission requests, exclusive-modification permission, directory size calculations, and read/write flows.
- Closes by connecting modern protocols (MESI: Invalid, Exclusive, Shared, Modified) and noting that real coherence protocols mix broadcast and directory techniques.

# L2 detail

- `#L1-L26` — Multi-core cache context: private L1/L2 and shared L3, stacked cache chip, cache efficiency and memory bandwidth as scarce resources, shared-vs-private and QoS/predictability/compression/reuse design questions.
- `#L27-L72` — Private vs shared caches defined; resource-sharing benefits such as improved utilization, avoiding duplication, lower communication latency, and support for the shared-memory programming model.
- `#L73-L94` — Disadvantages of sharing: contention, degraded thread performance, missing performance isolation, inconsistent optimization returns, QoS/fairness/starvation risks; mention of built-in Intel QoS mechanisms.
- `#L95-L132` — Private vs shared comparison: effective capacity, no internal fragmentation, easier coherence, vs customization, throughput, network latency, and cross-core interference; the aggressive-thread example; controlled sharing idea; sharing across threads, kernels, GPUs, and accelerators.
- `#L133-L166` — Cache coherence motivation: shared-memory inter-thread communication, last-write semantics, synchronization caveat, cached copies, the block X (1000) example, write-back divergence, and why a reader should not see stale 1000.
- `#L167-L190` — Broadcast coherence: invalidate vs update on writes, broadcast medium assumptions, scalability limits, cache state diagram, valid/invalid write-through protocol, and hardware overhead of extra state bits.
- `#L191-L227` — Directory coherence: directory as intermediary, requests for permission, presence bit vectors, directory size scaling, exclusive bit and silent updates, read/write handling, cached directories, and the MESI four-state protocol (invalid, exclusive, shared, modified).
