---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture31-speculation-afterlecture.txt
source_type: text
source_lines: 1594
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Defines speculation and its uses in single-processor (branch/value prediction, prefetching) and multiprocessor (thread-level speculation, transactional memory, helper threads) contexts.
- Explains speculative parallelization: dependence checking, squash/restart, in-order commit, inter-thread value/memory communication, dependence versioning, and where speculative state lives.
- Covers thread-level speculation and parallelizing serial programs: Multiscalar processors, tasks, register forwarding, address resolution buffer, memory dependence prediction, and memory disambiguation.
- Surveys helper-thread prefetching, pre-execution issues, runahead execution, slipstream processors, and dual-core execution.
- Covers speculation to improve parallel programs: speculative lock elision (SLE), accelerated critical sections vs SLE, and the four issues of speculative parallelization.
- Explains transactional memory: lock problems vs transactions, isolation/version management/atomicity, STM/HTM/hybrid, LL/SC history, Herlihy-Moss, current implementations, and research issues.

# L2 detail

- `#L1-L8` — Lecture title, instructor, institution, and date.
- `#L9-L42` — Required and recommended readings on speculation.
- `#L43-L73` — Speculation definition and single/multi-processor examples.
- `#L74-L103` — Speculative parallelization concepts: monitoring dependences, squash/restart, commit ordering.
- `#L104-L159` — Inter-thread value communication (registers, memory), dependence types, and versioning.
- `#L160-L201` — Where to keep speculative memory state: separate buffers vs L1 cache.
- `#L202-L249` — "Speculation to parallelize single-threaded programs" section and referenced readings.
- `#L250-L293` — Thread-level speculation definition and examples.
- `#L294-L323` — Multiscalar processors overview.
- `#L324-L356` — Multiscalar vs large instruction windows, execution model, and tasks.
- `#L357-L393` — Multiscalar processor/compiler, task selection, headers, and program example.
- `#L394-L442` — Forwarding registers between tasks, task sequencing, handling inter-task control/data dependences.
- `#L443-L488` — Address resolution buffer design, loads, stores, and commit.
- `#L489-L536` — Memory dependence prediction and store-load dependence handling.
- `#L537-L580` — Memory disambiguation options and store-set prediction.
- `#L581-L598` — Multiscalar comparison questions and scalability issues.
- `#L599-L688` — Helper threading for prefetching, generalized pre-execution, and thread pre-execution issues.
- `#L689-L716` — Pre-execution example, ISA extensions, SMT results, problem instructions, fork points, slices.
- `#L717-L788` — Runahead execution review and comparison with a small window.
- `#L789-L811` — Slipstream processors overview.
- `#L812-L852` — Slipstreaming analogy and processor structure.
- `#L853-L907` — Slipstream idea and possible hardware.
- `#L908-L970` — Instruction removal in slipstream: IR detector/predictor and recovery.
- `#L971-L1003` — Slipstream questions on constructing and speeding up threads.
- `#L1004-L1087` — Dual-core execution: front and back processors, microarchitecture, comparison with slipstream.
- `#L1088-L1170` — Speculation to improve parallel programs: referenced readings and goals.
- `#L1171-L1225` — Speculative lock elision idea and unnecessary synchronization.
- `#L1226-L1286` — SLE issues, atomicity conditions, and SLE implementation.
- `#L1287-L1325` — Accelerated critical sections (ACS) vs SLE.
- `#L1326-L1348` — Four issues in speculative parallelization.
- `#L1349-L1434` — Transactional memory idea, locking issues, locks vs transactions, basic mechanisms.
- `#L1435-L1480` — Four issues in transactional memory and STM/HTM/hybrid variations.
- `#L1481-L1512` — Initial TM ideas: LL/SC and Herlihy-Moss transactional memory.
- `#L1513-L1586` — Current TM/SLE implementations and TM research issues.
- `#L1587-L1594` — Closing title slide.
