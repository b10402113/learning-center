---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.22.part.txt
source_type: text
source_lines: 2694
part: 22
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix F front matter and contents — Lists Appendix F's sections F.1–F.13 (Introduction, Interconnecting Two Devices, Connecting More than Two Devices, Network Topology, Network Routing/Arbitration/Switching, Switch Microarchitecture, Practical Issues, Examples, Internetworking, Crosscutting Issues, Fallacies and Pitfalls, Concluding Remarks, Historical Perspective) and the chapter title/credits (revised by Pinkston, Duato) with four epigraphs on interconnection networks.
- F.1 Introduction — Defines the interconnection network (also network, communication subnet/subsystem) as the heart of parallel architecture, connecting end nodes (device + HW/SW interface + link) as shown in Figure F.1. Groups networks into four domains by device count and distance: on-chip networks (OCNs, tens to hundreds of devices, cm, custom like Intel Teraflops/SCCC, Tilera TILE-Gx, standards CoreConnect/AMBA), system/storage area networks (SANs, hundreds to thousands, meters, InfiniBand 120 Gbps over 300 m), local area networks (LANs, thousands, km, Ethernet), and wide area networks (WANs, millions, thousands of km, ATM) — plotted together in Figure F.2. States the architect's goal: lowest-cost network transferring maximum information in minimum time, and outlines the top-down "peel the black box" organization of the appendix.
- F.2 Interconnecting Two Devices — Models the network as dedicated bidirectional links (Figure F.3). End-node network interfaces compose/process messages (request/reply with payload, header/trailer control bits, port numbers, message ID, sequence numbers; Figure F.4 packet format), split messages into packets at the MTU, and implement protocols, CRC, timers, TCP offload, OS bypass/zero-copy, and explicit send/receive/acknowledge steps.
- F.2 media, flow control, and error handling — Covers physical media and form factors across domains (copper on-chip layers to 4b5b/line coding, Category 5E, coax, multimode/single-mode fiber, WDM), packet transport, reliability mechanisms, and flow control. Compares Xon/Xoff (Stop & Go, less control traffic) vs credit-based flow control (less than half the buffer), distinguishes lossless (OCNs/SANs) from lossy (LANs/WANs) networks and their implications for routing, deadlock, and performance, and covers checksums, acknowledgments, and timer-based retransmission. Includes a worked example computing credits/buffer vs distance (1 credit at 1 cm/1 m, 10 at 100 m, 1000 at 10 km for 8 Gbps, 100-byte packets at 2/3 c).
- F.2 latency and effective bandwidth — Precisely defines bandwidth, aggregate/effective bandwidth (throughput), time of flight, transmission time, transport latency, and sending/receiving overhead; gives Latency = Sending overhead + Time of flight + Packet size/Bandwidth + Receiving overhead. A worked example computes latency across OCN/SAN/LAN/WAN showing propagation delay dominates LAN/WAN. Then models link pipelining with BW_LinkInjection = Packet size / max(Sending overhead, Transmission time), BW_LinkReception analogously, and Effective bandwidth = 2·Packet size / max(Overhead, Transmission time); introduces the three-bottleneck network pipe (BW_NetworkInjection, BW_Network, BW_NetworkReception) and an example plotting bandwidth vs packet size for the four domains (Figure F.6). Notes commercial high-performance systems referenced in Figure F.7.
- F.3 Connecting More than Two Devices — Introduces topology ("what paths are possible?"), routing ("which paths are valid?"), arbitration ("when are paths available?"), and switching ("how are paths allocated?"), which must all exist in any network with more than two devices. Contrasts shared-media networks (bus, half/full duplex, central vs distributed arbitration, carrier sensing, collision detection, random backoff, token passing, broadcast/multicast vs unicast; Figure F.8a) with switched-media networks (switch fabric of point-to-point links, higher aggregate bandwidth, routing→arbitration→switching order; Figure F.8b), and compares their scalability, cost, capacitance effects, and pipelining limits. Extends the latency expression with routing/arbitration/switching times (T_R, T_A, T_S), notes contention delay is excluded, introduces the average reception factor σ, and gives Effective bandwidth = min(N·BW_LinkInjection, BW_Network, σ·N·BW_LinkReception). A scaling example from N = 4 to 1024 (Figures F.9, F.10) shows shared-media bandwidth is flat while switched-media scales; discusses why switched networks (e.g., PCIe replacing PCI-X) dominate today.
- F.4 Network Topology — Defines network topology (switches, links, end nodes; full access/connectedness; point-to-point links) and hop count history. Covers centralized switched networks / indirect networks: crossbar (N² crosspoints), multistage interconnection networks (MINs, N log N), Omega with perfect-shuffle exchange (N/2 log₂ N switches), with a cost example comparing crossbar vs 2×2/4×4/16×16 MINs for 4096 nodes; then blocking, rearrangeably nonblocking networks, Clos and Beneš topologies, folded Beneš, and fat trees (the commercial topology of choice). Covers distributed switched networks / direct networks: fully connected (cost example vs crossbar), rings, k-ary n-cubes (mesh, torus, hypercube; torus-vs-fat-tree cost example), packaging/dimension limits (Blue Gene/L 3D torus), pin-out and bisection bandwidth definitions, and a 64-node topology comparison table (Figure F.15). Derives topology-aware latency with hop count d and effective bandwidth with bisection traffic fraction g: BW_Network = BW_Bisection/g; a NEWS-pattern example compares bus, ring, 2D mesh, 2D torus, hypercube, fully connected, and fat tree (Figure F.16 lists commercial topology attributes).
- F.5 Network Routing, Arbitration, and Switching — Routing: livelock, deadlock (avoidance vs recovery, Duato's protocol), dimension-order/e-cube routing, virtual channels, adaptive routing, example on turns and the Turn Model (west-first, negative-first, north-last), fat-tree LCA/self-routing, up*/down* routing, and source vs distributed routing. Arbitration: two-phase (request/grant), three-phase (+acknowledgment), iterative arbiters to improve matching and utilization (Figure F.18). Switching: circuit switching (and pipelined circuit switching), store-and-forward packet switching, cut-through (virtual cut-through and wormhole/flits, buffered wormhole), and virtual-channel multiplexing. Impact on performance: cut-through latency equation, routing/arbitration/switching efficiency factor ρ in BW_Network = ρ·BW_Bisection/g, and Effective bandwidth including ρ; an example comparing deterministic vs adaptive routing on a 4096-node 3D torus with 2/4 virtual channels (Figure F.19) computes ρ = 86% vs 74%, with Figure F.20 listing commercial SAN techniques.

# L2 detail

- `#L1-L36` — Appendix F TOC (sections F.1–F.13, exercises, references), chapter title page, reviser credits, and epigraphs
- `#L37-L107` — F.1 Introduction: why interconnection networks matter, devices/links/figure F.1 components, latency/bandwidth/queuing overview, appendix goal
- `#L108-L170` — F.1 Interconnection Network Domains: OCN, SAN, LAN, WAN definitions, examples, standards, and design goal
- `#L171-L215` — F.1 Approach and Organization of the Appendix (top-down black-box approach, section roadmap) and Figure F.2 domain plot
- `#L216-L231` — F.2 Interconnecting Two Devices: intro to dedicated-link model and end-node functions (Figure F.3)
- `#L232-L295` — Network Interface Functions: message composition, payload/header/trailer, message types, protection/ports, Figure F.4 packet format
- `#L296-L354` — Additional end-node functions: MTU, packets/datagrams, message ID, sequence number, protocols, CRC, TCP offload, OS bypass/zero-copy, send/receive/ack steps
- `#L355-L424` — Basic network structure: media and form factors, packet transport, flow control overview, Xon/Xoff vs credit-based
- `#L425-L465` — Example: minimum credits and buffer space vs link distance; Xon/Xoff buffer comparison
- `#L466-L509` — Lossless vs lossy networks and domain implications; error detection, acknowledgments, timers, protocol issues
- `#L510-L602` — Characterizing Performance: bandwidth/effective bandwidth/time-of-flight/transmission/latency/overhead definitions, latency equation (Figure F.5)
- `#L603-L686` — Example: total packet latency across OCN, SAN, LAN, WAN domains; propagation delay dominance discussion
- `#L687-L797` — Link pipelining, BW_LinkInjection/BW_LinkReception equations, effective bandwidth for two devices, parallel interface processing
- `#L798-L882` — Example: effective bandwidth vs packet size for the four domains (Figure F.6); pipe model, three bandwidths, Figure F.7 commercial systems
- `#L883-L901` — F.3 Connecting More than Two Devices: intro
- `#L902-L956` — Additional Network Structure and Functions: topology, routing, arbitration, switching definitions and responsibilities
- `#L957-L1026` — Shared-Media Networks: bus, duplex modes, centralized/distributed arbitration, carrier sensing, collision detection/backoff, token passing, broadcast/multicast, Figure F.8(a)
- `#L1027-L1054` — Switched-Media Networks: switch fabric, point-to-point links, bandwidth advantage, routing/arbitration/switching order, Figure F.8(b)
- `#L1055-L1077` — Comparison of Shared- and Switched-Media Networks: cost vs scalability, capacitance, pipelining, aggregate bandwidth
- `#L1078-L1195` — Characterizing Performance for N devices: latency with T_R/T_A/T_S, contention caveat, reception factor σ, effective bandwidth expression
- `#L1196-L1322` — Example: latency and effective bandwidth vs N for shared vs switched media (Figures F.9, F.10) and why switches won
- `#L1323-L1379` — F.4 Network Topology: intro, topology definition, connectivity, hop count, commercial topology landscape
- `#L1380-L1417` — Centralized Switched Networks: crossbar limits, MINs, Omega network, N log N complexity, indirect networks
- `#L1418-L1542` — Example: cost of single crossbar vs MINs (2×2, 4×4, 16×16) for 4096 nodes; Figure F.11 crossbar and Omega
- `#L1543-L1578` — MIN blocking, rearrangeably nonblocking networks, Clos and Beneš topologies, middle-stage recursion
- `#L1579-L1673` — Folded Beneš / bidirectional MINs, fat tree derivation, switch counts, commercial fat-tree use (Figure F.12)
- `#L1674-L1694` — Distributed Switched Networks: direct networks, distributed switches, fully connected topology
- `#L1695-L1731` — Example: fully connected vs crossbar relative switch and link costs; nonblocking equivalence
- `#L1732-L1773` — Ring topology, bidirectional rings, hop counts; mesh, torus, hypercube definitions; Figure F.13 ring
- `#L1774-L1859` — Example: torus vs fat tree relative costs; switch size trade-offs; bristling; Figure F.14 direct topologies
- `#L1860-L1939` — k-ary n-cubes, dimension limits/packaging (Blue Gene/L 3D torus), pin-out, bisection bandwidth definition, Figure F.15 64-node topology table
- `#L1940-L2059` — Effects of Topology on Network Performance: hop-count latency equation, blocking, bisection traffic fraction g, topology-aware effective bandwidth
- `#L2060-L2161` — Example: NEWS communication pattern on bus, ring, 2D mesh, 2D torus, hypercube, fully connected, fat tree; caveats; Figure F.16 commercial topology attributes
- `#L2162-L2173` — F.5 Network Routing, Arbitration, and Switching: section intro
- `#L2174-L2308` — Routing: livelock, deadlock (avoidance/recovery), DOR/e-cube, virtual/physical channels, Duato's protocol, adaptive routing, Figure F.17 deadlock vs DOR
- `#L2309-L2374` — Example: eliminated turns for DOR, Turn Model, west-first/negative-first/north-last; fat-tree LCA/self-routing; up*/down*; source vs distributed routing
- `#L2375-L2428` — Arbitration: fairness, SLQ, round-robin, two-phase and three-phase arbitration, iterative arbitration, Figure F.18
- `#L2429-L2500` — Switching: circuit and pipelined circuit switching, store-and-forward, cut-through, virtual cut-through vs wormhole (flits), buffered wormhole, virtual channels
- `#L2501-L2565` — Impact on Network Performance: cut-through latency expression, efficiency factor ρ in BW_Network and effective bandwidth; discussion of traffic dependence
- `#L2566-L2694` — Example: deterministic vs adaptive routing on a 4096-node 3D torus, 2/4 virtual channels (Figure F.19); efficiency ρ = 86% vs 74%; Figure F.20 commercial SAN techniques and closing note
