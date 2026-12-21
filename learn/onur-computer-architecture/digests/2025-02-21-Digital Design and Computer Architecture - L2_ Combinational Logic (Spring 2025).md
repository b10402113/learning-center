---
source: sources/onur-computer-architecture/20261221/course/2025-02-21-Digital Design and Computer Architecture - L2_ Combinational Logic (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Recap of CMOS inverter/NAND: why AND needs six transistors (PMOS passes ones well, NMOS passes zeros well; wrong-rail transistors give degraded voltage), series transistors and delay, general complementary pull-up/pull-down structure, short-circuit vs floating outputs.
- Power and energy: dynamic power P = C·V²·f (voltage also raises frequency → cubic effect), static leakage power, energy as integral of power over time; buffer/OR/NOR/XOR gate symbols and multi-input gate scaling.
- Moore's law and technology scaling: exponential transistor growth, cost-per-component sweet spot, power/heat limits, fabrication (EUV) and device innovation as the foundation under the whole stack.
- Combinational vs sequential logic: combinational has no memory, outputs depend only on current inputs; functional vs timing specification.
- Boolean algebra: axioms, duality, simplification theorems (e.g. XY+XY'=X, X+XY=X), De Morgan's laws and bubble pushing to map functions onto available gate types.
- Canonical forms: sum-of-products (minterms, Σm notation) and product-of-sums (maxterms, ΠM notation), why canonical SOP is exact but expensive and how minimization reduces cost/latency (while losing redundancy).
- Combinational building blocks: decoders (n-to-2^n pattern/address/opcode detectors, decoder as minterm generator), multiplexers (2:1, 4:1, select lines, module abstractions), mux-based lookup tables for implementing arbitrary functions (FPGA principle).
- Arithmetic and programmable logic: full adder (sum = A⊕B⊕Cin, carry = majority), rippled 4-bit adder and carry-lookahead acceleration, and programmable logic arrays (PLA) implementing two-level SOP, including a PLA full adder.

# L2 detail

- `#L1-L1` — A single-line transcript of the second lecture. It recaps CMOS gates and transistor non-idealities, explains dynamic/static power and energy, covers Moore's law and fabrication scaling, then defines combinational logic and Boolean algebra (axioms, duality, simplification theorems, De Morgan, bubble pushing) and canonical sum-of-products/product-of-sums forms with minterm/maxterm notation. It finishes with combinational blocks: decoders, multiplexers and mux-based lookup tables, full adders, ripple-carry versus carry-lookahead adders, and PLAs that directly realize two-level SOP logic.
