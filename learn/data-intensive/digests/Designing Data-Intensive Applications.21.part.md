---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.21.part.txt
source_type: text
source_lines: 548
part: 21
status: skipped
skip_reason: "圖書索引與作者簡介，僅供查閱，非可教學內容"
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- This final part is the alphabetical back-matter index of *Designing Data-Intensive Applications*, covering entries from "stock market feeds" through the letter Z, then the author bio and colophon. It is a navigational map, not prose teaching, so entries point to page numbers rather than developing arguments.
- Letter S (the bulk of the part) gathers storage engines, stream processing, streams vs databases, systems of record, and system models. Recurring threads include stream processing's fault tolerance and time reasoning, change data capture / event sourcing, and the contrast between synchronous and asynchronous networks.
- Letters T–U collect terminology on tables, threads, time and clocks, timestamps, total order broadcast, transactions (ACID, serializability, 2PL, SSI, 2PC, XA), plus unbounded datasets and the "unbundling databases" theme. These reinforce core transaction and coordination concepts and their failure modes.
- Letters V–Z cover verification and auditability, version/vector clocks, virtual memory, consensus algorithms (Viewstamped Replication, Zab, ZooKeeper), windowed stream processing, write skew and write amplification, and closing entries X, Y, Z. The book ends with an author biography and a colophon describing the cover animal (Indian wild boar) and typography.

# L2 detail

- `#L1-L122` — Index masthead followed by the S entries: stock market feeds, STONITH, storage (composing storage technologies, SAN, storage engines — column-oriented, column compression, Parquet, in-memory, B-trees, LSM-trees), stored procedures, Storm, stragglers, stream processing (accessing external services, lambda/unifying with batch, CEP, fault tolerance via atomic commit/idempotence/microbatching, data integration, derived state, time reasoning, windows, joins, single-threaded execution), streams (end-to-end, messaging, relation to databases, change data capture, event sourcing, immutable events, topics), strict/strong serializability, subscribers, supercomputers, surveillance, Swagger, synchronous networks/replication, systems of record, and systems thinking.
- `#L123-L302` — Letter T entries: t-digest, table-table joins, Tableau, tail, Tandem NonStop SQL, TCP (vs circuit switching/UDP, flow control, checksums, retransmission, sessions), Teradata, term-partitioned indexes, termination, Terrapin, Tez, thrashing, threads (actor model, atomic operations, background threads, pauses, memory barriers, preemption), three-phase commit, Thrift, throughput, TIBCO, time (clocks, synchronization, process pauses, stream reasoning, time-of-day), timeliness, timeouts, timestamps (Lamport, logical, ordering, key-range partitioning), Titan, tombstones, topics, total order and total order broadcast (ZooKeeper/etcd, linearizable storage), transaction coordinator/manager, transaction processing, transactions (ACID, distributed, 2PC, XA, serializability, weak isolation levels), transitive closure, trie, triggers, triple-stores, tumbling windows, tuple spaces, Turtle, Twitter, two-phase commit and two-phase locking, and dynamic vs static type checking.
- `#L303-L303` — Blank line separating the T and U index sections.
- `#L304-L356` — Letter U entries: UDP, unbounded datasets/delays, unbundling databases (composing storage, federation vs unbundling, high-level language, designing around dataflow, observing derived state, materialized views/caching, multi-partition processing, pushing state changes), uncertain transaction status, uniform consensus/interfaces, union type, uniq, uniqueness constraints (asynchronous checks, consensus, linearizability), Unix philosophy (batch processing, pipes vs dataflow engines, comparisons to Hadoop/relational/stream processing, composability, loose coupling), UPDATE statement, and updates (preventing lost updates, compare-and-set, write skew).
- `#L357-L417` — Letter V entries: validity, vBuckets, vector clocks/version vectors, vectorized processing, verification (avoiding blind trust, culture, auditability, end-to-end integrity checks, tools), version control and immutable data, Vertica, vertical scaling, vertices, Viewstamped Replication, virtual machines (context switches, network performance, noisy neighbors, reliability), virtual memory (page faults, vs database memory management), VisiCalc, vnodes, VoIP, Voldemort (read-only stores, hash partitioning, leaderless replication, rebalancing, read repair, sloppy quorums), and VoltDB (cross-partition serializability, deterministic stored procedures, in-memory, output streams, secondary indexes, serial execution, statement-based replication, stream transactions).
- `#L418-L468` — Letter W entries: WAL, web services, WSDL, webhooks, webMethods, WebSocket, windows (infinite windows for changelogs, knowing when events arrived, windowed joins, types), winners, WITH RECURSIVE, workflows (outputs, key-value stores, search indexes, map-side joins), working set, write amplification, write path, write skew (characterizing, examples, materializing conflicts, phantoms, preventing in snapshot isolation and 2PL), write-ahead log, writes (atomic operations, detecting writes affecting prior reads, preventing dirty writes), and WS-* / WS-AtomicTransaction.
- `#L469-L474` — Page footer for index page 590 (page number, rule, "Index" running head).
- `#L475-L487` — Letter X entries: XA transactions (heuristic decisions, limitations), xargs, and XML (binary variants, encoding RDF, application-data issues, in relational databases, XSL/XPath).
- `#L488-L496` — Letter Y entries: Yahoo! (Pistachio, Sherpa) and YARN (job scheduler, preemption, ZooKeeper use).
- `#L497-L509` — Letter Z entries: Zab consensus algorithm (use in ZooKeeper) and ZooKeeper coordination service (fencing tokens, linearizable operations, locks/leader election, service discovery, partition assignment, Zab usage).
- `#L510-L519` — About the Author: Martin Kleppmann, distributed-systems researcher at Cambridge, former engineer/entrepreneur at LinkedIn and Rapportive, conference speaker, blogger, open-source contributor.
- `#L520-L547` — Colophon: cover animal is the Indian wild boar (*Sus scrofa cristatus*) — its range, physical traits, diet, behavior, cultural symbolism — plus an O'Reilly endangered-animals note and the cover/text/diagram/code font credits.
- `#L548-L548` — Trailing empty line ending the file.
