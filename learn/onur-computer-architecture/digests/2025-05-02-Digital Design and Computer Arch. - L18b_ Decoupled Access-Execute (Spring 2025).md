---
source: sources/onur-computer-architecture/20261221/course/2025-05-02-Digital Design and Computer Arch. - L18b_ Decoupled Access-Execute (Spring 2025).txt
source_type: text
source_lines: 61
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Presents decoupled access-execute (DAE) from Jim Smith's 1982 ISCA paper as a response to the perceived complexity of Tomasulo/out-of-order hardware.
- Splits a program into two in-order instruction streams — an access processor for memory operations and an execute processor for computation and branches — communicating through ISA-visible FIFO queues.
- Explains how execute can run ahead of access (and vice versa), tolerating memory latency without reservation stations, wakeup/select logic, or a large physical register file; queue depth sets tolerable latency and queues scale better than reservation stations.
- Walks through the Livermore loop example mapped to separate access/execute streams and queues, noting compiler support is needed to partition work and manage queues.
- Discusses branch handling and synchronization between streams, loop unrolling to reduce branch overhead and enlarge basic blocks, and the Astro (ZS1) processor with a single fetch unit dynamically split into in-order access and execute pipelines.
- Shows DAE's influence inside real out-of-order CPUs such as Pentium 4, where memory and execution portions are internally decoupled for specialization and independent ordering.
- Answers a question on combining DAE with VLIW: putting memory and execute bundles separately in a VLIW word reduces lockstep stalls while keeping hardware relatively simple.

# L2 detail

- `#L1-L9` — Motivation (Tomasulo/out-of-order too complex; DAE as similar but less extreme philosophy), basic decoupled access/execute idea with access processor, execute processor, and ISA-visible queues.
- `#L10-L26` — FIFO queues and latency tolerance, Jim Smith's 1982 ISCA paper, scalability compared to reservation stations/load-store queues, branch queue, Livermore loop split into access and execute streams, queues as communication instead of physical registers.
- `#L27-L33` — Compiler support to partition programs and manage queues; branch synchronization problem; two instruction streams alternative, and the Astro/ZS1 processor dynamically splitting one fetch into in-order access and execute pipelines.
- `#L34-L48` — Astro details (access/execute registers, queues, copy and restart units), branch handling, and loop unrolling as a general technique to remove branches, reduce loop overhead, enlarge basic blocks, and handle remainder iterations.
- `#L49-L52` — Real-processor impact: Pentium 4's internal split into memory and execution parts after rename/allocation, giving specialization and independent ordering; extension to integer/FP decoupling.
- `#L53-L61` — Wrap-up and Q&A: combining DAE with VLIW by using memory and execute portions of a bundle to avoid full lockstep, and transition to the next lecture on SIMD and GPUs.
