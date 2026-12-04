# Tone registry template

Read an existing `prompts/tones/*.md` entry for local conventions. Use this shape and replace every sample value.

```markdown
---
author: "Example Author"
slug: example-author
aliases:
  - "Example Author"
source: "path/to/author-samples"
updated: "2026-01-01"
---

# Example Author

## 人稱與距離

[Describe the author’s relationship to the reader and how to express it.]

## 句型與節奏

[Describe repeatable sentence patterns and when they appear.]

## 轉場與用詞

[Describe transitions, language choices and any transferable signature phrases.]

## 解說與比喻

[Describe how the author makes an idea concrete and how humor fits.]

## 語氣界線

[State the evidence-backed limits that apply to course prose.]
```

Use a lowercase kebab-case slug matching the filename. If identifying an existing author's tone, retain their canonical slug and established aliases unless the user requests changes. Include at least one nonempty string alias. Use the actual date in `updated`. Use the supplied folder's repo-relative path for `source` when available, otherwise use its name as a provenance label or the user's supplied source label. Keep provenance in frontmatter, since polish receives the Markdown body as instructions.

Use the headings that serve the evidence. In the body, describe how to express the current lesson's material. Keep lesson facts, examples, headings, sequence and protected elements governed by the existing polish rules.
