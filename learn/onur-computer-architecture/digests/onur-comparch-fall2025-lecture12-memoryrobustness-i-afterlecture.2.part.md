---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture12-memoryrobustness-i-afterlecture.2.part.txt
source_type: text
source_lines: 1487
part: 2
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Completes the solution taxonomy with proactive throttling, then explains PARA (Probabilistic Adjacent Row Activation) and its stateless, low-overhead design and reliability guarantee.
- Argues main memory needs intelligent controllers, with a side example from NAND flash controllers, and summarizes the two RowHammer research directions: understanding and solving.
- Explains why industry claims that TRR "solved" RowHammer after 2018–2019 were unfounded "security by assertion," setting up the 2020–2026 revisit.
- Details Revisiting RowHammer (ISCA 2020): 1,580 chips tested with SoftMC/DRAM Bender, showing newer DDR3/DDR4/LPDDR4 chips fail at far lower hammer counts (as low as 4,800) and existing mitigations fail to scale.
- Reports the paper's real-world impact: JEDEC RowHammer task group, PRAC per-row activation counting, industry solutions, and a shift in community belief.
- Shows that industry-adopted TRR solutions are ineffective: TRRespass's many-sided hammering bypasses TRR, and U-TRR reverse-engineers TRR, finds most rows vulnerable and can induce up to 7 flips per 8-byte word to defeat ECC.
- Marks the end of the lecture's main coverage, then continues with optional deeper material: RowHammer sensitivity dimensions, wordline voltage, HBM analysis, new attacks (Half-Double, MOESI-prime) and defenses (BlockHammer).
- Closes with better DRAM/controller partitioning, Self-Managing DRAM (SMD), and the start of SMD-based maintenance mechanisms.

# L2 detail

- `#L1-L20` — Proactive throttling approach and page transition.
- `#L21-L73` — PARA: probabilistic neighbor activation, error guarantee, slowdown numbers, statelessness, and implementation requirements.
- `#L74-L145` — Real-life probabilistic activation aside, seven proposed solutions, main-memory-controller takeaway, and NAND flash controller aside.
- `#L146-L211` — Two RowHammer directions and the critique of 2018–2019 industry claims around TRR and "security by assertion."
- `#L212-L293` — Revisiting RowHammer goals, testing infrastructures, 1,580-chip methodology, and headline findings.
- `#L294-L503` — Hammer count and HCfirst data across generations, mitigation evaluation, key takeaways, HCfirst history, and the paper's major contributions.
- `#L504-L722` — Impact of Revisiting RowHammer: JEDEC adoption, timeline of beliefs, industry and academic impact, and key takeaways.
- `#L723-L783` — Open-source infrastructure references (SoftMC, DRAM Bender, thesis), lab, and summary paper pointers.
- `#L784-L1006` — TRRespass many-sided attacks on TRR, vulnerable modules/phones, JEDEC improvements, U-TRR methodology, and ECC bypass results; lecture coverage marker.
- `#L1007-L1117` — Further slides: A Deeper Look into RowHammer sensitivities, attack improvement via aggressor active time, and defense improvements.
- `#L1118-L1212` — More analysis: RowHammer under reduced wordline voltage, HBM chips, and spatial variation.
- `#L1213-L1323` — New attacks and solutions: Half-Double, MOESI-prime coherence-induced hammering, BlockHammer throttling, and solution approach recap.
- `#L1324-L1425` — Industry RowHammer solutions (SK Hynix, Samsung, Microsoft Panopticon), JEDEC 2024, and Chronus evaluation of industry defenses.
- `#L1426-L1487` — Reimagining DRAM/controller partitioning: Self-Managing DRAM key idea and contribution (nack interface).
