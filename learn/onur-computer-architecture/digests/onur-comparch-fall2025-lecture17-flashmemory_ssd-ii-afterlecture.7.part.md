---
source: sources/onur-computer-architecture/20261221/course/onur-comparch-fall2025-lecture17-flashmemory_ssd-ii-afterlecture.7.part.txt
source_type: text
source_lines: 1194
part: 7
status: absorbed
absorbed_at: 2026-12-21
created: 2026-12-21
updated: 2026-12-21
---

# L1 overview

- NAND flash organization: pages are the read/program unit, blocks are the erase unit, and erase-before-write means no in-place overwrite; the FTL does address translation (L2P mappings), out-of-place updates, and garbage collection.
- Deleted or updated data remains as invalid pages in flash chips until GC erases their block, so direct access to raw chips (de-soldering, custom controller) can recover deleted files and previous versions.
- Existing sanitization solutions carry overhead: immediate block erasure copies all valid pages in the block, while scrubbing reprogram cells and suffers cell-to-cell interference in MLC.
- Evanesco's key idea: let the flash chip know data validity via two new commands, pageLock (pLock) and blockLock (bLock), preventing access to invalid data without destroying it—no copy overhead, no interference.
- pLock implements page access-permission flags in spare cells (multiple flags per TLC cell, k-modular redundancy, SLC-mode flags, one-shot low-voltage programming) and disconnects the page buffer with a bridge transistor.
- Page-level sanitization has nontrivial overhead for deleting large blocks and SSD management tasks; immediate block erasure is infeasible in 3D NAND due to the open-block problem (reliability degradation with long erase-to-program intervals).
- bLock programs the string-select line (SSL) of a block to disconnect all pages from the bitlines until the block is physically erased.
- SecureSSD is an Evanesco-enabled SSD with an Evanesco-aware FTL and lock manager; selective data sanitization lets security-insensitive writes skip pLock/bLock, and evaluation against erSSD and scrSSD shows at most 11% slowdown and dramatically lower write amplification.

# L2 detail

- `#L1-L20` — Data versioning chart continuation: valid/invalid pages of an updated file over time.
- `#L22-L89` — NAND flash memory organization and operations: cells, strings, pages, blocks, erase-before-write.
- `#L91-L173` — NAND flash-based SSD and FTL: address translation, out-of-place updates, garbage collection.
- `#L175-L296` — Data deletion in NAND flash: L2P mapping and page status tables, invalid data remaining until GC erases the block.
- `#L298-L413` — Security vulnerability: direct access to raw NAND chips allows recovering deleted or updated files.
- `#L415-L447` — Existing solution: immediate block erasure and its copy overhead.
- `#L449-L483` — Existing solution: reprogramming/scrubbing pages and its MLC cell-to-cell interference issues.
- `#L485-L505` — Evanesco outline.
- `#L507-L567` — Evanesco access-control-based sanitization idea: pLock and bLock, disabled pages read as all-zero.
- `#L569-L589` — Outline repeated.
- `#L591-L662` — pLock page-level sanitization: spare-cell access-permission flags and bridge-transistor data-out disconnection.
- `#L664-L737` — pLock implementation details: multiple flags per TLC cell, k-modular redundancy, SLC mode, low-voltage one-shot programming.
- `#L739-L759` — Outline repeated.
- `#L761-L808` — Problem with page-level sanitization: deletion/management overhead and the open-block problem.
- `#L810-L887` — bLock block-level sanitization: programming the SSL disconnects all pages from bitlines.
- `#L889-L910` — Outline repeated.
- `#L912-L968` — SecureSSD architecture: Evanesco-aware FTL, lock manager issuing pLock and bLock.
- `#L970-L1026` — SecureSSD selective data sanitization: security-insensitive writes skip locks.
- `#L1028-L1194` — Evaluation: methodology (FlashBench, real-chip parameters, workloads), performance results (11% slowdown at most), and lifetime/WAF results beginning.
