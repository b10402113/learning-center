---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.2.part.txt
source_type: text
source_lines: 1451
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Continues MLC programming and models program interference: compares the traditional capacitance-based Vth shift model with an empirically fitted linear regression model over neighbor Vth changes.
- Shows neighbor interference effects (immediately-above cell dominant, diagonal second, far-neighbor effects, victim Vth negative effect) and reports 96.8% model accuracy.
- Applies the interference model to optimize read reference voltage (Vref) prediction, reducing raw BER by 64% and extending P/E cycle lifetime by 30%.
- Introduces Neighbor-Assisted Correction (NAC): conditional Vth distributions given the immediate neighbor's stored value let a flash controller re-read a failed page with neighbor-specific Vref and recover ECC failures, improving lifetime ~33% with no nominal performance loss.
- Explains read disturb errors: repeated Vpass application causes weak programming of unread pages; lowering Vpass greatly reduces disturb but causes read errors, so Vpass Tuning trades unused ECC capability for lifetime (+21%).
- Presents Read Disturb Oriented Error Recovery (RDR): disturbing a faulty page many times to classify disturb-prone vs resistant cells and recover up to 36% of errors.
- Moves to data retention: retention loss makes old data slower due to read-retry, introduces Optimal read reference voltage (OPT), and sets up Retention Optimized Reading and Retention Failure Recovery.

# L2 detail

- `#L1-L33` — Continuation of the MLC two-step (LSB/MSB) programming slide.
- `#L34-L107` — Basics of program interference on a victim cell from neighbor Vth changes (immediate neighbor, diagonal, far neighbors) and the traditional capacitor-coupling model with its accuracy and knowledge limitations.
- `#L108-L168` — New empirical linear-regression model formulation, feature extraction (aggressor Vth changes, victim original state), and maximum-likelihood/regularized coefficient fitting.
- `#L169-L247` — Neighbor-interference findings, full model equation, and accuracy results (96.8%) using read-retry characterization on 2Y-nm chips.
- `#L248-L292` — ICCD 2013 program-interference paper reference and transition from model to mitigation of interference-induced voltage shifts.
- `#L293-L360` — Optimum read reference voltage concept: BER integrals between adjacent Vth distributions and how the optimal Vref depends on distribution means/variances.
- `#L361-L414` — Optimum Vref prediction: periodic Vth-shift learning every ~1k P/E cycles, prediction from default Vref plus modeled mean shift, 64% RBER reduction and 30% lifetime improvement with 32k-bit BCH.
- `#L415-L463` — Online/non-Gaussian channel modeling for 1x-nm devices and better Vth distribution modeling references (JSAC 2016).
- `#L464-L528` — Neighbor-assisted correction motivation: ECC failures, immediate-neighbor effect, single global Vref limitation, and observation that conditional Vth distributions differ by neighbor value (SIGMETRICS 2014).
- `#L529-L580` — Secrets of conditional Vth distributions: victim distributions before/after neighbor MSB programming and why knowing the immediate neighbor enables a more accurate Vref.
- `#L581-L680` — Overall vs conditional reading, real-chip BER results, and the Neighbor Assisted Correction flow: buffer page, on ECC failure read neighbor page, re-read with neighbor-conditioned Vref, replace cells, retry ECC.
- `#L681-L703` — NAC lifetime extension (~33%, stage progression) and performance analysis (no performance loss within nominal lifetime, 1% ECC fail rate).
- `#L704-L766` — NAC/SIGMETRICS paper reference, read disturb section opener: read disturb in scaled memories (DRAM, SRAM, HDD adjacent-track interference, NAND) and NAND background diagrams.
- `#L767-L890` — Review of NAND array, cell, read/pass-through, and page-reading diagrams leading into the read disturb example.
- `#L891-L986` — Read disturb "weak programming" effect: repeatedly reading another page applies Vpass to the target page, slowly altering stored values and producing incorrect bits.
- `#L987-L1058` — DSN 2015 read-disturb executive summary (Vpass Tuning +21% lifetime, RDR up to 36% RBER reduction), key observation that slightly lowering Vpass greatly reduces read disturb (tolerable disturb count scaling).
- `#L1059-L1234` — Read disturb mitigation outline, Vpass Tuning idea and trade-off (fewer disturbs but induced read errors), examples of reducing Vpass to 4.9V (safe) vs 4.7V (errors), and using ECC capability as the error budget.
- `#L1235-L1262` — Vpass Tuning algorithm steps (estimate unused ECC capability from retention age, reduce Vpass, back off), evaluation setup (19 traces, 7-day refresh, 512GB drive overhead), and 21.0% average lifetime improvement.
- `#L1263-L1324` — Disturb-prone vs disturb-resistant cells observation (disturb-prone cells have higher Vth after many disturbs) and RDR recovery procedure: back up data, disturb faulty page 100K times, compare Vth shifts, predict original states.
- `#L1325-L1375` — RDR evaluation showing up to 36% error reduction at 1M read disturbs and the DSN 2015 paper reference.
- `#L1376-L1397` — Agenda slide returning to main characterization results.
- `#L1398-L1451` — Data retention opener: old-data read-performance degradation (down to 30 MB/s vs 500 MB/s for new data), retention loss as dominant error source and cause of longer read latency, and start of MLC Vth distribution slide.
