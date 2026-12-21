---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.1.part.txt
source_type: text
source_lines: 1639
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Lecture 17 (Flash Memory and Solid-State Drives II) opens with background on NAND flash operation: block/page/cell array organization, floating-gate transistors, threshold voltage (Vth), read vs pass-through voltages, and how a page is read through sense amplifiers.
- Explains how Vth distributions and read reference voltages (Vref) determine stored bits, how retention loss shifts distributions, why fixed Vref becomes suboptimal, and how optimal Vref (OPT) minimizes raw bit errors.
- Introduces MLC programming (LSB and MSB steps), planar vs 3D NAND scaling and reliability, charge-trap cells, and 3D NAND organization.
- Frames flash reliability/endurance: P/E cycle endurance falls with scaling and more bits per cell, stronger ECC is required, and a noisy-channel model separates raw BER from uncorrectable BER.
- Summarizes the research program and error taxonomy: erase, program interference, read, and retention errors, tested with an FPGA-based NAND platform and characterized via RBER and BCH ECC limits.
- Covers retention error mechanisms (SILC, electron loss from floating gate, value-dependent leakage) and Flash Correct-and-Refresh (FCR): periodic read/correct/remap or in-place reprogram, adaptive refresh rate by P/E cycles, lifetime and energy results.
- Begins threshold-voltage distribution modeling (Gaussian + AWGN, exponential shift with P/E cycles, non-Gaussian 1x-nm behavior, online channel modeling) and introduces program interference errors before the part ends mid-transition.

# L2 detail

- `#L1-L29` — Lecture title, survey/book-chapter references, and section opener for short background on NAND flash operation.
- `#L30-L80` — NAND flash memory organization: pages, blocks, flash controller, and a page read with other pages passed through.
- `#L81-L162` — Flash cell array (rows/columns/pages/sense amplifiers), floating-gate cell and Vth, read vs pass-through voltage, and reading a page from the array.
- `#L163-L225` — Worked read example with Vpass/Vread values and a side-by-side NAND vs NOR flash comparison.
- `#L226-L285` — Vth distributions, probability density, read reference voltage, and MLC states (ER/P1/P2/P3).
- `#L286-L359` — Retention-induced Vth shift, suboptimal fixed Vref causing raw bit errors vs optimal Vref (OPT) minimizing raw bit errors.
- `#L360-L413` — Programming 2-bit MLC in two steps (LSB then MSB) and MLC page-set architecture (LSB/MSB even/odd page sets).
- `#L414-L480` — Planar vs 3D NAND scaling trade-offs, 3D NAND stacked-layer structure, charge-trap cell cross-section, and 3D NAND organization.
- `#L481-L516` — Background references and opening of flash memory robustness: limits of charge memory and difficulty of reliable sensing as cells shrink.
- `#L517-L571` — Executive summary of the error-analysis research, agenda of characterization results, and repeated survey references.
- `#L572-L586` — Evolution of NAND flash memory: CMOS scaling, more bits per cell, and widening application range.
- `#L587-L610` — Reliability/endurance challenge: provided vs required P/E cycles (>50k required) and STEC 5-year write-rate calculation.
- `#L611-L684` — Decreasing endurance with scaling and MLC, exponential ECC capability growth, noisy NAND, and future noisier-storage architecture.
- `#L685-L770` — Noisy-channel/error-model framing: goals to model errors and design mechanisms, map of error models and papers (erase/program/read/retention, interference, read disturb).
- `#L771-L836` — Research goals and approach (experimental characterization to drive models and techniques), summary of errors/mitigations, and agenda.
- `#L837-L931` — FPGA-based NAND testing platform (Virtex-V NAND controller, Virtex-II Pro USB controller, daughter boards) and NAND flash error usage/error-model diagram.
- `#L932-L980` — Methodology for RBER and BCH ECC capability/area/power analysis, plus agenda slide.
- `#L981-L1004` — Error testing methods for erase, program interference, read, and short/long-term retention (room temp vs 125°C baking).
- `#L1005-L1018` — Observations: RBER rises exponentially with P/E cycles and retention errors dominate (>99% at 1-year retention).
- `#L1019-L1055` — Retention error mechanism via SILC and electron loss from the floating gate, and one-window Vth shift tendency.
- `#L1056-L1066` — Value-dependent retention loss: cells with more programmed electrons (00/01) suffer more.
- `#L1067-L1079` — DATE 2012 error-patterns paper reference.
- `#L1080-L1186` — Flash Correct-and-Refresh (FCR): observations, key idea of periodic read/correct/remap or in-place reprogram, two key questions (how and when to refresh), in-place reprogramming pros/cons.
- `#L1187-L1300` — Problem with in-place reprogramming (program errors accumulate over time) and adaptive-rate FCR: refresh rate adapts to endured P/E cycles.
- `#L1301-L1446` — Adaptive-rate FCR example, normalized lifetime results (46x vs 4x, adaptive best; stronger ECC alone worse), energy overhead (<1.8% until daily refresh), and FCR paper reference.
- `#L1447-L1459` — ITJ 2013 reference on detailed error analysis and retention-aware management.
- `#L1460-L1482` — Survey/book references on many errors and their mitigation.
- `#L1483-L1504` — Agenda slide for remaining characterization results.
- `#L1505-L1519` — Threshold-voltage modeling key questions.
- `#L1520-L1564` — Threshold-voltage distribution model: Gaussian+AWGN fit (~95% accuracy) and exponential distortion prediction over P/E cycles (>95% accuracy), plus paper reference.
- `#L1565-L1605` — Non-Gaussian 1x-nm distributions, better Vth modeling, prediction vs reality, and online channel modeling (JSAC 2016).
- `#L1606-L1639` — Program interference errors: capacitive coupling from a programmed neighbor shifting victim Vth right, dominance once retention is minimized, and start of two-step MLC programming figure.
