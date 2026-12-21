---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.2.part.txt
source_type: text
source_lines: 1500
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Golden Packet selection and routing: choose one golden packet long enough to traverse the network with a static rotating schedule by packet ID; route only that flit correctly and deflect the rest using distributed two-input swapping blocks (permutation network), avoiding global sort and sequential port allocation.
- Packet reassembly is the second bufferless-router challenge: worst-case reassembly buffers are O(N) per node, too-small buffers cause deadlock, space-reservation adds latency, and optimistic send-with-drop/NACK can cause repeated retransmits.
- CHIPPER's retransmit-once protocol: receiver drops on full, remembers the dropped packet, reserves space when available and asks for retransmission once; MSHRs (cache miss buffers) serve as reassembly buffers, making the NoC truly bufferless.
- CHIPPER evaluation: multiprogrammed SPEC CPU2006 and multithreaded SPLASH-2 on 4x4/8x8 meshes, cycle-level simulation with Verilog/ORION power models; minimal performance loss, large network power savings, area near BLESS, critical path competitive with buffered routers.
- Introduces MinBD (Minimally-Buffered Deflection Router): bufferless routing saves power/area but high deflection rates hurt high-load performance; MinBD adds a small side buffer for would-be-deflected flits, dual-width ejection, and a two-level priority scheme (golden packet + local silver flit).
- Details MinBD's three mechanisms: side buffer reduces deflection rate and uses ~25% of buffered router space; dual-width ejection addresses simultaneous-ejection bottlenecks; silver flit prevents uncoordinated random arbitration from deflecting all flits unnecessarily.
- MinBD methodology: 64-core and 16-core simulations with SPEC CPU2006 workloads binned by injection rate, comparisons against buffered routers, CHIPPER, and AFC, plus synthesized 65nm area/power/critical-path models.
- Results: combined MinBD mechanisms improve weighted speedup ~5.8% over bufferless baseline (~8.1% at high load), reduce deflections 64%/54%, cut area 36% and power 31% relative to buffered routers, and give the best energy efficiency among evaluated designs.

# L2 detail

- `#L1-L32` — Golden Packet selection rules: stays golden long enough to arrive (maximum no-contention latency) and selection rotates through all packet IDs on a static schedule; packet header fields used.
- `#L33-L135` — Golden Flit routing: only route the golden flit, skip full sort and sequential allocation; two-input and four-input distributed router stages, permutation-network swap operation, and injection/ejection pipeline.
- `#L136-L332` — Packet reassembly problem: O(N) worst-case reassembly buffers, deadlock with small buffers, slot reservation latency, optimistic send with NACK/retransmit, retransmit-once protocol, using MSHRs as reassembly buffers, and CHIPPER architecture summary.
- `#L333-L400` — CHIPPER evaluation methodology: workloads, network sizes, buffered/bufferless baselines, simulation setup, Verilog synthesis and ORION power modeling.
- `#L401-L498` — CHIPPER performance-degradation results for multiprogrammed and multithreaded workloads compared with buffered and BLESS baselines.
- `#L499-L588` — CHIPPER network power results showing large savings from removing buffers relative to buffered baselines, with slight additional savings over BLESS.
- `#L589-L687` — CHIPPER area and critical-path results, conclusions (golden packet, retransmit-once, MSHR reassembly), and paper citation.
- `#L688-L752` — Transition to minimally-buffered deflection routing: MinBD executive summary, problem of high deflection rate at load, three mechanisms, and NOCS 2012 citation.
- `#L753-L866` — Bufferless deflection background, MinBD talk motivation and outline, the three key performance issues (link contention, ejection bottleneck, deflection arbitration), and CHIPPER golden-packet/retransmit-once recap.
- `#L867-L1012` — MinBD Solution 1 for link contention: side buffer that holds only flits that would have been deflected, reinjecting them when a slot is free; deflection-rate reduction and buffer-efficiency comparisons.
- `#L1013-L1077` — MinBD Solution 2 for the ejection bottleneck: dual-width ejection allowing up to two flits to eject per router per cycle, and its effect on deflection rate.
- `#L1078-L1261` — MinBD Solution 3 for deflection arbitration: limits of random arbitration, the global Golden Packet plus per-router silver flit two-level priority scheme, integrated MinBD router summary, and results-talk outline.
- `#L1262-L1500` — MinBD simulated system and hardware methodology (workloads, router configurations, 65nm/ORION models), weighted-speedup mechanism breakdown, overall performance vs buffered baselines, network power breakdown, and start of the performance-power spectrum.
