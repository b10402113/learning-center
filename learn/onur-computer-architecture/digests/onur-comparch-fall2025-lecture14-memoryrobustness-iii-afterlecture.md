---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture14-memoryrobustness-iii-afterlecture.txt
source_type: text
source_lines: 2288
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Lecture 14 opens with a quick recap of RowHammer solution taxonomy (robust DRAM/ECC, refresh rate, physical isolation, reactive refresh, proactive throttling), the need for intelligent memory controllers, and Self-Managing DRAM as a better DRAM/controller partitioning.
- RowPress reminder: discovery in 2023, amplification of bit-flip vulnerability (~100x lower activation count), and the transition into "two major directions" — understanding hardware errors (aging, PVT, access patterns, controller design) and solving them with flexible, patchable, cross-stack solutions.
- Recent RowHammer defense landscape: controller-DRAM communication, Self-Managing DRAM, ABACuS, CoMeT, SVÄRD, the discovery that defenses can cause denial of service and covert/side channels, and new read-disturbance findings (Variable Read Disturbance, ColumnDisturb, PuDHammer).
- Future memory robustness: technology scaling worsens vulnerability, errors (read disturb, retention, read/write) may slip into the field, emerging memories (PCM, STT-MRAM, RRAM) also need intelligent controllers; architecture guidance to understand/model, architect, and design/test across the stack.
- RowHammer retrospective and final thoughts: hardware reliability as mainstream security discourse, the mindset shift that enabled Meltdown/Spectre-era hardware security research, and silent data corruption in logic (intermittent defects that are hard to detect, replicate, or exploit-proof).
- Hardware-error detection research (Constantinides/Mutlu/Austin/Bertacco software-based online detection, RTL design-bug detection, OS scheduling for self-test, concurrent autonomous self-test) and the takeaway that both memory and logic errors will worsen with scaling.
- RowHammer review history and the peer-review debate: MICRO 2013 rejections with "Security is not realistic", "no architectural content", "leave it to DRAM vendors", "already done on YouTube"; rebuttals; post-publication reviews; suggestions for reviewers (fairness, open-mindedness, diverse methods, no double standards); feedback principle and researcher principles (passion, resilience, scholarship, hard work, mindset).
- Ambit as a second rejection story (four rejections, "this will never get implemented", MICRO 2017 acceptance), questions about commercial viability and bias, then the second deck's device-level RowHammer/RowPress mechanisms (6F2 layout, reflecting field, electron injection/drift, trap-assisted migration, NWL/PWL RowPress), 2020-2023 RowHammer works, and closing related-course listings.

# L2 detail

- `#L1-L88` — Lecture 14a title (Memory Robustness III, 7 Nov 2025); recap of RowHammer solution types (immediate vs longer-term; ISCA 2014's seven solutions, PARA) and approaches (ECC, refresh, isolation, reactive refresh, throttling) with cost/power/performance trade-offs; intelligent-controller takeaway; Self-Managing DRAM teaser.
- `#L89-L136` — Asking the right question, "defy business as usual" approach and takeaways, resilience principle, and the question of whether DRAM is RowHammer-free in 2024 and beyond.
- `#L137-L258` — Until 2023 RowHammer was the only known read-disturbance mechanism; RowPress recap (ISCA 2023 paper, results, 100x bit-flip amplification); the two major directions (understanding and solving bit flips) emphasizing aging, environmental conditions, access patterns, controller design, patchability, and cross-stack co-design.
- `#L259-L389` — Recent RowHammer overview: survey paper, better DRAM-controller communication, Self-Managing DRAM, ABACuS, CoMeT, SVÄRD, RowHammer defenses causing denial of service and covert/side channels, Yaglikci thesis, "there is still a lot we do not know"; Variable Read Disturbance (HPCA 2025), ColumnDisturb (MICRO 2025), PuDHammer (ISCA 2025); emerging memories need intelligent controllers.
- `#L390-L583` — 2024 RowHammer works and standards changes; read-disturbance sessions at HPCA/ASPLOS/ISCA/DRAMSec/USENIX Security/MICRO 2025; future memory robustness challenges; intelligent-controller takeaway; architecting robust memory systems (understand, architect, design & test); DRAM and Flash experimental infrastructure; bridge-collapse analogy and the challenge of fundamentally robust computing architectures.
- `#L584-L693` — Final thoughts on RowHammer: after RowHammer (software-inducible memory errors), retrospective on new attacks and solutions, shift of security-researcher mindset (Meltdown/Spectre groups), conclusion summary (reliability is reducing, attacks and defenses both advancing).
- `#L694-L803` — Silent data corruption in logic: intermittent defects, difficulty of detection/replication, exploitability; hardware-error detection research papers (MICRO 2007, MICRO 2008, ICCAD 2009, VTS 2010, IEEE TC 2009); takeaways on memory and logic errors worsening with scaling.
- `#L804-L1103` — RowHammer review history: original paper, historical perspective, MICRO 2013 reviews and rebuttals (Reviewers A/C/D/E), suggestions to reviewers, recommended book (Raj Jain), feedback principle, post-publication reviews and delayed rebuttal, community suggestions for patching review, reviewer accountability and open-mindedness, litmus test, researcher principles (passion, resilience, learning, work hard, mindset).
- `#L1104-L1339` — Ambit retrospective: paper, four rejections (2x ISCA, MICRO, HPCA), "sounds good but will never get implemented" reviews, MICRO 2017 acceptance, questions to ponder, litmus test; acknowledgments section with SAFARI group, newsletters, research/education links, funding, and thanks.
- `#L1340-L1518` — Reference/tool slides: referenced papers, SAFARI GitHub, Ramulator 2.0, DRAM Bender and its rejection history, RowHammer & DRAM exploration course, emerging memory systems exploration course, repeated Lecture 14a title slide.
- `#L1519-L1903` — Device-level mechanisms: DRAM array layout, Mechanism 0 reflecting electric field, Mechanism 1 electron injection, Mechanism 2 electron drift, charge traps and wordline crosstalk; device-level characteristics; 6F2 layout; trap-assisted electron migration for RowHammer I-III (double-sided 1→0 only); NWL/PWL RowPress mechanisms (single-sided both 0→1 and 1→0).
- `#L1904-L2054` — RowHammer works 2020-2023: CHES 2020, 2021-2022 works including HiRA (MICRO 2022), 2023 SK Hynix and industry solutions, Samsung, SOSP 2023, IEEE CAL/ESL 2023, Ramulator 2.0, MEMSYS/MICRO 2023.
- `#L2055-L2288` — Recommended interviews and talks (ISCA 2019, Maurice Wilkes Award speech, impact talk), related courses (DDCA Spring 2021/2022, Comp Arch Fall 2021/2022, RowHammer & DRAM exploration, Emerging Memory Systems).
