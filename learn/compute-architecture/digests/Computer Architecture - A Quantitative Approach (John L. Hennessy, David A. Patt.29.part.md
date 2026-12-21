---
source: sources/compute-architecture/20261221/supplement/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.29.part.txt
source_type: text
source_lines: 2648
part: 29
status: skipped
skip_reason: "Appendix J Computer Arithmetic 不在所選 PPA-first 主幹"
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- J.8 Speeding Up Integer Addition — Integer addition is the most important primitive (PC increment, address calculation) and every floating-point operation reduces to it. Three high-speed techniques are covered: carry-lookahead (CLA), carry-skip, and carry-select. The CLA derives generate/propagate signals, builds a two-level pure CLA (5 logic levels, impractical fan-in for large n), then a recursive block P/G tree adder with O(log n) levels and 2n cells; carry-skip computes only P blocks and ripples/skips between blocks; carry-select computes sums twice in parallel assuming carry-in 0 and 1 and mux-selects the right one. Variable block sizes and technology (fan-out, precharge, ripple speed) determine the best choice; asymptotic analysis matters less because double precision stays around 53 bits.
- J.9 Speeding Up Integer Multiplication and Division — Shifting over zeros is operant-dependent and rarely used. SRT division (nonrestoring with redundant quotient digits 1, 0, -1) decides the ALU operation from the top two bits of P, keeps -1/2 ≤ r < 1/2, and saves a bit of P; the quotient must be converted in a full adder. Multiplication speeds up with carry-save adders (independent full adders, two logic levels, redundant sum/carry form, final carry-propagate add), higher-radix/radix-4 Booth recoding (overlapping triplets, multiples 0, ±b, ±2b), array multipliers (combinational, pipelinable, multipass and even/odd variants), and log-time trees: Wallace tree (irregular for VLSI) and signed-digit tree (regular, using a (2,1) signed-digit adder). Division with carry-save or higher radix requires a redundant quotient and a lookup table selecting q from high bits of P and b; for radix-4 digits -2, -1, 0, 1, 2 the bound |r| ≤ 2b/3 is needed, and 6 bits of P with 4 bits of b suffice for a propagate-adder table (Figure J.34). The Pentium uses radix-4 SRT with a carry-save adder.
- J.10 Putting It All Together — Compares three 1988 IEEE single-chip floating-point units: Weitek 3364, MIPS R3010, and TI 8847. All do add/multiply in parallel, omit extended precision and remainder-step; transistor count tracks cycle count, but cycle figures are not directly comparable (R3010 counts a full R3000/3010 system). R3010 mixes ripple, CLA, carry-select; uses radix-4 Booth, even/odd array, and radix-4 SRT divide. Weitek 3364 has independent pipelined units, radix-8 Booth multiply, radix-4 SRT divide, hardware square root, and a variant carry-skip adder; TI 8847 uses Goldschmidt iterative division, signed-digit tree multiply, carry-select add, dense rounding (60 bits). Booth recoding is the only technique shared by all three.
- J.11 Fallacies and Pitfalls — Four misconceptions: underflows are rare (SDRWAVE underflows frequently; gradual underflow gives ~50% speedup), integer/floating conversions are rare (as frequent as divides in spice; SPARC v8 lacks int-to-FP move), FP unit speedup without memory bandwidth (vector adds need 24 bytes per add), and −x ≠ 0−x because +0 and −0 both exist with 0−0 = +0 but −(0) = −0.
- J.12 Historical Perspective and References — Traces early fixed-point machines, quoting Burks, Goldstine and von Neumann [1946] on floating point's costs; lists foundational reprints (Wallace tree, Booth recoding, SRT, overlapped triplets in Swartzlander [1990]); describes pre-IEEE formats (DEC VAX F/D/G/H, IBM 370 base-16, Cray 15-bit exponent/48-bit fraction) and the 1977–1985 IEEE standardization driven by Kahan (denormals, special values, 8087). Closes with the 1994 Pentium FDIV bug: a PLA lookup table with 5 wrong entries returning 0 instead of ±2, discovered by Thomas Nicely, costing Intel $300 million.
- Exercises — J.1–J.36 with difficulty ratings and section tags, covering two's complement overflow, Booth recoding, IEEE representation, floating-point multiply/add algorithms, iterative square root and division, double rounding, carry-skip/CLA design details, radix-4/8 Booth, SRT table generation, and the Pentium flaw analysis.
- References — Annotated bibliography for Appendix J (Anderson, Birman, Brent & Kung, Burgess & Williams, Burks et al., Goldberg, Kahan, Kahaner, Mead & Conway, Ngai & Irwin, Rowen et al., Takagi et al., Taylor, Weste & Eshraghian, Williams et al., and others).

# L2 detail

- `#L1-L11` — J.8 Speeding Up Integer Addition opening: why integer add speed matters, three techniques (carry-lookahead, carry-skip, carry-select).
- `#L12-L147` — Carry-Lookahead: sum formula J.8.1, generate/propagate definitions and equation J.8.2, expanded carry equation J.8.3, CLA definition and five logic levels vs 2n ripple.
- `#L148-L284` — Fan-in and wire limits of pure CLA; block propagate/generate G_ik, P_ik, recursive equations J.8.4–J.8.6, Figure J.14 pure carry-lookahead circuit.
- `#L285-L364` — Worked example: express P_03 and G_03 in terms of p's and g's; sets up practical CLA design.
- `#L365-L528` — Practical CLA tree adder two-part design, Figures J.15–J.17, signals flowing down and back up, log2 n vs 2n levels, cell count trade-off.
- `#L529-L619` — Technology-dependent CLA variants: higher fan-in nodes, hybrid ripple/CLA (Figure J.19 described), Figure J.16 second-part tree.
- `#L620-L888` — Carry-Skip Adders: P computation simpler than G, carry-skip mechanism with precharged carry-ins, 20-bit blocks-of-4 timing (11 time units) and variable block sizes (9 units), Figures J.17–J.19.
- `#L889-L1020` — Carry-Select Adders: parallel sums for carry-in 0 and 1, mux selection, 2x speed at 1.5x cost, variable block sizing (each block one bit wider), Figures J.20–J.21.
- `#L1021-L1035` — Summary of adder asymptotic time/space (Figure J.22), building-block view, caveat that asymptotic behavior matters less since precision stays ~53 bits.
- `#L1036-L1041` — J.9 introduction: bit-at-a-time multiply/divide is slow; higher-performance techniques including Pentium division.
- `#L1042-L1111` — Shifting over zeros: operand-dependent, rarely used; SRT division idea, three-step algorithm (leading-zero shift, quotient-digit rules, final remainder/quotient correction).
- `#L1112-L1205` — SRT analysis: bounds -1/2 ≤ r < 1/2, tighter remainder bound saves a bit, quotient digit adjustment and redundant representation, Figure J.23 SRT example (1000 / 0011), differences from nonrestoring division.
- `#L1206-L1291` — Single-adder multiplication speedups: carry-save adders (CSAs) with Figure J.24, redundant representation, carry-propagate adder; higher-radix multiplication, radix-4 Booth recoding / overlapping triplets, Figures J.25–J.26, radix-8 note.
- `#L1292-L1431` — Many-adder multiplication: 5-bit array multiplier (Figure J.27), pipelining vs latency, multipass array multiplier (Figure J.28) and loss of pipelinability.
- `#L1432-L1499` — Why arrays are popular (combinational latency, pipelining, speedup schemes); even/odd array (Figure J.29), asynchronous logic, Wallace tree multiplier (Figure J.30) and its irregular VLSI layout.
- `#L1500-L1655` — Binary-tree multiplier with signed-digit representation: (2,1) signed-digit adder and table (Figure J.31), worked example, log n multipliers compared (Wallace vs signed-digit), combining Booth recoding with arrays.
- `#L1656-L1850` — Faster division with one adder: problems with CSA and higher radix, redundant quotient, Figure J.32 radix-2 quotient selection, radix-4 SRT bound |r| ≤ 2b/3, Figure J.33 selection ranges, 6 bits of P and 4 bits of b (Figure J.34), example 149/5 (Figure J.35), Pentium and PLA lookup tables.
- `#L1851-L1974` — J.10 Putting It All Together: Weitek 3364, MIPS R3010, TI 8847 common features, cycle/transistor comparison caveats, Figures J.36–J.37.
- `#L1975-L2042` — Per-chip details: R3010 adder/multiplier/divider structure, Weitek pipelined units and carry-skip variant, TI 8847 Goldschmidt division, signed-digit tree, two-stage pipelines; Booth recoding universally used.
- `#L2043-L2066` — J.11 Fallacies and Pitfalls: underflow rarity, integer/FP conversion rarity, memory bandwidth, -x vs 0-x.
- `#L2067-L2100` — J.12 Historical Perspective opening: Burks–Goldstine–von Neumann quote on floating point; early arithmetic paper pointers (Wallace, Booth, SRT, IBM 360/91, Brent & Kung, Leighton).
- `#L2101-L2177` — Historical floating-point formats: DEC VAX, IBM 370 (base 16, truncation), Cray (15-bit exponent, unreliable final bits), IEEE standardization history and Kahan's Turing award.
- `#L2178-L2207` — Pentium FDIV bug narrative: discovery by Thomas Nicely, Intel's response, $300 million recall, cause (PLA with 5 wrong entries).
- `#L2208-L2239` — Exercises J.1–J.9: two's complement range/overflow, Booth multiplication, subtraction equations, IEEE single/double representations, bit patterns and NaN, denormal ordering.
- `#L2240-L2305` — Exercises J.10–J.19: floating-point multiply exponent handling, overflow detection, rounding-at-final-step, denormal products, FP addition, exact-sum conditions, fast addition, reducing add steps.
- `#L2306-L2444` — Exercises J.20–J.26: iterative square root, correctly rounded iterative division, Newton convergence formula, double rounding, exception prediction, carry-skip adder analysis.
- `#L2445-L2535` — Exercises J.27–J.36: adder block diagram details, radix-4/8 Booth, signed-digit adder formula, radix-4 SRT with digit 3, SRT table generation, Pentium flaw analysis, higher-radix remainder step, pipelined array.
- `#L2536-L2648` — References: annotated bibliography for Appendix J.
