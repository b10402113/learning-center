# Skill scope and batching

Shared by skills that operate over a subject's nodes by scope. A skill points here instead of restating the parsing, so the rules have one home. `/batch-nodes` is the current consumer.

## Parse the arguments

The first positional argument is the **subject**. Flags may appear anywhere after it. `-max-subagents N` (default 3) sets the batch width. The remaining positional arguments are the **scope**, one of:

- **tier** — an argument matching `tier<N>` (for example `tier1`, `tier3`). Read `learn/<subject>/ROADMAP.md`, find the `### Tier <N> — ...` heading, and take node ids from the standard Markdown links `[<title>](nodes/<node-id>.md)` under it until the next `### Tier` heading or the end of the file.
- **explicit node ids** — positional arguments that are neither `tier<N>` nor a flag. Use them as written.
- **all** — no scope arguments. Take every node id from the `nodes/<node-id>.md` links in `ROADMAP.md`, in tier order.

Validate every resolved node id has a container at `learn/<subject>/nodes/<node-id>.md`. A missing container or tier fails the run before any work starts. Do not infer the subject from a node name or from the conversation.

## Decide work by state, not scope

Scope selects which nodes the run may touch; node frontmatter and the files on disk decide what each phase actually does. Read each node's `status` and `steps`:

- `status: draft`, or `steps: []` — the Nodes phase must build the plan, even when a draft carries stale step entries.
- A `confirmed` or `written` node with a plan — the Nodes phase is skipped; the Article phase writes only steps without a body.
- A step already has a body — the Article phase skips it unless the skill's force flag is set.
- A step has an `original.md` — the Article phase's node polish rewrites it (two passes); a step without one is not polished. A step with a plan is eligible for Generate.
- A `<step>.quiz.json` exists — the Quiz phase skips it unless the skill's force flag is set.

A force flag regenerates generated content. It must not rebuild a node's step plan; that belongs to `/nodes` or `/reset-nodes`.

## Batch the work

Partition the resolved nodes into batches of `max-subagents`. Process batches sequentially; nodes within a batch run in parallel. For each batch launch one `task` subagent per node — all calls in a single message, with the `subagent_type` the skill names. Wait for every subagent to return before starting the next batch, and show a progress line after each batch.

The unit depends on the phase:

- **Nodes** — one subagent per node.
- **Article** — one `publisher` per step by default; with the skill's per-node flag, one `publisher` per node and a node's steps run inside that subagent in order. After the publishers return, the node polish and publish are one CLI call each per node; their steps run inside the CLI and do not consume the subagent budget.
- **Generate** — no subagent: one render CLI call per node, in roadmap order.
- **Quiz** — one `quiz-agent` per node; a node's steps share that dispatch, and nodes may share a batch.

`max-subagents` caps how many units of a phase are in flight at once: nodes for Nodes, Quiz, and Article's per-node mode; steps for Article's default per-step mode. The node polish and Generate are one CLI call per node and do not consume that budget.

## Report

At the end, report per phase: succeeded, failed, and skipped, with a reason for each skip and the error for each failure. Point at the next command — rerun the batch for the failed items, run `/generate-images <subject>/<node>` for an image repair, run `/polish-article <subject>/<node>` for a text pass.
