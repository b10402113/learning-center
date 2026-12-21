---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.24.part.txt
source_type: text
source_lines: 1463
part: 24
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Density-Optimized vs. SPEC-Optimized Processors — Collocation sites charge by network bandwidth, floor space, and power, so performance per watt or per cubic foot can matter more than per-chip speed. Desktop processors burned up to 130 W in 2006 while the 25 W Pentium M delivered near-desktop performance; examples include Google's racks of 80 Pentium III 1-GHz machines and blade servers (HP ProLiant BL10e G2, Fujitsu Primergy BX300) built from mobile processors. An inset Figure F.38 diagrams the IP and TCP header fields (20-byte standard headers, sliding window, piggyback acknowledgment, TTL, identification/fragment fields, IPv6).
- Smart Switches vs. Smart Interface Cards — The intelligence can sit in the switch or in the network interface card; making one smarter makes the other simpler and cheaper. Ethernet put a cheap interface in every machine with simple switches for small configurations; Myrinet uses dumb switches that forward on the first header byte and puts intelligence and reconfiguration in the NICs; InfiniBand mixes inexpensive target channel adapters (TCAs) with host channel adapters (HCAs) and switch routing tables, as summarized in Figure F.39.
- Protection and User Access to the Network — Safe cross-network communication without OS involvement in the common case is illustrated by the Cray T3D's global address space, where TLB checks protect loads/stores and a block transfer engine (BLT) handles larger transfers only after an OS range check. Figure F.40 shows BLT reads reach 140 MB/sec for large (512 KB) transfers while simple loads win at 8 KB or less; writes peak at 90 MB/sec (memory-bus limited) with BLT matching stores only at 2 MB.
- Efficient Interface to the Memory Hierarchy vs. the Network — SPECint/SPECfp reward deep on-chip memory hierarchies, which also delays network access, making interconnect latency worse in newer machines. The comparison of a 40-MHz SPARCstation-2, a 50-MHz SPARCstation-20 without external cache, and one with external cache shows S-bus access times rising from 200 ns to 500 ns to 1000 ns despite increasing SPECint95 performance.
- Compute-Optimized Processors vs. Receiver Overhead — Message reception involves interrupts (pipeline flush and restart) and cache-miss-speed status/data reads; as processors become more superscalar and faster, lost instruction-issue opportunities per received message become a growing cost.
- F.11 Fallacies and Pitfalls — A long list of myths: networks still need improvement; bisection bandwidth is a performance not a cost constraint (pins are the real limit); raw bandwidth alone mispredicts performance (10-Mbit Ethernet beats 155-Mbit ATM for NFS small payloads, 1.2x overall); insufficient reception bandwidth (Blue Gene/L 7-bit injection, 12-bit reception); fast NICs behind a slow I/O bus (PCI-X 10-GbE cards); zero-copy still copies into NIC memory; ignoring software overhead (CM-5 20 µs software vs 0.5 µs hardware; Paragon initial 250 µs; Blue Gene/L ~3 µs, mostly software); MINs vs. direct networks cost; low-dimensional vs. hypercube performance; wormhole vs. virtual cut-through; virtual-channel limits in VCT; adaptive routing and reordering (eager vs. rendezvous protocols); adaptive routing and fault tolerance (Cray T3E direction-order routing); end-to-end argument (Saltzer, Reed, Clark 1984, MIT gateway checksum failure); and relying on TCP/IP everywhere (rule of thumb ~1 MHz processor per Mbit/sec).
- F.12 Concluding Remarks — Interconnect design spans on-chip, board, system, and global scales and must transfer maximum information in minimum time under cost/power constraints, using topology, routing, arbitration, switching, and flow control. The design is end-to-end: injection links, reception links, and end-point interfaces are as important as the fabric, and on-chip network interfaces and cores dedicated to communication (as in Blue Gene/L) point to the future. Includes acknowledgments naming contributors to the previous edition.
- F.13 Historical Perspective and References — Introductory reading list (Davie/Peterson/Clark, Kurose/Ross, Duato/Yalamanchili/Ni, Dally/Towles, Pinkston, Jantsch/Tenhunen) followed by domain histories.
- History: Wide Area Networks — ARPANET (1969, ARPA), failure-tolerant TCP/IP from Cerf and Kahn (mid-1970s), Internet host growth (100 networks in 1975 to 50,000 in 1995 and 350M hosts by 2005), WWW (Berners-Lee 1989) and Mosaic (Andreessen 1992), ATM's rise and collapse against TCP/IP and Ethernet, WDM fiber bandwidth growth, and RISC-like multithreaded network processors for IP routing.
- History: Local Area Networks — Xerox PARC's Alto and Ethernet (Metcalfe and Boggs 1976), initially 3 Mbit/sec with 50 µs round-trip microcode and CSMA/CD from ham-radio experience; 10-Mbit standard from DEC/Intel/Xerox and IEEE 802.3; failed challengers FDDI, ATM, and InfiniBand; Ethernet's extension to UTP, switches, wireless, and gigabit speeds.
- History: System Area Networks — Clos's 1953 nonblocking network, early MPPs (Illiac IV 2D torus, Cosmic Cube 6-cube, Connection Machine 64K 1-bit PEs with hypercube), the shift from hypercubes to low-dimensional topologies after Dally's 1990 wire-limited model, bidirectional MINs and fat trees (Leiserson 1985, CM-5, ASCI White, Myrinet 2000, InfiniBand, Quadrics), and innovations in deadlock handling, virtual cut-through and wormhole switching, virtual channels, virtual output queuing, escape channels, and pipelined links.
- History: Storage Area Networks — Fibre Channel as the dominant SAN, InfiniBand 1.0 (2000) as a PCI-bus successor competing in both clustering and storage, iSCSI over IP and Gigabit Ethernet competition, PCI-Express replacing PCI for I/O while lacking interprocessor communication, Advanced Switching Interconnect (ASI) as a possible complement, and SATA replacing parallel IDE for disks.
- History: On-Chip Networks — The move from dedicated links and shared buses to packet-routed OCNs for wire delay, modularity, fault isolation, and power; early advocates (Agarwal, Dally, Towles), wire-delay warnings (Ho, Mai, Horowitz 2001), Taylor's 5-tuple delay model, and early tiled/multicore networks favoring rings, meshes, and crossbars with wide "pinout" channels.
- Exercises — Problems F.1–F.42 covering latency/bandwidth calculations (tapes vs. FTP, Ethernet bytes in flight, payload efficiency, ATM vs. Ethernet worst-case delay), Omega-network routing and permutations, topology design with 18-port crossbars, deadlock and turn-model routing, arbitration probabilities, cut-through vs. store-and-forward, simulation of 2D torus networks, M/M/1 queuing, bandwidth matching, Internet measurement with ping/FTP, and discussion questions on denser clusters and network standards.
- References — Alphabetical bibliography of the appendix's historical and technical sources (Agarwal; Clos; Dally; Duato; Leiserson; Saltzer, Reed, and Clark; Metcalfe and Boggs; and many more).

# L2 detail

- `#L1-L84` — F.10 Crosscutting Issues for Interconnection Networks, opening and Density-Optimized Processors versus SPEC-Optimized Processors: power/floor-space costs, mobile vs. desktop processors, Google and blade-server examples, with the Figure F.38 IP/TCP header inset.
- `#L85-L104` — Smart Switches versus Smart Interface Cards: where to place network intelligence; Ethernet, Myrinet, and InfiniBand TCA/HCA trade-offs.
- `#L105-L121` — Protection and User Access to the Network: Cray T3D global address space, TLB protection, BLT transfer engine and its OS range check.
- `#L122-L164` — Efficient Interface to the Memory Hierarchy versus the Network: benchmark-driven cache hierarchies increasing interconnect latency, with Figure F.39 (switch vs. NIC intelligence) inset.
- `#L165-L287` — Compute-Optimized Processors versus Receiver Overhead: interrupt and cache-miss costs, with Figure F.40 (T3D bandwidth vs. transfer size) inset.
- `#L288-L310` — F.11 Fallacies and Pitfalls intro and Fallacy: the interconnection network is very fast and does not need to be improved.
- `#L311-L315` — Fallacy: bisection bandwidth is an accurate cost constraint of a network.
- `#L316-L342` — Pitfall: using bandwidth (especially bisection bandwidth) as the only performance measure; NFS on 10-Mbit Ethernet vs. 155-Mbit ATM example.
- `#L343-L353` — Pitfall: not providing sufficient reception link bandwidth; Blue Gene/L injection/reception asymmetry.
- `#L354-L364` — Pitfall: high-performance NICs with an inadequate I/O subsystem; PCI-X 10-GbE example.
- `#L365-L399` — Fallacy: zero-copy protocols do not require copying messages or fragments; NIC memory copies, iWarp and Cray X1E; Figure F.41 caption inset.
- `#L400-L418` — Pitfall: ignoring software overhead when determining performance; CM-5, Intel Paragon, and Blue Gene/L figures; Amdahl's law applied to networks.
- `#L419-L429` — Fallacy: MINs are more cost-effective than direct networks.
- `#L430-L439` — Fallacy: low-dimensional direct networks achieve higher performance than high-dimensional networks such as hypercubes.
- `#L440-L454` — Fallacy: wormhole switching achieves better performance than other switching techniques; comparison with virtual cut-through.
- `#L455-L473` — Fallacy: implementing a few virtual channels always increases throughput; HOL blocking in virtual cut-through, virtual output queuing.
- `#L474-L511` — Fallacy: adaptive routing causes out-of-order delivery with excessive reordering overhead; eager vs. rendezvous protocols and header-bit selection.
- `#L512-L528` — Fallacy: adaptive routing by itself always improves fault tolerance; failure detection and Cray T3E direction-order routing.
- `#L529-L557` — Pitfall: providing features only within the network versus end-to-end; Saltzer, Reed, and Clark's end-to-end argument and MIT checksum incident.
- `#L558-L584` — Pitfall: relying on TCP/IP for all networks regardless of latency, bandwidth, or software requirements; overhead rule of thumb and protocol offload.
- `#L585-L632` — F.12 Concluding Remarks and Acknowledgments: end-to-end design philosophy, on-chip interfaces, dedicated communication cores, and future outlook.
- `#L633-L649` — F.13 Historical Perspective and References: introduction and general reading list across WANs, LANs, SANs, deadlock, and OCNs.
- `#L650-L717` — History: Wide Area Networks — ARPANET, TCP/IP, Internet growth, WWW and Mosaic, ATM, WDM fiber, and network processors.
- `#L718-L760` — History: Local Area Networks — Xerox PARC Alto and Ethernet, standards, failed competitors, and Ethernet extensions.
- `#L761-L852` — History: System Area Networks — early MPPs, topology evolution, switching/deadlock/routing research, clusters and TOP500 trends.
- `#L853-L916` — History: Storage Area Networks — Fibre Channel, InfiniBand, iSCSI, PCI-Express, ASI, and SATA.
- `#L917-L957` — History: On-Chip Networks — origins, wire-delay and delay-model work, tiled multicores, and early OCN topologies.
- `#L958-L1151` — Exercises F.1–F.18: latency/bandwidth calculations and topology/routing problems (Omega network, permutations, crossbar designs, fat trees, hypercubes).
- `#L1152-L1218` — Exercises F.19–F.29: deadlock conditions, turn-model escape paths, efficiency factors, arbitration matching, cut-through timing, and network simulation experiments.
- `#L1219-L1317` — Exercises F.30–F.42: TOP500/OCN/SAN updates, M/M/1 queuing, bandwidth matching, UDP and ping/FTP measurements, Figure F.41 exercises, and discussion questions.
- `#L1318-L1463` — References: alphabetical bibliography for Appendix F.
