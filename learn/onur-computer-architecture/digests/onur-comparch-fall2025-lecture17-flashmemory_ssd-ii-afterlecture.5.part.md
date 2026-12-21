---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.5.part.txt
source_type: text
source_lines: 910
part: 5
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Uncorrectable errors occur when raw bit errors exceed the ECC correction capability; read-retry re-reads the page with adjusted reference voltages (VREF) to reduce raw bit errors.
- Each retry step costs page-sensing (tR), data transfer (tDMA), and ECC decoding (tECC), so read-retry latency grows almost linearly with the number of retry steps (tRETRY = N×(tR+tDMA+tECC)).
- Experimental characterization of 160 real 3D TLC NAND flash chips (ECC capability 72 bits per 1-KiB) shows many reads need multiple retry steps, and more steps as P/E cycles and retention age increase.
- Existing mitigation schemes predict near-optimal VREF values to skip retry steps, but threshold-voltage changes in modern SSDs are fast and large, making read-retry hard to eliminate.
- PR2 (Pipelined Read-Retry) concurrently performs consecutive retry steps using the CACHE READ command, removing tDMA and tECC from the critical path (~30% latency reduction) at the cost of occasionally starting an unneeded retry that is then reset.
- AR2 (Adaptive Read-Retry) observes a positive ECC margin in the final successful retry step and proposes shrinking read-timing parameters, especially tR, for every retry step (tRETRY' = N×ρ×tR + tDMA + tECC).
- Shorter tR introduces additional raw bit errors (+α), which must remain within the ECC margin—setting up the conditions analyzed in the next part.

# L2 detail

- `#L1-L3` — Uncorrectable error condition: raw bit errors exceed ECC correction capability.
- `#L4-L79` — Read-retry operation: re-reading a page with shifted VREF values to reduce raw bit errors of erroneous cells.
- `#L81-L123` — Read-retry performance overhead: per-step tR, tDMA, tECC components and linear latency growth with retry steps.
- `#L125-L361` — Experimental characterization of 160 real 3D TLC NAND chips: retry steps vs P/E cycles, retention age, and operating conditions.
- `#L363-L457` — Existing read-retry mitigation schemes: predicting near-optimal VREF to skip steps and why it is difficult in modern SSDs.
- `#L459-L475` — Talk outline: read-retry problem, PR2, AR2, evaluation.
- `#L477-L734` — PR2 (Pipelined Read-Retry): concurrent consecutive retry steps with CACHE READ, unnecessary-step reset, and ~30% latency reduction.
- `#L736-L752` — Talk outline repeated.
- `#L754-L909` — AR2 (Adaptive Read-Retry): ECC margin observation, shortening tR per retry step, resulting additional errors.
- `#L910` — Transition line (additional errors must stay below ECC margin), continued in the next part.
