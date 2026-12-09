---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.15.part.txt
source_type: text
source_lines: 500
part: 15
status: absorbed
absorbed_at: 2026-12-09
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- **Stream joins as materialized views** — Maintaining a home timeline cache becomes a stream process that continuously maintains a materialized view of a tweets-and-follows join, updated whenever the underlying streams change.
- **Time-dependence of joins** — All three join types (stream-stream, stream-table, table-table) hold state from one input and query it against the other; undetermined ordering across streams makes joins nondeterministic, which warehouses handle with slowly changing dimensions (versioned identifiers).
- **Fault tolerance basics** — Batch processing gets exactly-once (really effectively-once) semantics by rerunning failed tasks and discarding partial output; a stream is infinite, so output can't simply be hidden until completion.
- **Microbatching and checkpointing** — Spark Streaming splits the stream into ~1s microbatches; Flink periodically writes rolling state checkpoints triggered by barriers. Both give exactly-once inside the framework but cannot undo external side effects.
- **Atomic commit and idempotence** — Atomic commit makes all outputs/side effects take effect together (internal transactions in Dataflow, VoltDB, Kafka); idempotent writes (e.g. tagging writes with a Kafka offset) achieve the same goal with less overhead given deterministic, ordered replay and fencing.
- **Rebuilding state** — Stateful stream processes recover state by replicating it (Flink snapshots, Samza/Kafka Streams via a compacted topic, VoltDB redundant processing) or by rebuilding it from input streams; the best trade-off depends on storage/network characteristics.
- **Chapter summary and references** — Recaps brokers (AMQP/JMS vs log-based), stream sources, databases as streams, stream-processing purposes, time reasoning, the three join types, and fault-tolerance techniques, followed by the chapter's full reference list.

# L2 detail

- `#L1-L2` — Chapter 11 (Stream Processing) heading; the recap of timeline maintenance begins.
- `#L3-L22` — Example maintenance of home timelines (tweet delete, follow, unfollow); the stream process keeps a follower database and maintains a materialized view of a tweets⋈follows query; timelines are effectively a cache of that query result.
- `#L23-L42` — Time-dependence of joins: three join types share a pattern (maintain state from one input, query it with messages from the other); per-partition ordering holds but cross-stream ordering is not guaranteed; footnote frames a stream as a table's derivative and gives the product rule (u·v)′ = u′v + uv′.
- `#L43-L66` — Page marker; which point in time should a join use? Tax-rate example (join at time of sale, not current); undetermined ordering makes joins nondeterministic; slowly changing dimension handled by versioned identifiers, which blocks log compaction.
- `#L67-L91` — Fault tolerance intro: batch can transparently retry failed tasks because inputs are immutable and output is dict to visible only on success, giving exactly-once (better called effectively-once); streams are infinite so waiting for completion is not an option (page marker).
- `#L92-L115` — Microbatching (Spark Streaming, ~1s batches, a processing-time tumbling window, larger windows carry state across) and checkpointing (Flink, rolling state checkpoints to durable storage, triggered by barriers); both give exactly-once only inside the framework, not for external side effects.
- `#L116-L143` — Atomic commit revisited: all outputs and side effects (downstream messages, emails, DB writes, state changes, input acknowledgements/offset advances) must take effect together or not at all; restricted internal implementations in Google Cloud Dataflow, VoltDB, and planned Kafka avoid cross-technology XA and amortize overhead across messages.
- `#L144-L169` — Idempotence: an operation applied multiple times has the same effect as once (setting a key is idempotent, incrementing is not); can be made idempotent via metadata such as attaching a Kafka offset; Storm Trident uses this idea; assumes same-order replay, deterministic processing, no concurrent updates, and fencing on failover.
- `#L170-L200` — Rebuilding state after a failure: stateful processes (windowed aggregations, join tables/indexes) must recover state; options are remote replication (slow per-message queries) or local state replicated periodically; Flink snapshots to HDFS, Samza/Kafka Streams use a compacted topic, VoltDB reprocesses redundantly; state may also be replayed/rebuilt from input streams; trade-offs depend on network vs disk characteristics.
- `#L201-L227` — Summary: stream processing as continuous batch over unbounded streams, with brokers/logs as the streaming filesystem; compares AMQP/JMS-style brokers (per-message assignment and acknowledgement, deletion after ack, good for async RPC/task queues) with log-based brokers (per-partition ordering, offset checkpointing, on-disk retention, rereading old messages).
- `#L228-L284` — Summary continued: log-based brokers resemble replication logs/log-structured storage and suit derived state/output; stream sources (activity events, sensors, market feeds) and databases-as-streams via change data capture or event sourcing with log compaction; keeping derived systems up to date and building fresh views; purposes (complex event processing, windowed analytics, materialized views); time reasoning (processing vs event time, stragglers); the three join types (stream-stream self-joins, stream-table enrichment, table-table materialized-view changes); and fault tolerance via microbatching, checkpointing, transactions, or idempotent writes.
- `#L285-L384` — References [1]–[43]: database systems texts, streaming/publish-subscribe papers, Kafka/Amazon Kinesis/DistributedLog, change data capture tools (Bottled Water, Maxwell, Debezium, Mongoriver, GoldenGate), realtime databases, Kafka Connect, and event sourcing/CQRS sources.
- `#L385-L462` — References [44]–[77]: domain-driven design, view maintenance and materialized views, immutability/accounting essays, Druid/Samza/Kafka, Datomic/Fossil deletion, CEP vs ESP, streaming SQL (CQL, Esper, SamzaSQL), HyperLogLog, Lambda architecture debate, local state, and Luwak/Samza full-text search (with page footer).
- `#L463-L500` — References [78]–[92]: Storm, streaming analytics (Streaming 102, Flink), MillWheel, Snowplow time handling, Azure Stream Analytics windowing, Samza state management, Photon, Samza newsfeed demo, exactly-once Kafka patterns, data-on-the-outside, data warehouse toolkit, "effectively-once," discretized streams, and Flink exactly-once (with trailing page marker).
