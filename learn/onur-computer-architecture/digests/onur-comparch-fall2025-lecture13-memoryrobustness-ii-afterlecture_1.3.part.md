---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture13-memoryrobustness-ii-afterlecture_1.3.part.txt
source_type: text
source_lines: 1555
part: 3
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course wrap-up and acknowledgments: SAFARI Research Group, funding, referenced papers/talks/artifacts, open-source tools (Ramulator 2.0, DRAM Bender and its rejection history), and special-topic courses (RowHammer & DRAM exploration, emerging memory systems with Ramulator).
- RowHammer review history as a case study in peer review: the original ISCA 2014 paper, its MICRO 2013 rejection, reviewer objections ("security is not realistic", "no architectural content", "leave it to DRAM vendors", "already done on YouTube") with rebuttals, and the paper's later awards and impact.
- Meta-discussion of the review system: reviewer accountability, closed-mindedness, majority-vote pathology, "anti-champion" negativity, litmus test of efficiently advancing science, plus researcher principles (passion, resilience, scholarship, hard work, mindset).
- Ambit as a second rejection story: charge-sharing in-DRAM bulk bitwise operations rejected four times (ISCA/MICRO/HPCA) with "this will never get implemented" reviews before MICRO 2017 acceptance, raising questions about commercial viability, bias, and accepting more work.
- Device-level read-disturbance mechanisms: 6F2 DRAM array layout, reflecting electric field, electron injection, electron drift, charge traps and wordline crosstalk; double-sided RowHammer (trap-assisted electron migration, 1→0 flips only) vs single-sided RowPress (NWL/PWL mechanisms inducing both 0→1 and 1→0 flips).
- Survey of RowHammer works 2020-2024 (HiRA, industry solutions, SOSP, CAL/ESL letters, Ramulator, MEMSYS/MICRO) and recommended talks/interviews on research and education.
- Virtual memory critique and rethinking: VM unchanged since the 1950s despite scaling, poor for fine-grained security, hindrance for heterogeneous/processing-near-data architectures; five future trends (huge memory, hybrid DRAM+NVM+SSD, many accelerators, virtualization, PiM), Virtual Block Interface, Victima and Utopia address-translation improvements.
- Related courses (DDCA, Comp Arch, RowHammer & DRAM exploration, emerging memory systems), closing the slide deck with repeated title and acknowledgments.

# L2 detail

- `#L1-L243` — Acknowledgments: SAFARI Research Group, newsletters, introduction video, research/education/PhD talk links, funding and partner list, referenced papers/talks/artifacts, open-source SAFARI GitHub, Ramulator 2.0, DRAM Bender and its discussion of two rejections, RowHammer & DRAM exploration course, emerging memory systems course.
- `#L244-L434` — RowHammer review history: original ISCA 2014 paper and awards, historical perspective and MICRO 2013 rejection, initial reviews and rebuttals (Reviewers A, C, D, E), suggestions to reviewers, post-publication reviews and delayed rebuttal.
- `#L435-L476` — Reviewer accountability and community suggestions: patching the system (not majority voting, avoiding negativity/anti-champion), the litmus test of efficiently advancing scientific endeavor.
- `#L477-L690` — Principles for researchers (passion, resilience, learning and scholarship, hard work, mindset), suggested reading; Ambit papers and its four rejections, ISCA 2016 / HPCA 2017 / ISCA 2017 reviews ("this will never get implemented"), reviewer accountability, MICRO 2017 acceptance, and questions to ponder about viability, bias, and acceptance.
- `#L691-L1065` — Device-level RowHammer mechanisms: DRAM array layout (top view/cross section), Mechanism 0 reflecting electric field, Mechanism 1 electron injection, Mechanism 2 electron drift, charge traps and wordline crosstalk; device-level characteristics; 6F2 cell layout; trap-assisted electron migration for RowHammer I-III (double-sided only 1→0); NWL/PWL RowPress mechanisms (single-sided both 0→1 and 1→0).
- `#L1066-L1179` — More RowHammer in 2020-2024: CHES 2020 FPGA key-recovery attack, 2021 works, 2022 works through HiRA (MICRO 2022), 2023 SK Hynix and industry solution slides, Samsung work, SOSP 2023, IEEE letters, Ramulator 2.0, MEMSYS/MICRO 2023.
- `#L1180-L1265` — RowHammer in 2023 VI-VIII and recommended interviews/talks: SOSP, letters, RAMULATOR, MEMSYS/MICRO, ISCA/ACM award speeches and YouTube talk lists.
- `#L1266-L1363` — Virtual memory: access control and protection based on VM, limitations and need to rethink VM, parting thoughts and five key trends, Virtual Block Interface (ISCA 2020), Victima (MICRO 2023) and Utopia (MICRO 2023) address-translation works.
- `#L1364-L1555` — Related courses: DDCA Spring 2021/2022, Comp Arch Fall 2021/2022, RowHammer & DRAM exploration, and Exploration of Emerging Memory Systems, with course descriptions and video links.
