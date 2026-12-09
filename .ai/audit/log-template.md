# Audit log — template

Copy the block below for each audit run (append to the app's audit notes or PR description).

```md
## Audit <YYYY-MM-DD> — <scope: full | motion | ui | code | a11y | perf | deliverables>

Commit: <sha>   Auditor: <agent/human>   Devices: <iOS sim model / Android emulator API / phone>

### Checks
tsc ✅ | lint ✅ | jest ✅ <n>/<n> | expo install --check ✅ | expo-doctor ✅

### Scores
| Checklist | Passed / total | Notes |
|---|---|---|
| ui-taste | x / y | |
| motion-and-haptics | x / y | |

### Findings
| # | Severity | Where (file:line / screen) | Problem | Fix | Status |
|---|---|---|---|---|---|
| 1 | blocker/major/minor | | | | open/fixed |

### Verdict
<ready to hand off | blocked by: #1, #3>

### Next
- <top 1–3 actions>
```

## Rules
- Severities as in [agents/code-reviewer/report-format.md](../agents/code-reviewer/report-format.md).
- Every finding has a concrete fix; "looks off" is not a finding.
- Re-audit after fixes: new entry, reference the previous one.
