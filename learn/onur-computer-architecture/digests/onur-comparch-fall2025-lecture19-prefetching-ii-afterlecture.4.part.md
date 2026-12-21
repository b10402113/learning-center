---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture19-prefetching-ii-afterlecture.4.part.txt
source_type: text
source_lines: 505
part: 4
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- Fetch Directed Instruction Prefetching (FDIP) directs instruction prefetching by predicting branches among prefetched instructions, stepping sequentially through the instruction stream and following predicted targets.
- FDIP decouples the fetch engine from the pipeline using a Fetch Target Queue (FTQ) between instruction address generation and instruction fetch, letting it run far ahead of execution.
- FDIP (Reinman, Calder, Austin, MICRO 1999) received the MICRO Test of Time Award in 2020 and is publicly known in many commercial processors (IBM z15, AMD Zen 2, ARM Neoverse N1, Samsung Exynos M3).
- With enough FTQ capacity and branch-prediction accuracy, FDIP subsumes dedicated instruction prefetchers by reusing existing branch prediction structures (Ishii et al., IEEE CAL 2020).
- The lecture closes with recommended prefetching lectures/videos and SAFARI group research opportunities, mission, newsletters, alumni awards, and application links.

# L2 detail

- `#L1-L26` — Continuation of FDIP example: instruction stream cache blocks and branch gaps; branch-predictor-directed prefetching.
- `#L27-L67` — FDIP mechanics: sequential prefetch, branch target prediction, decoupled fetch engine and Fetch Target Queue (FTQ).
- `#L68-L90` — FDIP decoupled fetch example (IAG/IFU), PDIP reference, and the MICRO 1999 paper with Test of Time Award.
- `#L91-L161` — Commercial FDIP implementations: IBM z15, AMD Zen 2, ARM Neoverse N1, Samsung Exynos M3.
- `#L162-L176` — FDIP versus dedicated instruction prefetchers: reuses branch prediction, subsumes benefits with sufficient FTQ and accuracy.
- `#L177-L262` — Recommended prefetching lectures and videos (ETH Fall 2020, CMU Spring 2015) with links.
- `#L263-L316` — Research opportunity invitation and SAFARI group mission (heterogeneous processors, processing in memory, new paradigms).
- `#L317-L432` — SAFARI newsletters and PhD/post-doc alumni list with awards.
- `#L433-L505` — SAFARI introduction, interviews/playlist links, website/resources, research opportunities, and application link.
