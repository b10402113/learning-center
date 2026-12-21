---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.3.part.txt
source_type: text
source_lines: 1578
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues the retention story: threshold voltage decreases over time, causing read-retry and longer read latency; presents Retention Optimized Reading (ROR), which learns the optimal read reference voltage (OPT) periodically and reduces read latency.
- Presents Retention Failure Recovery (RFR): exploiting per-cell leakage-speed differences to guess original states of "risky" cells and recover data after ECC failure, eliminating ~50% of raw bit errors.
- Summarizes large-scale field analysis of flash errors in Facebook SSD deployment: lifecycle trends, access-pattern dependence, read disturbance, temperature/throttling, and page-cache write amplification.
- Lists further 3D-NAND SSD works (Evanesco sanitization, read-retry optimization, DeepSketch, Flash-Cosmos, AERO) and opens the "further slides" section on ECC limits and planar vs 3D NAND design.
- Introduces 3D NAND reliability (SIGMETRICS'18): process variation across layers (21× RBER difference), early retention loss (10× error increase after 3 hours), and retention interference.
- Develops models for 3D NAND retention loss (linear in log retention time, function of PEC and log t) and RBER variation (gamma distribution across layers).
- Introduces three mitigation techniques: LaVAR (per-layer Vopt offset), LI-RAID (layer-interleaved RAID grouping reliable/unreliable and MSB/LSB pages), and ReMAR (retention-model-aware online Vopt prediction), improving lifetime 1.85× or cutting ECC overhead 78.9%.

# L2 detail

- `#L1-L21` — Tail of MLC threshold-voltage distribution slide showing read reference voltages Va/Vb/Vc and states ER/P1/P2/P3.
- `#L22-L42` — Experimental testing platform (3x-nm NAND on FPGA board) and citation list.
- `#L43-L84` — Characterized Vth distributions at 0 vs 40 days, Vth decreasing over time due to charge loss, and old-data first read failing ECC.
- `#L85-L155` — Read-retry mechanism: lowering reference voltages Vb'/Vc' to reduce raw bit errors; summary that retention loss causes read-retry and longer read latency.
- `#L156-L188` — Retention characterization goal, optimal read reference voltage (OPT) minimizing raw errors, and OPT's gradual uni-directional decrease over time.
- `#L189-L232` — Retention Optimized Reading (ROR): online pre-optimization algorithm learning OPT daily per block, plus improved read-retry lowering Vref if Vpred fails.
- `#L233-L272` — ROR results (30% fewer read-retries, 90% lower BCH decode latency, 29% lower total read latency) and retention-optimized reading summary.
- `#L273-L321` — Retention failure motivation: very old data uncorrectable, leakage-speed variation between slow- and fast-leaking cells.
- `#L322-L399` — Simplified example of slow/fast leaking cells creating "risky" cells around OPT±σ, and the key formula relating cell state to leakage class.
- `#L400-L432` — Retention Failure Recovery (RFR) idea: guess original state from leakage speed; three steps (identify risky cells, identify fast/slow leaking, guess states); evaluation showing ~50% raw bit-error reduction after 28 days + recovery.
- `#L433-L465` — Retention works conclusion (ROR 71% shorter read latency, RFR 50% error reduction) and HPCA 2015 paper reference.
- `#L466-L546` — Agenda, large-scale field analysis opener, and Facebook SSD study reference (Meza+ SIGMETRICS 2015).
- `#L547-L600` — SSD lifecycle study framing: bathtub curve for disk drives (early failure, useful life, wearout) and whether SSDs follow it; time-independent utilization metric (data written).
- `#L601-L666` — SSD lifecycle phases plotted against data written, early detection period, and comparison with hard-drive lifecycle.
- `#L667-L759` — Temperature effects and throttling, summary findings (temperature mitigation, no read-disturb effect observed in field, page-cache amplification), and field-study paper reference.
- `#L760-L808` — Other NAND flash modeling works (programming vulnerabilities HPCA'17, online channel modeling) and agenda.
- `#L809-L920` — 3D NAND flash reliability papers (HeatWatch HPCA'18, retention/process-variation SIGMETRICS'18) and further 3D-NAND SSD works (Evanesco, read-retry optimization, DeepSketch, Flash-Cosmos, AERO).
- `#L921-L961` — "We covered until here in lecture", transition to further-study slides, and ECC limit / NAND lifetime problem (lifetime falls each generation despite stronger ECC).
- `#L962-L1052` — Planar vs 3D NAND scaling and reliability comparison, charge-trap 3D cell, 2D floating-gate vs 3D charge-trap design, 3D organization, and survey reference.
- `#L1053-L1126` — 3D vs planar NAND error comparison, 3D NAND lifetime paper title, executive summary (process variation, early retention, retention interference; LaVAR/LI-RAID/ReMAR; 1.85× lifetime or 78.9% less ECC overhead), and agenda.
- `#L1127-L1204` — Process variation across layers, characterization methodology (modified firmware, raw data bypassing ECC), and measured 21× / 2.4× layer-to-layer RBER variation.
- `#L1205-L1262` — Planar vs 3D cell retention-loss phenomenon, early retention loss (10× error increase within 3 hours), characterization summary, and need for new mechanisms.
- `#L1263-L1354` — Modeling section: Vth distributions and optimal read reference voltages, retention-loss model (linear in log retention time, function of PEC and log t), and RBER variation model (gamma distribution, KL-divergence 0.09).
- `#L1355-L1406` — Mitigation section: LaVAR (learn per-layer Vopt offset, 43% RBER reduction) and LI-RAID (layer-interleaved RAID, <0.8% overhead, 66.9% worst-case RBER reduction).
- `#L1407-L1484` — Conventional RAID layout showing per-layer/per-page groups and why worst-case RBER in any layer limits lifetime.
- `#L1485-L1578` — LI-RAID layout table showing interleaving across chips/layers and MSB/LSB pages (continues into next part).
