---
source: sources/compute-architecture/20261221/course/Computer Architecture - A Quantitative Approach (John L. Hennessy, David A. Patt.3.part.txt
source_type: text
source_lines: 1523
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- 1.10 Quantitative Principles of Computer Design — The chapter's design principles: exploit parallelism (at system, instruction, and circuit level), pipelining, prediction, locality (temporal and spatial), redundancy for dependability, and focus on the common case. Presents Amdahl's Law (speedup limited by the enhanced fraction, worked examples for web serving, FSQRT vs. all-FP, and reliability) and the processor performance equation CPU time = IC × CPI × clock cycle time, with a CPI-based design comparison and notes on hardware counters and DVFS.
- 1.11 Putting It All Together: Performance, Price, and Power — Compares two Dell PowerEdge servers (Intel Xeon R650 vs. AMD EPYC R7525 with chiplets) on SPEC CPU2017 speed/rate and SPECpower ssj_ops/watt. Shows the AMD system's throughput roughly tracks its 1.6× core count while power efficiency is twice the Intel system at 1.4× the price; introduces Figure 1.22 and Figure 1.23 data.
- 1.12 Fallacies and Pitfalls — Fallacies include exponential laws slowing (Dennard scaling, disk areal density, Moore's Law, Figure 1.24/1.25), line widths no longer physical, multiprocessors as silver bullet, hardware performance gains being energy neutral, benchmarks staying valid, disk MTTF marketing, and peak predicting observed performance (Figure 1.26). Pitfalls include Amdahl's "heartbreaking law," single points of failure, fault detection lowering availability (Sun E3000 parity incident), and overestimating IT carbon emissions (Koomey/Masanet four mistakes and three examples).
- 1.13 Concluding Remarks — Chapter roadmap: memory hierarchies (Ch. 2), ILP (Ch. 3), DLP/SIMD/GPUs (Ch. 4), multiprocessors (Ch. 5), clusters and WSCs/virtual machines (Ch. 6), domain-specific architectures and DNN accelerators (Ch. 7), plus descriptions of Appendices D–M and Figure 1.27.
- 1.14 Historical Perspectives and References — Points to Appendix M (Section M.2, "The Early Development of Computers") for history and further reading; notes computing's youth means pioneers can still be asked directly.
- Case Studies and Exercises (Gregory D. Peterson) — Three case studies: (1) chip fabrication trends (yield, wafer profit, SKUs, redundancy in chiplets/GPUs), (2) scalable computer systems (Amdahl's Law, strong/weak scaling, Top500 HPL/HPCG, core allocation, MTTF/availability), (3) energy and power (DVFS, voltage floor, dark silicon, GPU vs. CPU performance/watt, cooling). Followed by exercises 1.14–1.20 on Amdahl trade-offs, encryption chiplets, power-saving states, IoT energy, technology projections, and TCO.
- References — Five references on datacenter-as-a-computer, TPU v2/v3/v4, ML carbon footprint, and Embench IoT/DSP benchmarks.

# L2 detail

- `#L1-L5` — 1.10 Quantitative Principles of Computer Design: preamble introducing design guidelines and two evaluation equations.
- `#L6-L25` — Take Advantage of Parallelism: system-level scalability (SPECStorage/TPC-C), memory banking, carry-lookahead, DLP/RLP/TLP.
- `#L26-L35` — Take Advantage of Pipelining: overlap instruction execution; basic example of ILP.
- `#L36-L43` — Take Advantage of Prediction: guessing and recovering from misprediction; memory hierarchies, pipelines, security link.
- `#L44-L56` — Principle of Locality: 90/10 rule; temporal and spatial locality definitions.
- `#L57-L64` — Deliver Dependability via Redundancy: redundant components and silent data corruption.
- `#L65-L85` — Focus on the Common Case: applying the principle to resources, energy, dependability, and overflow; leads into Amdahl's Law.
- `#L86-L153` — Amdahl's Law: speedup definitions, Fraction_enhanced and Speedup_enhanced, execution time and overall speedup formulas.
- `#L154-L191` — Amdahl's Law example: web-serving processor 10× faster on computation (40% of time) gives 1.56× overall; diminishing returns corollary and common mistake.
- `#L192-L227` — Amdahl's Law example: FSQRT 10× (20% of time) → 1.22× vs. all FP 1.6× (50% of time) → 1.23×.
- `#L228-L277` — Amdahl's Law applied to reliability: power-supply MTTF improved 4150× yields only 1.28× system reliability improvement (5/23 failure-rate fraction).
- `#L278-L393` — The Processor Performance Equation: CPU time = clock cycles × cycle time, CPI, IPC, IC, IC × CPI × cycle time identity, per-instruction CPI_i sums, and dependency on technology/organization/ISA/compiler.
- `#L394-L472` — Worked CPI example: measured FP frequency 25%, FP CPI 4.0, other CPI 1.33, FSQRT 2% at CPI 20; FSQRT enhancement CPI 1.64 vs. all-FP 1.625 (1.23× speedup); comparison to Amdahl's Law and usefulness of measurable components.
- `#L473-L491` — Measuring IC and CPI: hardware counters, simulation for fine-grained analysis, and the DVFS/overclocking reproducibility caveat.
- `#L492-L517` — 1.11 Putting It All Together: Performance, Price, and Power: Dell R650 (Intel Xeon Platinum 8380, 40 cores/socket, 80 cores) vs. R7525 (AMD EPYC 7763, 64 cores/socket, 128 cores via chiplets), price ratio ~1.4×.
- `#L518-L564` — SPECpower benchmark description (SPECjbb, Java, ssj_ops, JVM/JIT/GC) and Figure 1.22 configuration, price, and CPU2017 results table.
- `#L565-L621` — Benchmark comparison results (AMD 1.03/1.09× speed, ~1.4–1.6× rate/throughput), low average server utilization, Figure 1.23 power-performance curves, and overall ssj_ops/watt (11,533 Intel vs. 23,036 AMD).
- `#L622-L629` — 1.12 Fallacies and Pitfalls: defines fallacies (misbeliefs) and pitfalls (easy mistakes) and their purpose.
- `#L630-L661` — Pitfall: all exponential laws must slow down — Dennard scaling end, HDD areal density slowdown, Moore's Law slowing, and bandwidth divergence.
- `#L662-L674` — Pitfall: technology line widths no longer tied to physical transistor dimensions; FinFET relabeling, TSMC 7 nm vs. Intel 10 nm pitch comparison.
- `#L675-L694` — Figure 1.24: Intel process node introduction timeline showing 2-year cadence stretching to 3–5 years since 2011.
- `#L695-L703` — Fallacy: multiprocessors are a silver bullet — shift driven by ILP/power walls, not breakthroughs in parallel programming.
- `#L704-L719` — Figure 1.25: relative bandwidth improvement of microprocessors, networks, memory, and disks (10× gap between network/microprocessor and memory, another ~10× to disk).
- `#L720-L726` — Programmer's burden: multicore performance now requires programmers to parallelize; end of the "La-Z-Boy era."
- `#L727-L732` — Pitfall: falling prey to Amdahl's heartbreaking law — measuring usage before optimizing.
- `#L733-L741` — Pitfall: a single point of failure — weakest-link dependability; redundancy rule of thumb; WSC software layer pointer.
- `#L742-L749` — Fallacy: hardware enhancements increasing performance also improve energy efficiency — Turbo mode SPEC2006 measurement (1.07× perf vs. 1.37× joules, 1.47× watt hours).
- `#L750-L777` — Fallacy: benchmarks remain valid indefinitely — benchmark engineering, matrix300 blocking, SPEC Cint2006 libquantum 7300× speedup, benchmark attrition.
- `#L778-L810` — Fallacy: disk MTTF of 1,200,000 hours — how MTTF is computed, 5-year lifetime caveat, 1000-disk annual failure calculation (0.9%/year), field studies showing 2–10% annual failure.
- `#L811-L816` — Fallacy: peak performance tracks observed performance — only definition of peak; observed range 5%–58% of peak.
- `#L817-L844` — Pitfall: fault detection can lower availability — dead registers and branch-predictor state; Sun E3000/E10000 L2 parity-without-ECC incident, Solaris cache scrubbing, cache duplication.
- `#L845-L852` — Pitfall: overestimating the impact of computer technology on carbon emissions — importance of correct numbers and persistence of flawed factoids.
- `#L853-L894` — Figure 1.26: percentage of peak performance for Paratec, LBMHD, Cactus, and GTC on Power4, Itanium 2, NEC Earth Simulator, and Cray X1 (5%–58%).
- `#L895-L933` — Brandolini's Law and Koomey–Masanet four common emissions-estimate mistakes; three examples: cloud workloads vs. data-center energy, Netflix streaming (1.6 kg vs. 36 g CO2e), DNN training (284,019 kg vs. 2.4 kg CO2e).
- `#L934-L1010` — 1.13 Concluding Remarks: energy efficiency as constant companion; previews of Chapters 2–7 (memory, ILP, DLP/GPUs, multiprocessors, WSCs/VMs, domain-specific architectures) and Appendices D–E.
- `#L1011-L1028` — Figure 1.27 list of appendices and descriptions of Appendices F (interconnect), H (VLIW), I (large-scale multiprocessors), J (computer arithmetic), K (ISA survey), L (memory management/virtual memory), M (online).
- `#L1029-L1041` — 1.14 Historical Perspectives and References: Appendix M and Section M.2 "The Early Development of Computers"; access to living pioneers.
- `#L1042-L1055` — Case Studies and Exercises intro (by Gregory D. Peterson) and Case Study 1: Chip Fabrication Trends concepts (fabrication cost, yield, defect tolerance) and motivations.
- `#L1056-L1075` — Case Study 1, Exercise 1.1: yield calculations for GPU A, CPU A, two-chiplet GPU B, and 12-compute+1-I/O chiplet CPU B; single-die comparisons.
- `#L1076-L1120` — Case Study 1, Exercise 1.2 and Figure 1.28: manufacturing factors table; wafer profit and capacity allocation decisions for GPU A/B and CPU A/B.
- `#L1121-L1148` — Case Study 1, Exercise 1.3: selling partially functional CPU A SKUs (CPU A8/A4/A2) and yield/profit analysis.
- `#L1149-L1166` — Case Study 1, Exercise 1.4: GPU B redundancy (85 SMs per chiplet, up to 5 defective, 160 shipped SMs), yield and profit comparisons.
- `#L1167-L1181` — Case Study 2: Scalable Computer Systems intro (Amdahl's Law, redundancy, MTTF) and throughput/latency/parallelism framing.
- `#L1182-L1202` — Case Study 2, Exercise 1.5: Amdahl speedup with varying parallelizable fractions, per-processor and per-doubling communication overhead, and a general optimal-processor equation.
- `#L1203-L1221` — Case Study 2, Exercise 1.6: strong vs. weak scaling (Gustafson's Law); scaled speedup with communication overhead.
- `#L1222-L1242` — Case Study 2, Exercise 1.7: Top500 HPL/HPCG discussion (June 2024 ~70% peak for HPL, <2% for HPCG), comparison with Figure 1.26, Frontier ML training results.
- `#L1243-L1276` — Case Study 2, Exercise 1.8 and Figure 1.29: four applications with resource shares A–D on a 64-core processor; static core assignment speedups.
- `#L1277-L1291` — Case Study 2, Exercise 1.9: FIT to MTTF conversion, availability with one-day recovery, 1000-processor and 50,000-processor supercomputer MTTF.
- `#L1292-L1304` — Case Study 2, Exercise 1.10: server farm failure beyond 1/3 loss; downtime cost and business case for doubling MTTF.
- `#L1305-L1313` — Case Study 3: Energy and Power Considerations for Computer Systems intro (dynamic energy, power consumption, frequency/voltage/clock factors).
- `#L1314-L1342` — Case Study 3, Exercise 1.11: quad-core cell-phone power scenarios — clock gating, DVFS to 1/8, 50% voltage floor, and dark silicon ASIC approach.
- `#L1343-L1357` — Case Study 3, Exercise 1.12: 80% parallelizable code frequency/voltage scaling and dark silicon power-gated cores/ASIC energy comparison.
- `#L1358-L1388` — Case Study 3, Exercise 1.13: GPU vs. GPU/CPU on neural-net workloads A/B/C, performance per watt, cooling door (14 kW, $4000), rack power density (200 W/sq ft).
- `#L1389-L1421` — Exercises 1.14–1.15: Amdahl enhanced-mode measurement, en/decryption chiplet speedup plotting, and Figures 1.30–1.31 hardware/performance characteristics (including the 10% core-loss trade-off).
- `#L1422-L1454` — Exercises 1.16–1.17: combined speedup/slowdown trade-offs (FP unit vs. data cache) and server farm power savings (off, barely alive, DVFS).
- `#L1455-L1489` — Exercises 1.18–1.19: real-time IoT energy with halved/third voltage-frequency and extra cores; Moore's Law and performance projections to 2030, DRAM growth rate.
- `#L1490-L1507` — Exercise 1.20: total cost of ownership of the two servers in Figure 1.22 — performance mix, price/performance, annual power and lifetime cost.
- `#L1508-L1523` — References: Barroso et al. 2019, Jouppi et al. 2023 (TPU v4), Norrie et al. 2021 (TPU v2/v3), Patterson et al. 2022 (ML carbon footprint), Patterson et al. 2025 (Embench IoT 2.0/DSP 1.0).
