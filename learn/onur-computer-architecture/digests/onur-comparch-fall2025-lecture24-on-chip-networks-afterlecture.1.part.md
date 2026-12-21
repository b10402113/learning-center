---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture24-on-chip-networks-afterlecture.1.part.txt
source_type: text
source_lines: 1500
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recaps interconnection-network fundamentals: topology, routing, buffering/flow control; store-and-forward vs wormhole, head-of-line blocking, virtual channels, and credit/XON-XOFF/ACK-NACK flow control.
- Network performance framing: latency vs injection-rate load curves, saturation throughput, zero-load latency, ideal vs actual latency (wire delay + router hops + contention), and metrics including packet/round-trip latency and application execution time.
- Rethinks communication networks for on-chip vs off-chip, processing-in-memory, new workloads (AI/ML, genomics, disaggregated systems), and new technologies (3D stacking, optical, chiplets), illustrated by GPU off-chip network evolution.
- Reframes computer architecture as an expanded hierarchy (problem → algorithm → program → system software → ISA → microarchitecture → logic → devices → electrons) needing cross-layer co-design.
- Introduces on-chip networks (NoCs): packet-switched 2D mesh connecting cores, caches and memory controllers; 5x5 router with routing, VC allocation, switch allocation, crossbar and virtual-channel input buffers; XY routing and FIFO/round-robin arbitration.
- Contrasts multiple networks in Tilera (TDN/MDN/IDN/UDN plus STN) and on-chip vs off-chip interconnect tradeoffs: low latency and plentiful wires on-chip, but energy, area, metal-layer and 2D-substrate constraints make large buffers and complex algorithms undesirable.
- Explains why NoC router buffers are costly (energy, area up to 75% in TRIPS, latency, complexity) and motivates bufferless deflection routing with BLESS: always forward flits, deflect contended ones, oldest-first ranking, local flow control, no deadlock/livelock.
- Evaluates BLESS (lower saturation throughput in synthetic traffic, modest slowdown but ~32–40% energy savings and 60% area savings on realistic workloads) and introduces CHIPPER's fixes: Golden Packet for cheap livelock freedom via permutation-network routing instead of full age sort.

# L2 detail

- `#L1-L19` — Lecture 24 title page (On-Chip Networks & Router Design, ETH Fall 2025) and the opening of the interconnection-network recap.
- `#L20-L111` — Interconnection network basics (topology, routing, buffering/flow control) and buffered flow control: store-and-forward vs wormhole, head-of-line blocking and virtual channels, plus credit-based, XON/XOFF, and ACK/NACK flow-control schemes.
- `#L112-L274` — Network performance: latency vs injected load, saturation throughput, ideal and actual latency formulas (Manhattan distance, hops, contention), topology-specific load-latency curves, Grot et al. Express Cube/MECS and Kilo-NoC references.
- `#L275-L337` — Performance metrics (packet/round-trip latency, throughput, application and system performance) and motivation to rethink communication networks for on-chip, PIM/storage, evolving workloads and new technologies.
- `#L338-L478` — GPU off-chip network evolution (NVIDIA Blackwell), the expanded-view computer architecture hierarchy and cross-layer co-design, and today's changing computing landscape from software and technology pressures.
- `#L479-L638` — On-chip network organization: 2D mesh of processing elements and routers, router microarchitecture (routing computation, VC allocator, switch allocator, 5x5 crossbar, buffered input ports with VCs), and common XY routing/arbitration/VC choices.
- `#L639-L777` — Tilera's five on-chip networks (four packet-switched TDN/MDN/IDN/UDN plus circuit-switched STN), and on-chip vs off-chip interconnect advantages, constraints, cost model and workload differences, with related references.
- `#L778-L946` — NoC router buffer costs and bufferless-routing motivation: BLESS always forwards flits, deflects on contention (hot-potato routing), uses oldest-first flit ranking and productive-port prioritization, local injection, deadlock/livelock freedom.
- `#L947-L1046` — BLESS advantages/disadvantages and synthetic-trace evaluation showing lower saturation throughput than buffered baselines under uniform random injection.
- `#L1047-L1238` — BLESS homogeneous workload evaluation (milc, perfect caches): small slowdown, self-throttling, ~40% energy improvement, 60% area savings, conclusions, and the ISCA'09 citation.
- `#L1239-L1360` — Open problems in bufferless deflection routing (livelock, router complexity, high-load performance, QoS/fairness), CHIPPER motivation and high-level bufferless router architecture, plus complexity costs: age sorting/allocation and reassembly buffers.
- `#L1361-L1500` — Why oldest-first age priorities are expensive (sorting network and sequential port allocation, 43% longer critical path) and the Golden Packet insight: a partial order with one prioritized flit rotating through IDs suffices for livelock freedom.
