---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.19.part.txt
source_type: text
source_lines: 2041
part: 19
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Appendix D TOC and chapter opening — Lists sections D.1–D.11 and the case studies by Arpaci-Dusseau, then opens "Storage Systems" with epigraphs from Al Hoagland and George Gilder about magnetic disks and storage growth.
- D.1 Introduction — Argues that the shift from computation to information makes storage central, held to a higher dependability standard than processors. Introduces dependability, queuing theory for throughput vs. response time, and the operating system's role in determining which storage features are used.
- D.2 Advanced Topics in Disk Storage — Covers areal density growth (29%→100%→30%/yr, 400 Gbits/in² in 2011), the DRAM–disk access-time/cost gap (Figure D.1), Flash as nearest challenger, the failure of the sector-track-cylinder model under intelligent interfaces, buffers, caches and command queues (Figure D.2). Also covers disk power scaling with diameter⁴·⁶, RPM²·⁸ and platter count, SATA vs. SAS tradeoffs (Figure D.3), and disk arrays: RAID 0–5 (Figure D.4), RAID 10 vs. 01, RAID 6 and NetApp RAID-DP row-diagonal parity (Figure D.5), plus IBM EVEN-ODD.
- D.3 Definition and Examples of Real Faults and Failures — Uses Laprie and Gray–Siewiorek terminology: fault → latent error → error → failure, with dependability defined as justified reliance on delivered service. Classifies faults by cause (hardware, design, operation, environmental) and duration (transient, intermittent, permanent), then examines real data: Berkeley's Tertiary Disk (Figure D.6), Tandem (Figure D.7), operator-error studies (Murphy & Gent; FCC outage reports). Concludes human operators are the dominant source of failures in large systems.
- D.4 I/O Performance, Reliability Measures, and Benchmarks — Defines I/O-specific measures (diversity, capacity) plus response time/throughput using the producer-server model (Figure D.8); shows the throughput–latency knee (Figure D.9) and user transaction time (entry + system response + think time, Figure D.10). Surveys benchmarks: TPC (TPC-C, tpmC, audited price-performance, Figures D.11–D.12), SPEC SFS/SFS97_R1 (Figure D.13), SPECMail, SPECWeb, and dependability benchmarks via fault injection comparing Linux, Solaris and Windows software RAID (Figure D.14).
- D.5 A Little Queuing Theory — Introduces steady-state black-box analysis and Little's law (mean tasks = arrival rate × mean response time), defines Time_server/Time_queue/Time_system, Length_queue/Length_server/Length_system, and server utilization (= arrival rate × service time). Develops random-variable statistics (weighted mean, variance, C²), the Poisson/exponential model (C=1) and average residual service time, then derives M/M/1 Time_queue = Time_server × Util/(1−Util) and Length_queue = Util²/(1−Util), works examples (40 IOPS, 20 ms disk → 100 ms response; 10 ms disk → 16.7 ms), and extends to the M/M/m multiple-server model with worked two-disk example (Figure D.17).
- D.6 Crosscutting Issues — Notes point-to-point links and switches replacing parallel I/O buses (Figure D.18), distinguishes block servers from filers/NAS (logical unit, physical volume, logical volume; NFS/CIFS), and explains synchronous vs. asynchronous I/O, where asynchronous I/O parallels out-of-order CPU caches with multiple outstanding events.
- D.7 Designing and Evaluating an I/O System—The Internet Archive Cluster — Presents a 7-step I/O design methodology (devices, physical requirements, cost, reliability, processor demands, memory/bus demands, performance/availability assessment) and applies it to the Internet Archive's PetaBox GB2000 cluster (40 nodes/rack, 80 TB, Figure D.19). The worked example computes max IOPS per link (CPU 6667, memory 133k/42.5k, PATA bus 8300/2700, ATA controller 5000/2000, disks 77/73, network 7812/2500), finds disks the bottleneck, costs the rack at ~$84,500 (~$1000/TB, ~$7/IOPS), and calculates rack MTTF ≈ 531 hours using component failure-rate summation.

# L2 detail

- `#L1-L27` — Appendix D table of contents (D.1–D.11, D-2 to D-49), "Storage Systems" title page, and Hoagland/Gilder epigraphs.
- `#L28-L50` — D.1 Introduction: Information Age shift, storage dependability imperative, queuing theory and OS role.
- `#L51-L126` — D.2 disk storage: areal density definition and historical growth rates, DRAM vs. disk gap (Figure D.1 cost/access-time plot), Flash memory characteristics and wear limits.
- `#L127-L169` — D.2 conventional sector-track-cylinder model breakdown: ATA/SCSI intelligent interfaces, serpentine logical blocks, buffers/caches/command queues (Figure D.2 queue-depth throughput).
- `#L170-L200` — Disk Power: motor power formula (diameter, RPM, platter count), SATA vs. SAS 3.5-inch drive comparison (Figure D.3), power and cost-per-IOPS tradeoffs.
- `#L201-L283` — Advanced Topics in Disk Arrays: striping rationale, redundancy and MTTR/MTTF, RAID definition, RAID levels 0–5 behavior and overheads (Figure D.4 table).
- `#L284-L294` — RAID 10 versus RAID 01 (striped mirrors vs. mirrored stripes) terminology and layout.
- `#L295-L376` — RAID 6: double-failure motivation, NetApp row-diagonal parity / RAID-DP (Figure D.5, p=5 example, p=257 scaling), IBM EVEN-ODD and three-failure extensions.
- `#L377-L449` — D.3 fault/error/failure definitions: dependability statement, latent error and error latency, fault-effect chain, four fault causes, transient/intermittent/permanent durations.
- `#L450-L491` — Berkeley's Tertiary Disk case study: 20-PC, 368-disk art image server, component failure rates vs. assumptions (Figure D.6), transient-first failures.
- `#L492-L514` — Tandem fault data: hardware/maintenance improvement, software as 62% of outages by 1989, Gray's conclusions on underreporting.
- `#L515-L572` — Other operator-fault studies: Murphy & Gent reboot-prompt data (VAX operator faults 15%→52%), Figure D.7 Tandem fault breakdown.
- `#L573-L599` — FCC outage reports (Kuhn; Enriquez) showing human causes rising to two-thirds of outage minutes, plus D.3 synthesis: operator faults dominate, simplify management or tolerate errors.
- `#L600-L640` — D.4 I/O performance measures (diversity, capacity, response time vs. throughput, interference), producer-server model (Figure D.8).
- `#L641-L693` — Throughput versus response time curve (Figure D.9 knee, 11% throughput at minimum latency), interactive transaction time components and response-time effects on user think time (Figure D.10).
- `#L694-L741` — Transaction-processing benchmarks: TP/OLTP I/O-rate focus, TPC-C order-entry workload and tpmC, TPC's audited price-inclusive scale-with-throughput methodology (Figures D.11, D.12).
- `#L742-L769` — SPEC system-level benchmarks: SFS/SFS97_R1 NFS read/write mix and 40 ms response cap, SPECMail2001, SPECWeb2005 workloads.
- `#L770-L895` — Dependability benchmarks and fault injection: RAID reconstruction vs. performance tradeoff, Linux/Solaris/Windows software RAID policies, boot/log transient handling (Figures D.13, D.14).
- `#L896-L995` — D.5 queuing theory introduction: black-box model (Figure D.15), steady-state assumptions, Little's law statement and derivation.
- `#L996-L1075` — Queuing definitions (Time_server, Time_queue, Time_system, Length_server, Length_queue, Length_system, λ, μ), server utilization, FIFO queue discipline, single-disk utilization example (Figure D.16).
- `#L1076-L1247` — Random variables: histograms, weighted arithmetic mean, variance, squared coefficient of variation C², exponential distribution and Poisson pmf, average residual service time formula.
- `#L1248-L1348` — Derivation of M/M/1 average queue time from residual service time: Time_queue = Time_server × Util/(1−Util).
- `#L1349-L1439` — Length_queue derivation (Util²/(1−Util)), queuing theory caveats, M/M/1 assumptions, reasons for exponential distribution.
- `#L1440-L1503` — Worked queuing examples: 40 IOPS 20 ms disk (util 0.8, 80 ms queue, 100 ms response) and 10 ms disk (util 0.4, 6.7 ms queue, 16.7 ms response).
- `#L1504-L1701` — M/M/m multiple-server model: utilization, Prob_0tasks, Prob_tasks≥servers, Time_queue formulas and two-disk example (23.8 ms response), limits of multi-queue models (Figure D.17).
- `#L1702-L1715` — D.6 point-to-point links and switches replacing buses: Moore's law cost effects, per-direction bandwidth doubling.
- `#L1716-L1756` — Block servers versus filers: logical unit vs. physical/logical volume, file abstraction in server vs. NAS/filer, NFS/CIFS, Figure D.18 bus replacements.
- `#L1757-L1771` — Asynchronous I/O and operating systems: synchronous blocking vs. non-blocking requests, parallelism analogous to out-of-order CPU caches.
- `#L1772-L1822` — D.7 I/O system design methodology: balancing bottlenecks, expansibility, seven-step design checklist, cost/performance/availability goal setting.
- `#L1823-L1854` — The Internet Archive cluster: Wayback Machine history, petabyte scale and 20 TB/month growth, PetaBox GB2000 1U node specs, 40-node 80 TB VME rack, 12 racks per petabyte.
- `#L1855-L1872` — Cost and performance assumptions for the cluster: node component costs, disk specs, switch cost, MIPS, instruction counts per I/O and message, I/O sizes.
- `#L1873-L1981` — Worked IOPS evaluation for the 80 TB rack: CPU/memory/PATA bus/ATA controller/disk/network limits, disk bottleneck (~11.7k–12.3k IOPS), rack cost (~$84,500, ~$1000/TB, ~$7/IOPS), Figure D.19 rack photo.
- `#L1982-L2041` — MTTF calculation for the TB-80 cluster: component failure rates sum to 1882 per 10⁶ hours → MTTF ≈ 531 hours, failure distribution (~70% disks, ~20% fans/power supplies), replication across three sites.
