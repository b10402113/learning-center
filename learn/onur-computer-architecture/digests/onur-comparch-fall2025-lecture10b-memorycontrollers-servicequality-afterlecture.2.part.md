---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture10b-memorycontrollers-servicequality-afterlecture.2.part.txt
source_type: text
source_lines: 1721
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes the STREAM vs RANDOM memory performance-hog example, showing how FR-FCFS scheduling and row-buffer locality let a streaming thread starve a random-access thread (2.82x slowdown).
- Generalizes uncontrolled interference to many cores and networks-on-chip (distributed DoS), arguing lack of QoS can be a safety/security problem.
- Outlines QoS-aware memory-system challenges and solution approaches: smart (QoS-aware) resources vs dumb resources with injection control or data mapping, plus four fundamental interference-control techniques.
- Surveys the evolution of QoS-aware memory schedulers: STFM, PAR-BS, ATLAS, TCM, IMPS, PAMS, SMS, MISE, ASM, BLISS, DASH, prefetch-aware policies, DRAM-aware cache policies, FIRM, GPU criticality and real-time scheduling.
- Explains Stall-Time Fair Memory scheduling (STFM): memory-slowdown = STshared/STalone, unfairness as max/min slowdown, and switching between throughput- and fairness-oriented scheduling.
- Explains Parallelism-Aware Batch Scheduling (PAR-BS): preserving intra-thread bank-level parallelism while batching oldest requests to prevent starvation and provide fairness.
- Details PAR-BS request marking/batching, within-batch thread ranking (shortest stall-time first by max-bank-load then total-load), policy priority order, hardware cost and evaluation results.
- Ends with backup/study material on the ATLAS scheduler, which prioritizes threads with least attained memory service to improve throughput.

# L2 detail

- `#L1-L24` — STREAM/RANDOM code completion and access-pattern characteristics (row-buffer hit rates, memory intensity).
- `#L25-L61` — What the memory hog does: servicing many T0 row hits before T1's request and the effect on observed bandwidth.
- `#L62-L89` — DRAM controller baseline FR-FCFS policy (row-hit first, oldest first) and why it is unfair in shared DRAM.
- `#L90-L139` — Measured slowdowns from the memory performance hog and greater DoS risk with more cores.
- `#L140-L198` — Distributed DoS in networked multi-core systems, interconnect starvation references and QoS as a security/safety issue.
- `#L199-L247` — How to solve the interference problem and the challenges of QoS-aware memory systems.
- `#L248-L319` — Design approaches: smart vs dumb resources, four fundamental interference-control techniques, linked lectures and CPU-IO interference.
- `#L320-L346` — QoS-aware memory scheduling introduction: performance, fairness, configurability and thread awareness.
- `#L347-L411` — Evolution of QoS-aware memory scheduling (STFM, PAR-BS, ATLAS, TCM, IMPS, PAMS, SMS, MISE, ASM, BLISS, DASH).
- `#L412-L498` — Continuation of scheduler evolution (PAMS, SMS, MISE, ASM, BLISS, DASH summaries).
- `#L499-L561` — Prefetch-aware shared-resource management, DRAM-aware last-level-cache policies, FIRM for NVM, GPU criticality and real-time scheduling.
- `#L562-L605` — Stall-Time Fair Memory scheduling (STFM) problem, goal and core idea.
- `#L606-L744` — STFM fairness definition, algorithm, timeline example and pros/cons.
- `#L745-L782` — Parallelism-aware batch scheduling (PAR-BS) introduction and the MLP bank-parallelism problem.
- `#L783-L926` — Bank parallelism of a thread, baseline scheduler serialization, and parallelism-aware scheduler savings.
- `#L927-L1001` — PAR-BS principles (parallelism awareness and request batching) and main components.
- `#L1002-L1123` — Request batching mechanics, within-batch scheduling and thread-ranking concept.
- `#L1124-L1250` — How to rank threads within a batch; shortest stall-time first using max-bank-load and total-load.
- `#L1251-L1425` — Worked example comparing arrival-order baseline scheduling with PAR-BS within-batch scheduling.
- `#L1426-L1466` — Complete PAR-BS scheduling-policy priority order, properties and Marking-Cap trade-offs.
- `#L1467-L1596` — PAR-BS hardware cost, unfairness/performance results, pros/cons and paper references.
- `#L1597-L1644` — More PAR-BS references, lecture coverage marker, end title and "further slides" divider.
- `#L1645-L1721` — ATLAS memory scheduler: summary, main idea and system-throughput results on 24-core systems with varying memory controllers.
