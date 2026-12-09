# commands/ — slash-command procedures

Each file = one command: frontmatter (`name`, `description`) + steps. In Claude Code copy to
`.claude/commands/`; elsewhere say "follow `.ai/commands/<name>.md`". `$ARGUMENTS` = text after the command.

| Command | Use |
|---|---|
| [new-component](new-component.md) | add a UI component following tokens and rules |
| [new-feature](new-feature.md) | add a feature end to end: data → domain → view → tests |
| [review](review.md) | review the current diff with the code-reviewer agent |
| [add-tests](add-tests.md) | add tests for a file or module |
| [run-checks](run-checks.md) | tsc, lint, jest, expo-doctor |
| [audit-motion](audit-motion.md) | audit motion and haptics of the running app |
| [record-demo](record-demo.md) | record a 30–60 s demo video on simulator/emulator |
