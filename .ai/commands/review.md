---
name: review
description: Use before committing or handing off to review the current changes against project rules.
argument-hint: [path | commit range] (default: uncommitted diff)
---

# /review $ARGUMENTS

1. Scope: `$ARGUMENTS` if given, else `git diff HEAD --stat` + `git diff HEAD`.
2. Run [run-checks.md](run-checks.md); record the results in the report header.
3. Act as [agents/code-reviewer](../agents/code-reviewer/README.md):
   go through [criteria.md](../agents/code-reviewer/criteria.md) file by file.
4. Output in [report-format.md](../agents/code-reviewer/report-format.md): severity, `file:line`, fix.
5. Do not edit code during review. Fixes are a separate step after the report is accepted.
6. If the change touches motion/haptics, also run [audit-motion.md](audit-motion.md).
