---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.4.part.txt
source_type: text
source_lines: 1500
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes Aergia's network-unfairness results and conclusions (performance and fairness improvements) and lists related NoC works: slowdown estimation, Carpool multicast/hotspot handling, heterogeneous NoCs, and QoS schemes.
- Motivates topology-aware QoS for kilo-node chips (Kilo-NoC): full per-router QoS support is expensive in buffering, arbitration and bookkeeping, while 1000+ agents demand energy/area efficiency and strong service guarantees.
- Describes conventional NoC QoS and contention scenarios (intra-VM, inter-VM, shared memory/cache access), then the Kilo-NoC insight: use a low-diameter richly connected topology (MECS) so traffic isolation limits QoS hardware to small dedicated regions.
- Explains Multidrop Express Channels (MECS): one-to-many asymmetric topology, 2-hop diameter, k channels row/column; pros (connectivity, wire utilization) and cons (asymmetry, arbitration complexity).
- Explains Kilo-NoC topology-aware QoS (QoS-free rest of die, dedicated QoS regions, special routing rules) and optimized flow control (reduced buffering in QoS-free regions), with a parameter table comparing MECS+PVC, MECS+TAQ, and K-MECS organizations.
- Summarizes Kilo-NoC claims and citations, then begins backup slides on express-cube topologies: 2D mesh, concentration, replication, flattened butterfly, MECS, partitioning, analytical comparison, and experimental results.
- Backup results compare MECS/MECS-X2, CMesh, flattened butterfly and mesh on 64/256 nodes under synthetic traffic and PARSEC benchmarks using M5/Alpha simulation and Orion+CACTI energy models.
- Backup summarizes MECS and generalized express cubes as a framework/taxonomy extending the k-ary n-cube model, then lists additional interconnect reading and citation slides.

# L2 detail

- `#L1-L28` — Aergia network-unfairness chart showing SJF/Aergia fairness improvements, part of the system evaluation.
- `#L29-L42` — Aergia conclusions: packets differ in criticality, slack captures relative importance, Aergia accelerates low-slack packets, improving performance 16.1% and fairness 30.8%.
- `#L43-L95` — Related-work citations: Aergia paper, NoC slowdown estimation model, Carpool bufferless multicast/hotspot alleviation, and heterogeneous multiple-NoC design.
- `#L96-L134` — Low-cost QoS paper references (Preemptive Virtual Clock, Kilo-NoC, QoS-enabled die interconnect) and start of the Kilo-NoC talk.
- `#L135-L250` — Kilo-NoC motivation and requirements (10–100 cores to 1000+ agents, efficiency, performance, QoS), topology-aware QoS idea, baseline QoS-enabled CMP, conventional QoS contention scenarios, and MECS/Kilo-NoC insight.
- `#L251-L421` — Continuation of conventional QoS, Kilo-NoC QoS explanation, MECS topology diagrams and pros/cons (one-to-many, 2-hop diameter, asymmetric, arbitration complexity).
- `#L422-L631` — MECS reference, Kilo-NoC topology-aware QoS pictures (dedicated QoS regions, QoS-free rest of die, traffic isolation, special routing), and Kilo-NoC design overview with optimized flow control.
- `#L632-L720` — Kilo-NoC evaluation parameter table (15nm, 1024 tiles, MECS+PVC/TAQ/EB, K-MECS), summary of topology-aware QoS benefits, and Kilo-NoC paper references.
- `#L721-L756` — Lecture title closure, backup-slides section start, and express-cube topology paper citation.
- `#L757-L970` — Backup topology background: 2D mesh pros/cons, concentration, replication, flattened butterfly, and MECS design with pros/cons.
- `#L971-L1033` — Analytical topology comparison table (network size, radix, diameter, channel count/width, router inputs/outputs) for CMesh, FBFly and MECS, and partitioning example.
- `#L1034-L1131` — Express-cube experimental methodology (topologies, routing, messages, synthetic traffic, PARSEC, M5/Alpha, Orion+CACTI) and 64-node uniform-random latency results.
- `#L1132-L1297` — 256-node uniform-random results, per-packet energy breakdown, 64-node PARSEC latency/energy, and summary of MECS and generalized express cubes.
- `#L1298-L1500` — Interconnect readings section, express-cube scalability citation, and a long list of reference/backup citation slides for NoC papers (application-aware prioritization, Aergia, QoS, HAT, bufferless/deflection, hierarchical rings, Slim NoC, congestion control).
