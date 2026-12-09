---
source: sources/data-intensive/20261209/course/Designing Data-Intensive Applications.4.part.txt
source_type: text
source_lines: 203
part: 4
status: absorbed
absorbed_at: 2026-12-09
created: 2026-12-09
updated: 2026-12-09
---

# L1 overview

- Thrift's CompactProtocol is semantically equivalent to BinaryProtocol but packs field type and tag into one byte and uses variable-length integers, shrinking the record to 34 bytes.
- Protocol Buffers uses a single binary format, bit-packs differently but similarly to CompactProtocol, and fits the same record in 33 bytes.
- Whether a field is marked required or optional does not change its binary encoding; `required` only adds a runtime check.
- Field tags (not field names) carry the meaning of encoded data, so tags are essential for schema evolution.
- Adding fields with new tag numbers preserves forward and backward compatibility; added fields must be optional or have defaults, and tag numbers can never be reused.
- Changing a field's datatype risks precision loss or truncation (e.g. 64-bit to 32-bit); Protocol Buffers' repeated marker allows optional-to-repeated evolution while Thrift's list type permits nested lists.
- Avro is a binary format from 2009 (Hadoop subproject) with two schema languages (Avro IDL and JSON); it has no tags, so its encoding is just concatenated values and the most compact at 32 bytes.
- Avro needs an exact writer's schema to decode, and it resolves differences against the reader's schema by field name, ignoring extra fields and filling missing ones with defaults.
- Avro's evolution rules: add or remove only fields with default values; adding a field without a default breaks backward compatibility and removing one without a default breaks forward compatibility.

# L2 detail

- `#L1-L20` — Continuing the Thrift example: field type annotations and length indications; the shift from field names to numeric field tags (aliases); CompactProtocol as semantically equivalent to BinaryProtocol (34 bytes) via packing type and tag into one byte and variable-length integers with continuation bits.
- `#L21-L39` — Figure 4-3 for CompactProtocol; Protocol Buffers' single binary format (Figure 4-4) bit-packing slightly differently yet fitting the record in 33 bytes; the note that required vs optional makes no encoding difference and `required` only enables a runtime check to catch bugs.
- `#L40-L75` — Field tags and schema evolution: an encoded record as a concatenation of tagged, typed fields with unset fields omitted; tags—not names—define meaning, so names may change but tags may not; how adding new-tag fields keeps forward compatibility (unknown tags skipped via datatype length) and backward compatibility (added fields must be optional or defaulted); removing fields reverses the concerns and forbids reusing tags.
- `#L76-L99` — Datatypes and schema evolution: changing datatypes risks lost precision or truncation (32-bit reading a real 64-bit value); Protocol Buffers has no list type but a `repeated` marker that appears as the same tag multiple times, allowing optional-to-repeated evolution; Thrift's parameterized list type disallows that evolution but supports nested lists.
- `#L100-L143` — Avro introduction: a Hadoop subproject from 2009 motivated by Thrift's poor fit; its two schema languages (Avro IDL for humans, JSON for machines); the example `Person` schema in IDL and JSON; no tag numbers, so the binary encoding is just concatenated values (length-prefixed UTF-8 strings, variable-length integers) at 32 bytes, the most compact seen (Figure 4-5).
- `#L144-L183` — Avro decoding requires reading fields in schema order with the exact same schema as the writer; introducing the writer's schema (schema used to encode) and the reader's schema (schema the reading application expects); decoding resolves them side by side, matching fields by name, ignoring writer-only fields, and filling reader-expected missing fields with defaults (Figure 4-6).
- `#L184-L203` — Avro schema evolution rules: forward compatibility = new writer / old reader; backward compatibility = new reader / old writer; only add or remove fields that have a default value (e.g. `favoriteNumber` defaults to null); adding a field without a default breaks backward compatibility and removing one without a default breaks forward compatibility.
