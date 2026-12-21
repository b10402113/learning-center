---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.3.part.txt
source_type: text
source_lines: 1630
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Lists Self-Managing DRAM maintenance mechanisms: fixed-rate and variable-rate refresh, probabilistic and deterministic RowHammer protection, and periodic scrubbing.
- Reflects on the SMD paper's six rejections before acceptance and draws lessons about defying "business as usual" and reviewer incentives.
- Introduces RowPress (ISCA 2023): keeping an aggressor row open for a long time causes bit flips in adjacent rows without high activation counts, sometimes with a single activation.
- Presents RowPress characterization on 164 DDR4 chips: minimum activation count drops by 1–2 orders of magnitude, it affects different cells from RowHammer/retention failures, worsens with temperature, and works across technology generations.
- Demonstrates RowPress with a user-level program on a real Intel system, inducing bit flips where RowHammer cannot, and proposes adapting RowHammer mitigations by limiting max row open time.
- Summarizes RowPress's broad impact: industry acknowledgment, follow-up attacks, mitigations, device-level studies, and HBM/PiM variants.
- Surveys ongoing RowHammer research directions and new phenomena: aging, spatial variation, variable read disturbance threshold, ColumnDisturb, PuDHammer, and memory controller designs (ABACuS, CoMeT, SVÄRD), plus DoS and side channels from defenses.
- Closes with future main-memory robustness challenges, the "intelligent memory controllers" thesis, Byzantine failures, the RowHammer mindset shift, and silent data corruption in logic.

# L2 detail

- `#L1-L34` — SMD-based maintenance mechanisms: SMD-FR, SMD-PRP, SMD-VR, SMD-DRP, and SMD-MS.
- `#L35-L112` — SMD talk, history of rejections, research lessons, and question of whether we are RowHammer-free in 2024.
- `#L113-L173` — Are we bitflip-free question; RowPress discovery and paper title slide.
- `#L174-L223` — RowPress high-level summary, definition, and comparison framing against RowHammer-only mitigations.
- `#L224-L344` — RowHammer vs. RowPress mechanics, DDR4 testing infrastructure, 164-chip characterization, key characteristics, scaling, and differences.
- `#L345-L408` — Real-system RowPress demonstration on an Intel system and mitigation approach (limit max row open time, adjust ACmin).
- `#L409-L511` — Mitigation evaluation (Graphene-RP, PARA-RP), summary, and open-source artifacts.
- `#L512-L647` — RowPress paper reference and impact: main contribution, scaling plot, impact summary, media coverage, HBM results.
- `#L648-L752` — HCfirst comparison values, RowPress variants at different open times, combined RowHammer+RowPress, RowPress in PiM, attacks, mitigations, device mechanisms.
- `#L753-L848` — More works building on RowPress (IEEE Micro, media, HBM, PiM, Presshammer, Impress, device physics) and academic impact.
- `#L849-L1003` — Two research directions, RowHammer survey, DRAM-controller communication/partitioning, ABACuS, CoMeT, SVÄRD, defense-induced DoS and covert channels, thesis.
- `#L1004-L1069` — Aging via 68-day hammering, spatial variation, variable read disturbance threshold, ColumnDisturb, and PuDHammer.
- `#L1070-L1168` — Emerging memories need intelligent controllers, researcher principles, 2024 state of RowHammer work, standards changes, and conference sessions.
- `#L1169-L1343` — Future main-memory robustness: technology scaling, read disturb/retention errors, emerging memory, intelligent controller takeaways, and robust architecture methodology.
- `#L1344-L1416` — Bridge collapse examples across decades and the "intelligent memory controllers" takeaway.
- `#L1417-L1541` — Final thoughts: Byzantine failures, pre/post RowHammer security context, and retrospective on mindset shift and impact.
- `#L1542-L1630` — Conclusion summary of RowHammer and silent data corruption in logic with scaling takeaways.
