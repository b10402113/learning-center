---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.4.part.txt
source_type: text
source_lines: 1562
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Finishes the 3D NAND reliability section: LI-RAID layout, ReMAR (retention-model-aware reading, 51.9% RBER reduction), system-level lifetime/ECC impact, and summary/conclusion of LaVAR + LI-RAID + ReMAR.
- Covers WARM (Write-hotness Aware Retention Management): physically separating write-hot and write-cold pages so refresh can be relaxed for hot data, yielding 3.24× lifetime without refresh and 12.9× with adaptive refresh.
- Summarizes key flash-error papers and transitions to HeatWatch (HPCA'18): characterizes self-recovery and temperature effects in 3D NAND, builds the Unified Self-Recovery and Temperature (URT) model (4.9% prediction error), and adapts read reference voltages, improving lifetime 3.85×.
- Opens the read-retry optimization paper (ASPLOS 2021): long SSD read latency from multi-step read-retry motivates Pipelined Read-Retry (PR2) and Adaptive Read-Retry (AR2), improving response time up to 51%/35% average.
- Reviews NAND flash basics for the read-retry talk: cells store data via Vth, read reference voltages separate states, error sources shift/widen distributions, and ECC parity enables correction.
- Ends mid-explanation of ECC data/parity transfer between the NAND flash chip and flash controller.

# L2 detail

- `#L1-L9` — Tail of LI-RAID layout table showing interleaved groups and the property that worst-case RBER pages are corrected by reliable pages.
- `#L10-L25` — LI-RAID summary: layer-to-layer process variation, grouping unreliable/reliable layers and MSB/LSB pages, <0.8% overhead, 66.9% worst-case RBER reduction.
- `#L26-L41` — ReMAR (Retention Model Aware Reading): learn retention loss model online, compute retention time from timestamps, predict retention-aware Vopt; 51.9% average RBER reduction.
- `#L42-L94` — System reliability impact (85% longer lifetime or 79% lower ECC storage overhead), error-mitigation summary for LaVAR/LI-RAID/ReMAR and ReNAC, and agenda.
- `#L95-L120` — 3D NAND lifetime paper conclusion (process variation, early retention, retention interference; models; three mitigation techniques; 1.85× lifetime / 78.9% lower ECC overhead).
- `#L121-L184` — Repeated paper title, "One More Idea", WARM paper title, and executive summary: refresh overhead problem, write-hot data needs no refresh, partitioning hot/cold pages, 3.24× and 12.9× lifetime results.
- `#L185-L247` — Conventional write-hotness-oblivious flash management mixing hot and cold pages, preventing retention-time relaxation for blocks.
- `#L248-L317` — Write-hotness-aware management: separate hot and cold page regions enabling relaxed retention for hot blocks, plus WARM MSST 2015 paper reference.
- `#L318-L368` — Agenda and summary list of key works (DATE'12 through SIGMETRICS'18) and survey reference.
- `#L369-L395` — NAND flash programming-vulnerability and modern survey references, then "Other Works on Flash Memory" opener.
- `#L396-L455` — HeatWatch paper title, storage-technology driver (reliable 3D NAND storage), executive summary (self-recovery and temperature, URT model 4.9% error, 3.85× lifetime), and outline.
- `#L456-L565` — 3D NAND background: charge=threshold voltage, wearout effects (retention loss, program variation), two ways to improve lifetime (self-recovery, temperature), dwell time definition, and temperature effects on program variation/retention.
- `#L566-L596` — Prior self-recovery/temperature studies (planar vs 3D NAND gap) and outline.
- `#L597-L657` — Characterization methodology (modified firmware, heat chamber) and real 30-39 layer 3D MLC chips; MLC Vth distribution background.
- `#L658-L689` — Characterization goals: retention loss speed, program variation; self-recovery and temperature effects.
- `#L690-L802` — Self-recovery and temperature characterization results: dwell time 1 min→2.3 h slows retention loss 40%; program temperature 0→70°C improves program variation 21%; storage temperature 70→0°C slows retention loss 58%; summary.
- `#L803-L854` — Outline, optimal read reference voltage minimizes 3D NAND errors, and URT mean-threshold-voltage formulation V = V0 + ΔV.
- `#L855-L1015` — URT model overview and components: program variation (R²=91.7%), self-recovery/retention (3× more accurate than state of the art), temperature scaling via Arrhenius (Ea 1.1→1.04 eV), and overall 4.9% prediction error.
- `#L1016-L1080` — HeatWatch mechanism idea and overview: track SSD temperature, dwell time, P/E cycles and retention time; predict Vopt; fine-tune URT parameters; temperature tracking via existing sensors.
- `#L1081-L1120` — Tracking dwell time (timestamps of last 20 full-drive writes; effect diminishes after 20 P/E cycles) and P/E cycles/retention time (per-block write timestamp).
- `#L1121-L1197` — Predicting Vopt using URT (4.9% model error), online fine-tuning for chip-to-chip variation, storage/latency overhead (0.16% DRAM, <1% flash read latency), and evaluation with 28 MSR-Cambridge traces + temperature model.
- `#L1198-L1258` — HeatWatch lifetime results (3.85×, 24% over state of the art, near-Oracle) and conclusion.
- `#L1259-L1322` — Repeated HeatWatch title, read-retry optimization paper title (ASPLOS 2021), executive summary (PR2 pipelined read-retry with CACHE READ, AR2 adaptive read-retry; up to 51% response-time improvement), and outline.
- `#L1323-L1434` — NAND flash basics: Vth states and read reference voltages, how reads compare Vth to VREF.
- `#L1435-L1507` — NAND errors: retention loss, program interference, read disturbance shifting/widening Vth distributions and causing erroneous cells; narrow margins make modern NAND error-prone.
- `#L1508-L1562` — ECC basics: flash controller issues NAND command, transfers page and ECC parity, ECC engine corrects data; second diagram continues the flow.
