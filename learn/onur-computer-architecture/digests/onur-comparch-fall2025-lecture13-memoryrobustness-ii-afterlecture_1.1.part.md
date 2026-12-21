---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture13-memoryrobustness-ii-afterlecture_1.1.part.txt
source_type: text
source_lines: 1442
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- RowHammer as the first case where a simple hardware failure mechanism creates a widespread system security vulnerability: predictable bit flips in commodity DRAM exploited for privilege escalation, VM sandbox escape, data theft (crypto keys, ML parameters), and corrupting ML inference.
- Experimental foundation: the ISCA 2014 paper "Flipping Bits in Memory Without Accessing Them" (Kim+), the FPGA heater/FK infrastructure, SoftMC and DRAM Bender open-source DRAM testing platforms, and the Yaglikci 2024 thesis on scalable read-disturbance mitigation.
- Two solution classes (immediate in-field vs longer-term future-chip; seven in the ISCA 2014 paper, PARA already deployed), solution taxonomy (robust chips/ECC, higher refresh, physical isolation, reactive refresh, proactive throttling) under cost/power/performance/complexity trade-offs.
- Industry's "RowHammer is solved" claim (2018-2019, TRR with no prescribed implementation) was "security by assertion" and wrong: Revisiting RowHammer (ISCA 2020) showed HCfirst falling from ~139K (DDR3, 2014) to ~10K/4.8K (DDR4/LPDDR4, 2020), and the timeline of attacks, patches, PRAC, RowPress, VRD and ColumnDisturb.
- Industry mitigations keep failing under scrutiny: TRRespass (S&P 2020) exploits TRR's many sides; U-TRR (MICRO 2021) uncovers TRR internals using retention failures as a row-scout side channel; Chronus (HPCA 2025) analyzes DDR5 PRAC/RFM, its 6% performance overhead, and its vulnerability to a "wave attack".
- RowHammer has many dimensions (Deeper Look, MICRO 2021): temperature bounds, aggressor row active time (36% lower HCfirst), physical region on the module, plus defense improvements using row-to-row and temperature variation (33% BlockHammer and 80% Graphene area reduction); wordline voltage reduction (DSN 2022) trades vulnerability cuts for activation latency and retention changes.
- New attacks and defenses: Google's Half-Double (USENIX Security 2022) non-linear gating across rows A-B-C, Microsoft's MOESI-prime coherence-induced hammering, BlockHammer's low-cost throttling via Bloom filters in the memory controller, and industry/JEDEC 2024 solutions (PRFM, PRAC with RFM commands and back-off).
- Self-Managing DRAM (MICRO 2024): move in-DRAM maintenance (refresh, RowHammer protection, scrubbing) into the DRAM chip behind a single nack interface; rejected 6 times before acceptance, used as a lesson in resilience and defying "business as usual".
- RowPress (ISCA 2023): a distinct read-disturbance phenomenon where keeping a row open (long tAggON) induces bit flips with at most 1-2 orders of magnitude fewer activations, even a single activation at extreme open times; characterized on 164 DDR4 chips, different mechanism and cell set from RowHammer, worse with temperature, and demonstrated on a real Intel Core i5-10400 system.

# L2 detail

- `#L1-L48` — Lecture 13 title; what RowHammer is (predictable bit flips in commodity DRAM), security exploits (system takeover, unauthorized reads, VM escape, data corruption, secret-key and ML-model theft).
- `#L49-L152` — Security implications; Yaglikci PhD thesis; first RowHammer analysis (ISCA 2014 award list), RowHammer FPGA/temperature/heater testing infrastructure, SoftMC and DRAM Bender open-source platforms, Laboratory for Understanding Memory.
- `#L153-L241` — Two types of RowHammer solutions (immediate vs longer-term; ISCA 2014's seven solutions, PARA); solution approach taxonomy (robust chips/ECC, refresh rate, physical isolation, reactive refresh, proactive throttling); industry's 2018-2019 "solved" claim and row-hammer-as-security-by-assertion discussion.
- `#L242-L345` — Revisiting RowHammer (ISCA 2020): technology-scaling problem, HCfirst values across DDR3/DDR4/LPDDR4/HBM2 (139K to 4.8K), community belief timeline from 2012 to 2025 (attacks, patches, RowPress, PRAC, VRD/ColumnDisturb), summary paper.
- `#L346-L458` — TRRespass (S&P 2020) exploits industry TRR defenses: security by obscurity fails; JEDEC 2020-2021 and 2024 updates; U-TRR (MICRO 2021) methodology uncovering in-DRAM TRR via Row Scout, retention-profiled rows, and TRR analyzer.
- `#L459-L565` — A Deeper Look into RowHammer's Sensitivities (MICRO 2021): 272 chips, six takeaways from 16 observations; temperature window, longer aggressor active time (36% HCfirst reduction, bypassing defenses), physical region variation; defense gains from row/temperature variation.
- `#L566-L660` — RowHammer vs. wordline voltage (DSN 2022): reduced VWL cuts BER 15.2% and raises activations 7.4% but increases row activation latency (up to 24ns for 24% of chips) and lowers retention (20% need ECC or 2x refresh on 16.4% rows); HBM2 studies and spatial-variation analysis (HPCA 2024).
- `#L661-L771` — New attacks and solutions: Half-Double attack (A-B-C non-linear gating), MOESI-prime coherence-induced hammering (ISCA 2022), BlockHammer (HPCA 2021) throttling via Bloom filters with scalability and commodity compatibility.
- `#L772-L1030` — Industry solution landscape 2023-2024 (SK Hynix, Samsung, Microsoft Panopticon, JEDEC), evaluation of recent solutions; Chronus (HPCA 2025) on DDR5 read-disturbance defenses: PRFM vs PRAC (activation counters, back-off, RFM commands), PRAC's tRP/tRAS/tRTP/tWR/tRC timing changes, 6% overhead and wave-attack weakness, Chronus fixes.
- `#L1031-L1198` — Asking "Can we do better?"; Self-Managing DRAM (MICRO 2024): autonomous in-DRAM maintenance with a nack interface, SMD-FR/PRP/VR/DRP/MS mechanisms, its six rejections before acceptance, reflections on reviewers, and the resilience/defy-business-as-usual takeaway.
- `#L1199-L1316` — Question of RowHammer-freeness in 2024+; transition from RowHammer to RowPress (ISCA 2023), high-level summary, what RowPress is (long row open time, one activation may suffice), why it evades activation-count mitigations, comparison of open durations and activation counts.
- `#L1317-L1442` — Real DRAM chip RowPress characterization: FPGA DDR4 infrastructure (SoftMC, DRAM Bender), 164 chips from three vendors; major takeaways (amplified vulnerability, different error mechanism), 1-2 orders of magnitude lower ACmin, HCfirst plots vs. tAggON (refresh interval and 9x), temperature dependence, different affected cells; start of real-system Intel demonstration.
