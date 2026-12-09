# audit/ — checklists for the finished app

Use after a feature is done and always before hand-off. Run them on the running app
(iOS simulator + Android emulator; haptics on a physical phone) and on the code.

| Checklist | Covers |
|---|---|
| [ui-taste.md](ui-taste.md) | task scoring criteria: taste and details, motion, driver idea, code, AI workflow, communication |
| [motion-and-haptics.md](motion-and-haptics.md) | springs, gestures, drawer, haptics, reduce motion |
| [code-quality.md](code-quality.md) | types, structure, data vs view, tests, dependencies |
| [performance.md](performance.md) | 60 fps, renders, images, startup |
| [a11y.md](a11y.md) | labels, roles, targets, contrast, font scaling, reduce motion |
| [deliverables.md](deliverables.md) | what must be handed off |
| [log-template.md](log-template.md) | template for one audit entry |

## How
1. Pick the checklist(s) relevant to the change (before hand-off: all).
2. Mark each item `✅` / `⚠️` / `❌` with a short note; `n/a` with a reason.
3. Every `❌` → `file:line` or screen + concrete fix.
4. Write the result using [log-template.md](log-template.md).
5. Fix by visibility to the reviewer: broken demo > motion/haptics > UI polish > code nits.

## Result format
- Score per checklist: `passed / total`, list of `❌` and `⚠️` with fixes.
- One-line verdict: "ready to hand off" or "blocked by: …".
- Command: [commands/audit-motion.md](../commands/audit-motion.md) automates the motion part.
