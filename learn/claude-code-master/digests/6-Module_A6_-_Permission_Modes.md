---
source: >-
  sources/claude-code-master/20261203/course/The Claude Code
  Masterclass/3-Volume A - Setup and Fundamentals/6-Module A6 - Permission
  Modes/6-Module_A6_-_Permission_Modes.en.txt
source_type: text
source_lines: 71
status: absorbed
created: '2026-12-03'
updated: '2026-12-03'
absorbed_at: '2026-12-03'
---

# L1 overview

- Permission modes are a toggle near the Claude Code chat window with five options: ask before edits, edit automatically, plan mode, auto mode, and bypass permissions.
- The modes trade control for speed: top modes approve almost everything (more control, slower), bottom modes reduce hand-holding (faster, less control).
- Auto mode and bypass permissions are hidden by default; enable them once in Settings → search Claude Code → check "allow bypass permission mode" (dangerously skip permissions) and auto mode.
- "Ask before edits" prompts approval before each edit; "edit automatically" edits the selected text or whole file but still asks approval for bash commands like opening a file in Notepad, with once/project/session scopes.
- Plan mode presents a plan to approve (auto-accept, manually edit, or keep planning); it is less used because you can just ask Claude in natural language for a plan, which appears in-chat.
- Bypass permissions runs without asking and was the author's prior default, but should be paired with workspace rules blocking destructive commands.
- Auto mode, the newest and recommended default, lets Claude pick the best permission per task and asks only for destructive, irreversible actions (e.g., deleting the whole workspace).

# L2 detail

- `#L1-L8` — The five permission modes, where the toggle lives, and the control-versus-speed trade-off.
- `#L9-L16` — Enabling auto mode and bypass permissions in Settings via the bypass/dangerously-skip checkbox.
- `#L17-L31` — Ask before edits vs edit automatically, the `demo.md` date-plus-Notepad example, bash approval prompts, and once/project/session permission scopes.
- `#L32-L48` — Plan mode walkthrough (plan sidebar, auto-accept/manual/continue planning) and why natural-language planning in auto mode is preferred.
- `#L49-L60` — Bypass permissions behavior, models still guarding destructive commands, optimizing for speed, and the need for workspace command restrictions.
- `#L61-L71` — Auto mode choosing the best mode per task, the delete-whole-workspace confirmation example, and the recommendation to use auto mode for balance.
