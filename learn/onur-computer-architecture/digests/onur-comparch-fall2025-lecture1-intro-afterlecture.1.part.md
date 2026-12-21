---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture1-intro-afterlecture.1.part.txt
source_type: text
source_lines: 1608
part: 1
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Course opening for ETH Zürich Fall 2025 Computer Architecture (advanced Master's-level course): instructor Onur Mutlu, co-instructor Mohammad Sadrosadati, and head TA Konstantina Koliogeorgi, plus the SAFARI research group's mission, alumni, and major research topics (memory-centric systems, robust/secure hardware, energy efficiency, ML/AI and genomics architectures).
- The expanded view of computer architecture: Problem → Algorithm → Program/Language → System Software → SW/HW Interface → Micro-architecture → Logic → Devices → Electrons, with cross-layer co-design (algorithms to devices, specialize within design goals) as the central axiom.
- Teaching-and-research principles and advice for researchers (focus on insight, new ideas, learning and scholarship, freedom, passion, building infrastructure, hard work, resilience) and how to approach the course (high investment/high return, formative experience, critical thinking, recorded lectures, mindset).
- The course family (DDCA, FoCA, ACA, seminar, engineering/project courses on RowHammer, PIM, genomics, heterogeneous systems, SSD) and this course's positioning: it is not a basic course; it covers advanced memory/storage systems, parallelism and interconnects, robustness, efficiency, and data movement topics.
- Why study computer architecture: computing exists to solve problems, gain insight, and enable a better life; computers orchestrate electrons; computer architecture is the science and art of designing computing platforms (hardware, interface, system software, programming model) to meet specific design goals.
- Different platforms impose different goals and tradeoffs: mobile SoCs (Apple M1 Ultra), drones, self-driving cars, portable genome sequencers (MinION/SmidgION), datacenters, supercomputers (Fugaku/Tianhe-2), AI accelerators (TPU v4, Tesla Dojo, NVIDIA H100), and wafer-scale chips (Cerebras WSE) versus reticle-limited GPUs.

# L2 detail

- `#L1-L50` — Lecture title, date and instructor bio (Onur Mutlu's positions, research and teaching areas) and the course's opening page.
- `#L51-L113` — Co-instructor Mohammad Sadrosadati and head TA Konstantina Koliogeorgi: backgrounds and research/teaching areas.
- `#L114-L256` — SAFARI Research Group: newsletters, PhD/postdoc alumni outcomes, interviews, current mission (heterogeneous processors, processing in memory, new computing paradigms) and major current research topics.
- `#L257-L284` — Major current research topics: robust/secure/reliable architectures, energy-efficient and memory-centric architectures, low-latency/predictable architectures, intelligent/evolving architectures, ML-assisted and data-aware architectures, and application-specific architectures.
- `#L285-L333` — The transformation hierarchy (expanded vs narrow view of computer architecture) and the cross-layer design approach, plus links to interviews on computing futures and research.
- `#L334-L398` — Teaching/research principle, course access links, and overview of major courses: DDCA, FoCA, ACA, Seminar in Computer Architecture (SCA).
- `#L399-L441` — Links to basic (DDCA), intermediate (FoCA), and advanced (ACA) course materials and lecture playlists.
- `#L442-L594` — Descriptions of previous course editions: Comp Arch (Fall 2020/2021), DDCA (Spring 2021/2022, FPGA labs), and Seminar in Computer Architecture (Fall 2021/2022).
- `#L595-L775` — Project and special-topic courses: RowHammer & DRAM exploration, emerging memory systems (Ramulator), PIM course, genomics course, heterogeneous systems, HW/SW co-design, SSD course.
- `#L776-L1020` — Hands-on projects/seminars, special research sessions, PIM tutorials across MICRO/ISCA/ASPLOS/HPCA/PPoPP/ICS, open-source artifacts (SAFARI GitHub), and referenced papers/talks.
- `#L1021-L1114` — Basic principles: insight and ideas, learning and scholarship, environment of freedom, and suggestions to researchers (passion, build infrastructure, work hard, resilience and focus, good mindset) with linked talks/interviews.
- `#L1115-L1224` — Required reading, how to approach the course (student testimonials on recorded lectures, asynchronous questions, paper reviews, labs), learning experience, mindset, and required reading on mindset.
- `#L1225-L1342` — Reminder that this is not a basic computer architecture course (DDCA/FoCA are the basics) and what advanced topics it covers; repeated overview of the major courses and material links.
- `#L1343-L1467` — Why study computer architecture: computing to solve problems / gain insight / enable a better future; the transformation hierarchy; formal definition of computer architecture; introducing "different platforms, different goals."
- `#L1468-L1608` — Platform case studies with different goals: pocket SoCs, drones, self-driving cars, genome sequencing (MinION/SmidgION), Apple M1 Ultra, datacenters, supercomputers, TPUs and Dojo, NVIDIA H100/Blackwell GPUs, and the start of the Cerebras wafer-scale engine discussion.
