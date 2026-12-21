---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.5.part.txt
source_type: text
source_lines: 714
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Closes backup citation slides for congestion control, slowdown estimation, multicast/hotspot handling, heterogeneous NoCs, and HAT source throttling in bufferless NoCs.
- Presents HAT (Heterogeneous Adaptive Throttling) as a congestion solution: NoC congestion reduces throughput; source throttling delays new traffic injection to lower network load.
- Key observations: applications have different sensitivity to network latency, and workloads have different optimal throttling rates, so a single static rate or uniform throttling is suboptimal.
- HAT mechanism: application-aware throttling classifies apps using L1 MPKI (network-intensive vs non-intensive) and throttles intensive ones; network-load-aware adjustment tunes the throttling rate toward the peak-performance load point.
- Epoch-based operation makes HAT practical: over each 100K-cycle epoch, measure L1 MPKI and network load, then classify applications, adjust the throttle rate, and reset measurements.
- Contrasts prior source-throttling work: application-aware but non-adaptive bufferless-Network throttling and adaptive but application-oblivious off-chip buffered-network throttling.
- Evaluation on a 64-node 2D-mesh CMP with buffered VC and BLESS routers across 60 SPEC CPU2006 mixes: HAT improves performance (7.4% amean on BLESS, 3.5% on buffered), fairness (15% max slowdown), and energy efficiency (8.5%/5%), especially on heterogeneous mixes.
- Concludes that heterogeneous application-aware adaptive throttling improves performance and energy efficiency over prior source-throttling policies, with notes on CHIPPER/multithreaded results and parameter sensitivity.

# L2 detail

- `#L1-L109` — Backup/reference slides: congestion-control studies, SIGCOMM 2012 summary, slowdown estimation, Carpool, heterogeneous NoC, more readings, and HAT source-throttling citation.
- `#L110-L132` — HAT title slide and executive summary: congestion problem, two observations, two-part key idea (application-aware throttling plus load-aware rate adjustment), and claimed improvements.
- `#L133-L264` — HAT outline, on-chip network background and buffered vs bufferless routers, network congestion impact on shared resources/throughput, the goal of source throttling, and the naive per-node throttle mechanism.
- `#L265-L389` — Key observations on application sensitivity and workload-specific optimal throttling rates, HAT mechanism overview, and application-aware throttling using L1 MPKI classification with NonIntensiveCap.
- `#L390-L465` — Network-load-aware dynamic throttling rate adjustment toward the peak-performance load point, and epoch-based operation (100K-cycle epochs measuring MPKI/load, classifying, adjusting, resetting).
- `#L466-L499` — Prior source-throttling works: Nychis et al. heterogeneous starvation-rate throttling for bufferless NoCs and Thottethodi et al. self-tuned buffer-occupancy throttling for off-chip buffered networks.
- `#L500-L520` — HAT simulation methodology: 64-node 2D-mesh closed-loop CMP simulator, buffered VC and BLESS routers, 60 SPEC CPU2006 workloads by network intensity, metrics (weighted speedup, perf/Watt, max slowdown).
- `#L521-L648` — HAT performance results on BLESS and buffered NoCs across workload-mix categories, application fairness (normalized maximum slowdown), and comparisons to previous throttling policies.
- `#L649-L714` — Network energy-efficiency results (normalized performance per watt), other paper results (CHIPPER, multithreaded, sensitivity), conclusions, and HAT source-throttling citation.
