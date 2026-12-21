---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.1.part.txt
source_type: text
source_lines: 261
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Opens the shared-resource view of multi-core memory systems: storage and data movement dominate the system and are shared among hardware contexts.
- Explains resource sharing's benefits (higher utilization/throughput, lower communication latency, shared-memory model compatibility) and its costs (contention, loss of performance isolation, inconsistent performance, unfairness and starvation).
- Uses a shared-cache example to show how a co-running thread can severely degrade another thread's throughput and why unpredictable performance harms programmers, users and system management.
- Contrasts sharing vs partitioning and motivates shared resources that are efficient, controllable and partitionable.
- Argues memory is the major shared resource and will grow more dominant in future systems.
- Introduces inter-thread/application interference: memory systems are free-for-all, thread-unaware and thread-unfair, allowing aggressive threads to deny service to others.
- Begins the uncontrolled-interference example and the STREAM-vs-RANDOM memory performance hog code.
- Sets up the lecture's theme for the next part: QoS-aware memory scheduling and interference control.

# L2 detail

- `#L1-L8` — Lecture 10b title, instructors, institution and date.
- `#L9-L14` — Section title slide: shared resource design for multi-core systems.
- `#L15-L21` — Memory system as a shared resource view: most of the system is dedicated to storing and moving data.
- `#L22-L50` — Resource sharing concept, examples and benefits (utilization, throughput, communication latency, shared memory model).
- `#L51-L70` — Disadvantages of resource sharing: contention, performance isolation loss, inconsistent performance and unfairness.
- `#L71-L127` — Shared-cache unfair-sharing example and the resulting need for QoS and shared-resource management.
- `#L128-L155` — Why unpredictable performance is harmful: programmer difficulty, user discomfort, starvation and SLA enforcement problems.
- `#L156-L195` — Sharing vs partitioning trade-off, the desirable combined design, and memory as the major shared resource.
- `#L196-L228` — Inter-thread/application interference and unfair slowdown examples from co-running applications.
- `#L229-L261` — Uncontrolled interference diagram and the start of the memory performance hog code (STREAM and RANDOM loops).
