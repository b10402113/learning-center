---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.20.part.txt
source_type: text
source_lines: 1045
part: 20
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- D.8 Putting It All Together: NetApp FAS6000 Filer — Case study of a storage appliance built on AMD Opteron processors linked by HyperTransport, running the NetApp software stack (NFS, CIFS, RAID-DP, SCSI/iSCSI). Details its I/O (8 Fibre Channel ports, 6 Gigabit Ethernet links, PCI Express/PCI-X slots), capacity limits (672 drives with 294 TB usable, up to 1008 drives with 441 TB under RAID-DP), and clustered failover with mirrored NVRAM logs.
- D.9 Fallacies and Pitfalls — Five misconceptions with evidence: components do not fail fast (Tertiary Disk logs show drives acting strangely for hours to a week, Fig. D.20); "five nines" availability is marketing (well-managed servers give 99%–99.9%, Fig. D.21); function placement affects reliability (software RAID vs hardware); OS disk scheduling is inferior to the drive's own scheduler (4-read example completes in 3/4 revolution vs 3 revolutions, Fig. D.22); average seek is not one-third of cylinders (seek time is nonlinear, Chen–Lee square-root model, Figs. D.23–D.24 show strong locality).
- D.10 Concluding Remarks — Storage is the critical resource as servers become commodities; the dominant challenges are dependability (reliability and availability) and maintainability, noting customers spend $6–$8 on operation per $1 of purchase.
- D.11 Historical Perspective and References — Points to online Section M.9 for the history of disks, RAID, and databases; introduces the seven case studies with exercises by Arpaci-Dusseau and Arpaci-Dusseau.
- Case Study 1: Deconstructing a Disk — Uses the Skippy algorithm (increasing-stride seeks on the raw device) to infer minimal transfer time, rotational latency, head-switch time, cylinder-switch time, and number of heads from the four-line time-vs-distance graph (Fig. D.25); Exercises D.1–D.3.
- Case Study 2: Deconstructing a Disk Array — Defines block, chunk, stripe, and pattern, then uses the Shear algorithms (random requests to raw device) to infer pattern size, chunk size, and chunk-to-disk layout via timing (Figs. D.26–D.29); Exercises D.4–D.7.
- Case Study 3: RAID Reconstruction — Distinguishes offline and online reconstruction, relates MTTR to MTDL, and defines performability as state performance times state probability; models six-disk RAID 4/RAID-DP with given disk and bus parameters; Exercises D.8–D.14.
- Case Study 4: Performance Prediction for RAIDs — Applies queuing theory: RAID 0 as N M/M/1 queues, RAID 1 as M/M/2 (reads) or M/M/1 (writes), RAID 4 as N−1 queues (reads) or one M/M/1 bottlenecked on parity; service time modeled as 5 ms × space utilization; Exercises D.15–D.18.
- Case Study 5: I/O Subsystem Design — Budget-constrained ($28,000, ≥1 TB) design with CPUs, SCSI buses/controllers, enclosures, and disks with MTTF data; optimize for IOPS, then for reliability with RAID 10/01 and full-component fault tolerance; Exercises D.19–D.23.
- Case Study 6: Dirty Rotten Bits — Bit rot detection via checksums (MD5, 20 bytes per 4 KB block) with recovery via mirroring or parity; analyzes space overhead over empirical PC file-size distributions, scrubbing frequency, and I/O penalties; Exercises D.24–D.27 include building a checksum/parity tool and repair program.
- Case Study 7: Sorting Things Out — External (disk-to-disk) sort benchmark: one-pass vs two-pass sorts, system configuration for peak time, cost-performance under a $2000 budget and PennySort, amortizing seek/rotation overhead by larger reads, and implementing an external sort against the Datamation record; Exercises D.28–D.31.

# L2 detail

- `#L1-L48` — D.8 Putting It All Together: NetApp FAS6000 Filer — hardware, I/O, capacity, and clustered failover of the NetApp filer case study.
- `#L49-L60` — D.9 Fallacy: Components fail fast — Tertiary Disk evidence that components degrade before failing (with Figure D.20 caption).
- `#L61-L100` — D.9 Fallacy: "five nines" availability (HP/Microsoft examples, typical 99%–99.9%, Figure D.21 caption) and Pitfall: function placement affects reliability (software RAID).
- `#L101-L129` — D.9 Fallacy: OS is the best place to schedule disk accesses — four-read example contrasting host-ordered vs drive-ordered queue (Figure D.22).
- `#L130-L178` — D.9 Fallacy: average seek is one-third cylinders — non-linear seek model (Chen & Lee square-root equation), arm acceleration/settle, and temporal/spatial locality.
- `#L179-L182` — D.10 Concluding Remarks (opening) — storage is king, servers become peripheral; quote from Infoworld/IBM sales estimate.
- `#L183-L291` — Figures D.23–D.24 — graphs and captions for naive vs new seek-time formula (a, b, c parameters) and measured seek-distance distributions for UNIX time-sharing and business workloads.
- `#L292-L310` — D.10 Concluding Remarks (continued) — dependability, maintainability, $6–$8 operating cost per $1 purchase, redundancy at higher levels.
- `#L311-L316` — D.11 Historical Perspective and References — pointer to online Section M.9 and case-study authorship credit.
- `#L317-L406` — Case Study 1: Deconstructing a Disk — Skippy algorithm, code listing, Exercises D.1–D.3, Figure D.25 results.
- `#L407-L443` — Case Study 2: Deconstructing a Disk Array (intro) — block/chunk/stripe/pattern definitions and Shear pattern-size algorithm and code.
- `#L444-L555` — Case Study 2 Exercises D.4–D.7 — pattern size (Fig. D.26), chunk size (Fig. D.27), chunk layout (Fig. D.28), RAID 5 Left-Asymmetric graph task.
- `#L556-L604` — Case Study 3: RAID Reconstruction (intro) — offline vs online reconstruction, MTTR/MTDL, performability, Figure D.29 layout, six-disk assumptions.
- `#L605-L640` — Case Study 3 Exercises D.8–D.14 — RAID 4 layout, reconstruction time, MTDL, performability, RAID-DP reconstruction steps.
- `#L641-L686` — Case Study 4: Performance Prediction for RAIDs (intro) — queuing models per RAID level, block layout effect, service-time model, workload parameters.
- `#L687-L729` — Case Study 4 Exercises D.15–D.18 — single disk, RAID 0, RAID 1 read-only and write-only queuing analysis.
- `#L730-L758` — Case Study 5: I/O Subsystem Design (intro) — component costs/MTTFs, workload assumptions, $28,000 budget and 1 TB capacity requirements.
- `#L759-L789` — Case Study 5 Exercises D.19–D.23 — IOPS-optimized design, configuration/cost/MTTF, RAID 10 vs RAID 01, reliability-optimized design.
- `#L790-L832` — Case Study 6: Dirty Rotten Bits (intro) plus Exercise D.24 — bit rot, checksums and redundancy, MD5/parity scheme, file-size distribution space overhead.
- `#L833-L877` — Case Study 6 Exercises D.25–D.26 — disk scrubbing rate and bit-flip limits; write/read traffic and latency overhead of checksums.
- `#L878-L914` — Case Study 6 Exercise D.27 — build/repair/corrupt tool specification, MD5 128-bit fingerprint, XOR parity C code.
- `#L915-L982` — Case Study 7: Sorting Things Out (intro) plus Exercise D.28 — external sort one-pass/two-pass, peak-performance machine configuration table and bottleneck analysis.
- `#L983-L1000` — Case Study 7 Exercise D.29 — cost-performance sorting under a $2000 budget (PennySort amortization).
- `#L1001-L1025` — Case Study 7 Exercise D.30 — amortizing seek and rotational overhead with larger reads in merge phase; disk efficiency ratios.
- `#L1026-L1045` — Case Study 7 Exercise D.31 — implement an external sort with generate/check tools, serial keys, optimizations, and Datamation sort record.
