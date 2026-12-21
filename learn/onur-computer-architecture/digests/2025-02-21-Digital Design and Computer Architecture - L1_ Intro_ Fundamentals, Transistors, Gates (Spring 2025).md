---
source: sources/onur-computer-architecture/20261221/course/2025-02-21-Digital Design and Computer Architecture - L1_ Intro_ Fundamentals, Transistors, Gates (Spring 2025).txt
source_type: text
source_lines: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course intro and roadmap: builds computers from transistors as switches up through logic gates, combinational/sequential logic, ISA, microarchitecture, GPUs, accelerators, and memory.
- The transformation hierarchy: problem → algorithm → program → system software → ISA (software/hardware contract) → microarchitecture → logic gates → devices → electrons; motivation for cross-layer co-design.
- Computing platforms span general-purpose (CPU), reconfigurable (FPGA), and special-purpose ASICs (systolic-array ML accelerator, wafer-scale chip, GPU); trade-off between flexibility/ease of programming and performance/efficiency.
- Logistical notes: readings (Harris & Harris, Patel & Patel), labs implementing a microprocessor in Verilog on an FPGA, grading and exam guidance.
- MOS transistor as an abstracted switch: NMOS conducts when gate is high, PMOS conducts when gate is low; source/drain connect like a wire; voltage levels represent logical 0/1 with noise margins.
- CMOS inverter (NOT gate): one PMOS pull-up to high voltage and one NMOS pull-down to ground; complementary operation drives the output opposite the input, never shorting both rails.
- Building NAND from CMOS: two PMOS in parallel pull-up network and two NMOS in series pull-down network; output is low only when both inputs are high; AND requires NAND plus an inverter because PMOS is good at pulling up and NMOS at pulling down.
- General static CMOS gate structure: PMOS pull-up network (to Vdd) and NMOS pull-down network (to ground) sharing the output; series vs parallel transistor networks and truth tables.

# L2 detail

- `#L1-L1` — A single-line transcript of the first lecture. It opens with course logistics, the instructor's background, the transformation hierarchy, the ISA-versus-microarchitecture distinction, and a survey of computing platforms (general-purpose CPUs, FPGAs, ASICs, GPUs, wafer-scale and in-memory computing) framed around performance/efficiency versus flexibility. The technical core introduces the MOS transistor as a wall-switch abstraction (NMOS and PMOS behavior, voltage-as-logic, noise margins), then derives the CMOS inverter from complementary pull-up/pull-down transistors, the CMOS NAND gate from parallel PMOS and series NMOS networks, the AND gate via NAND plus inverter, and the general static CMOS gate structure with truth tables.
