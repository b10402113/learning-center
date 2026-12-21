---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture13-memoryrobustness-ii-afterlecture_1.2.part.txt
source_type: text
source_lines: 1297
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Real-system RowPress demonstration: a user-level program keeps a DRAM row open by touching many cache blocks in it, synced with refresh, and induces bit flips on 1500 victim rows even when RowHammer cannot; the Intel Core i5-10400 / Samsung DDR4 module has TRR but still falls.
- Mitigating RowPress by adapting existing RowHammer mitigations: cap maximum row open time (tmro) and adjust the mitigation threshold for RowPress-induced ACmin reduction; Graphene-RP averages -0.63% overhead (max 6.4%), PARA-RP averages 4.5% (max 13.1%).
- Impact and follow-up ecosystem around RowPress: industry acknowledgment (Samsung, Microsoft, Rambus, JEDEC in progress), new mitigation/attack/device-level studies (HBM, processing-in-memory, Presshammer, McSee, ImPress, DSAC, Zhou's device studies), media coverage, and IEEE Micro Top Picks.
- Two research directions after RowPress: understanding bit flips (aging, process/voltage/temperature, access patterns, controller design) and solving them (flexible, in-field patchable, cross-stack co-design avoiding performance and DoS problems).
- Continued RowHammer defense research: DRAM-controller communication protocols, Self-Managing DRAM, intelligent controllers ABACuS, CoMeT, SVÄRD, and the finding that RowHammer defenses themselves can cause denial of service and covert/side channels.
- Emerging read-disturbance phenomena: aging from 68 days of continuous hammering lowering HCfirst, spatial variation, Variable Read Disturbance (HPCA 2025: thresholds vary unpredictably over time), ColumnDisturb (MICRO 2025: one activation flips bits across three subarrays, up to 3072 rows), PuDHammer (ISCA 2025: worse with processing-using-DRAM).
- Future memory robustness: technology scaling (>10x then >100x HCfirst reduction), retention/read/write errors already slipping into the field, emerging memories (PCM, STT-MRAM, RRAM) also needing intelligent controllers, and architecture guidance (understand/model, architect with security, design/test).
- Final framing: intelligent memory controllers as the takeaway, bridge-collapse analogies for ignoring failures, Byzantine failures as undetected erroneous computation, RowHammer's retrospective shift in security mindset (Meltdown/Spectre groups came from RowHammer work), and silent data corruption in logic as the next frontier.

# L2 detail

- `#L1-L22` — End of the RowPress real-system demonstration code: loop of aggressor accesses and clflushopt/mfence synced with refresh, varying cache blocks per aggressor row activation (NUM_READS=1 is RowHammer).
- `#L23-L128` — Real-system demo result (bit flips on 1500 victim rows where RowHammer cannot); mitigating RowPress methodology (limit tmro, adjust RowHammer mitigation for reduced ACmin); performance overhead of Graphene-RP and PARA-RP vs tmro; RowPress summary and open-source artifact.
- `#L129-L194` — RowPress citation, impact section opener, major contribution (new DRAM bitflip/read-disturbance vulnerability and solutions), bit-flip amplification plot vs technology scaling.
- `#L195-L293` — RowPress major impact summary (industry acknowledgment, new mitigations, attack patterns, device understanding, stronger attacks, media coverage), IEEE Micro Top Picks, DRAMSec talk, press quotes and blog coverage.
- `#L294-L361` — RowPress in HBM (DSN 2024); side-by-side HCfirst scales comparing RowHammer (2012-2024) against RowPress at tAggON = refresh interval and 9x refresh interval across DDR4 and HBM2.
- `#L362-L494` — Combining RowHammer and RowPress; RowPress affecting processing-in-memory; RowPress-based security attacks; headroom for RowPress attacks (McSee); RowPress mitigations; device-level mechanisms; survey of follow-up works (IEEE Micro, media, HBM, PiM, attacks, mitigations, device physics).
- `#L495-L537` — Summary paper; two major directions for the field: understanding bit flips (aging, environment, access patterns, controller/system decisions) and solving them (flexible, patchable, cross-stack co-design).
- `#L538-L631` — RowHammer survey (ASP-DAC 2023), better DRAM-controller communication papers, better partitioning (Self-Managing DRAM), ABACuS, CoMeT, SVÄRD, and findings that RowHammer defenses cause denial of service (MICRO 2024) and covert/side channels (MICRO 2025).
- `#L632-L757` — Thesis; open questions on DRAM; aging experiment after 68 days of hammering lowering HCfirst; spatial variation; Variable Read Disturbance (unpredictable RDT over time); ColumnDisturb; PuDHammer; emerging memories need intelligent controllers; researcher principles (passion, infrastructure, hard work, resilience).
- `#L758-L817` — Survey slides of 2024 RowHammer works, serious standards changes in 2024, and read-disturbance sessions/papers at HPCA, ASPLOS, ISCA, DRAMSec, USENIX Security, and MICRO 2025.
- `#L818-L993` — Future Memory Robustness Challenges: technology scaling worsens vulnerability, potential unnoticed errors (retention, read/write) and security implications across DRAM/Flash/emerging memory, intelligent-controller takeaway, architecting robust memory systems (understand, architect, design & test), DRAM/Flash experiment infrastructure.
- `#L994-L1065` — Engineering-failure analogies (Galloping Gertie 1940, 1994, 2007, 2018, 2022 bridge collapses) reinforcing the need for intelligent memory controllers and robust computing architectures.
- `#L1066-L1127` — Final thoughts on RowHammer: Byzantine failures and the Byzantine Generals problem (undetected erroneous computation, hard to detect/confine), before-RowHammer memory-error work (IEEE S&P 2003), and software-induced memory errors.
- `#L1128-L1297` — RowHammer retrospective: new hardware-security mindset, attacks and solutions, Meltdown/Spectre connection; conclusion summary (bad news: worse; good news: more to do); end-of-lecture marker; silent data corruption in logic (intermittent defects, hard to detect/replicate, exploitable) and takeaways.
