---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.12.part.txt
source_type: text
source_lines: 1849
part: 12
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Chapter 6 map and opening — Table of contents for Chapter 6 (sections 6.1–6.10 and case studies/exercises) plus the chapter title "Warehouse-Scale Architectures for Utility Computing" and epigraphs (Luiz Barroso "The datacenter is the computer" and Nicholas Carr's utility-computing analogy), setting up the WSC as the modern descendant of the supercomputer and the infrastructure behind cloud computing.
- 6.1 Introduction — Defines the WSC as a codesigned system of 50,000+ servers supporting Internet services, and contrasts WSC goals (cost-performance, energy efficiency, four-nines dependability, network I/O) and unique characteristics (wide workload variety, ample process/data/request-level parallelism, operational and location costs, efficiency at all utilization levels, scale) with server architecture. Includes the cluster/HPC lineage, a worked availability example showing 86% availability on 2,400 servers without redundancy, Figure 6.1 outage statistics, and how ML DSAs are pulling WSCs and HPC together.
- 6.2 Cloud Computing: The Return of Utility Computing — Traces utility computing to 1960s timesharing, lists cloud-user and cloud-provider advantages, reports Hamilton's 2006 comparison (5.7x storage, 7.1x administration, 7.3x networking cost reductions), explains cost associativity ("1,000 servers for 1 hour = 1 server for 1,000 hours") and market size (over $400B in 2021). Covers Figure 6.2's IaaS/PaaS/FaaS/SaaS stack, Figure 6.3's EC2 instance families and pricing models, AWS storage services, TEE/enclave and bare-metal security options, and TCO/utilization/reliability metrics that drive WSC design.
- 6.3 Hardware Support for Virtualization — Explains the hypervisor/VMM model (time sharing, partitioning, emulation) and virtualization benefits, then the Popek–Goldberg virtualizability theorem, why x86 violated it, and the DBT and paravirtualization workarounds. Details hardware support: VT-x root/nonroot modes, VMCS, vmlaunch/vmexit/vmcall, RISC-V H and Arm EL2/EL3 modes; memory virtualization with shadow page tables vs EPT and the 24-memory-access page walk (Figure 6.5 and an AMAT example); VT-d IOMMU DMA/interrupt remapping and posted interrupts; Xen's domains; and SGX-style confidential-computing enclaves.
- 6.4 Computer Architecture of WSCs (compute, storage) — Describes WSC facility and rack layout (RU sizing, power limits, Figures 6.6–6.8), server heterogeneity (Meta's seven server types, Figure 6.9), 1RU 2-socket and Yosemite multi-node designs (Figures 6.10–6.11), DSA servers and the NVIDIA DGX H100 (Figure 6.12), Arm-based server CPUs and CXL memory buffers, and local vs distributed storage with JBOD/JBOF arrays (Figures 6.13–6.14) and the replication vs Reed–Solomon tradeoff.
- 6.4 Networking, control plane, and programmer's view — Covers the Clos topology (TOR/leaf/spine), oversubscription and Google's Jupiter fabric (Figures 6.15–6.18), the Jupiter capacity example (98,304 vs 32,768 servers), cabling/optics and optical circuit switches (Figures 6.19–6.20), topology engineering, and centralized control planes plus RDMA. Closes with the WSC memory hierarchy (Figures 6.21–6.22), remote-latency and bulk-transfer examples, KVS/Memcached use, and the separation of compute from storage.

# L2 detail

- `#L1-L12` — Chapter 6 table of contents: sections 6.1–6.10 with page numbers and case studies/exercises credits (Amr Zaky, Parthasarathy Ranganathan).
- `#L13-L32` — Chapter opening: title "Warehouse-Scale Architectures for Utility Computing", epigraphs from Barroso and Carr, DOI and copyright lines.
- `#L33-L165` — 6.1 Introduction: WSC scale, shared goals (cost-performance, energy efficiency, dependability/redundancy, network I/O) and WSC-specific traits (workload variety, parallelism types, operational costs, location, utilization, scale and failures at 100,000 servers).
- `#L166-L197` — Worked availability example on a 2,400-server cluster (1,192 outage hours, 86% availability, zero nines) and Figure 6.1 outage/anomaly frequencies.
- `#L198-L241` — Clusters vs WSCs, HPC comparison (utilization 10–80%, heterogeneity, distributed storage), and DSAs/ML supercomputers converging WSC and HPC architectures.
- `#L242-L364` — 6.2 Cloud Computing introduction: utility computing history, five cloud-user advantages, four cloud-provider business drivers, Hamilton's 5.7x/7.1x/7.3x cost comparisons, cost associativity, and $400B market projection.
- `#L365-L417` — Cloud Computing Models: Figure 6.2 stack comparisons of traditional IT vs IaaS, PaaS/FaaS, and SaaS (managed-by-user vs managed-by-provider layers).
- `#L418-L458` — Definitions of IaaS (sliced VMs, pricing), PaaS (managed OS/middleware, EMR/EKS), FaaS/serverless (short-lived functions, zero-to-thousands scaling), and SaaS (full applications).
- `#L459-L516` — IaaS feature evolution (images, autoscaling, snapshots, replication), cloud security and multitenancy, TEEs/enclaves (SGX, TrustZone), bare-metal cloud model, and separation of compute and storage.
- `#L517-L590` — A Closer Look at IaaS Cloud Services: Figure 6.3 EC2 instance families and hourly costs, on-demand/reserved/spot/dedicated purchase options, and S3/EBS/EFS/FSx storage services.
- `#L591-L636` — Cloud Metrics and WSC Architecture Drivers: TCO, high utilization, architectural flexibility, availability/hitless upgrades, multi-region design, and public vs private clouds.
- `#L637-L720` — 6.3 Hardware Support for Virtualization introduction: Popek–Goldberg quote, virtualization history, hypervisor resource-management techniques, and benefits (aggregation, fault tolerance/live migration, scheduling, isolation).
- `#L721-L781` — What Makes an Architecture Virtualizable?: safety/equivalency/efficiency, the Popek–Goldberg theorem, x86's 17 sensitive-but-not-privileged instructions, VMware DBT and Xen paravirtualization.
- `#L782-L858` — Architectural Support for Virtualization: VT-x root/nonroot modes, VMCS, vmlaunch/vmresume/vmexit/vmcall, Figure 6.4, plus RISC-V H extension and Arm EL2/EL3/TrustZone.
- `#L859-L922` — Memory Virtualization: HPM/GPM/GVM definitions, shadow page tables, EPT hardware walks, and the 6x increase to 24 memory accesses.
- `#L923-L990` — Worked AMAT example with EPT (2.6 cycles baseline, 0.033% miss-rate target, 33.33-cycle page-walk target) and Figure 6.5 x86 extended page table translation.
- `#L991-L1064` — I/O Virtualization: hypervisor interposition vs direct access, 200 Gbps NIC/400M packets/s overhead, VT-d IOMMU DMAR and interrupt remapping, virtual APIC, and posted interrupts.
- `#L1065-L1105` — An Example Hypervisor: The Xen Project: type-1/type-2 hypervisors, paravirtualization changes (~1% of x86 code), Dom0 and driver domains, VT-x/VT-d adoption, lightweight VMs.
- `#L1106-L1150` — Confidential Computing and Secure Enclaves: threat model, cryptographic alternatives, Intel SGX enclaves, encryption, attestation, and memory encryption (IBM/AMD).
- `#L1151-L1179` — 6.4 Introduction: WSC composition (50,000–100,000 servers), rack dimensions/RU, power/cooling limits, Figures 6.6–6.8 (Google rack, cold aisle, Eemshaven facility), and Open Compute Project specs.
- `#L1180-L1237` — WSC Compute: server heterogeneity motivation, Figure 6.9 Meta's seven server types, Figure 6.10 1RU 2-socket server, and cost amortization.
- `#L1238-L1256` — Figure 6.11 Meta Yosemite v3 multi-node chassis and the BMC/NIC-sharing rationale for 1-socket servers.
- `#L1257-L1282` — DSA servers for ML training/serving, three-network topology, Figure 6.12 NVIDIA DGX H100 (8 H100 GPUs, NVLink, 10 kW).
- `#L1283-L1317` — WSC compute trends: Arm server CPUs with OOO cores, chiplets and socket power, DDR pin-rate limits, buffer chips, HBM, and CXL memory expansion/disaggregation.
- `#L1318-L1384` — WSC Storage: local storage vs distributed storage, Figures 6.13–6.14 (Meta Grand Canyon JBOD, Lightning JBOF), head nodes, failure domains, and 3x replication vs RS(9,6)/RS(14,10) overheads.
- `#L1385-L1436` — WSC Networking: 235x traffic growth (Figure 6.15), ideal crossbar and its n² cost, three-stage Clos topology introduction, and Jupiter custom switches.
- `#L1437-L1528` — Clos oversubscription (3:1), traffic engineering, fault tolerance and redundant TORs, Figures 6.16–6.17 (Clos structure, Jupiter building blocks), and newer 800G switch chip options.
- `#L1529-L1573` — Jupiter capacity example (98,304 servers at 3:1 vs 32,768 at 1:1) and Figure 6.18 six generations of Google WSC switches.
- `#L1574-L1634` — Cabling: copper vs optical links, active copper/copackaged optics, incremental leaf/spine upgrade tradeoff, and OCSs between leaf and spine (Figure 6.19).
- `#L1635-L1721` — Figure 6.20 and topology engineering: OCSs replacing spine switches, rate-agnostic direct-connect topologies, traffic-driven bandwidth allocation.
- `#L1722-L1736` — WSC control plane systems (centralized view) and transport protocols: telemetry-driven congestion control and RDMA.
- `#L1737-L1792` — The Programmer's View of a WSC: memory-hierarchy assumptions (512 GB DRAM, NVMe, HDD, 100 Gbps NIC, 48-server rack, 30-rack row) and Figures 6.21–6.22 latency/bandwidth/capacity tables.
- `#L1793-L1825` — Analysis of local vs remote storage behavior, compute/storage separation and sharding, remote DRAM latency, KVS/Memcached, RDMA (InfiniBand/RoCE), and CXL.
- `#L1826-L1849` — Two worked examples: average memory latency (11.09 µs, 100x slowdown) for 90/9/1 locality, and 1000 MB disk vs DRAM transfer times across server/rack/row.
