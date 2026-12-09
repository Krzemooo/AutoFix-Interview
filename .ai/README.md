# .ai — instructions for AI agents (AutoFix)

Instructions for coding agents (Claude Code, Cursor, Codex) working on the AutoFix recruitment task:
a React Native + Expo + TypeScript app — driver home screen, drawer with a random tip, image and chart,
springy animations, haptics.

Technical knowledge comes from stack research (Expo SDK 58, RN 0.88, as of 2026-12-09).
Take versions from [rules/expo-stack.md](rules/expo-stack.md), never from model memory.

## Reading order
0. [Product brief](../docs/product-brief.md) — product context. Read first.
1. [rules/](rules/README.md) — always apply. Read all of them before the first change.
   Start with [rules/language.md](rules/language.md).
2. [agents/](agents/README.md) — roles. Pick the one matching the task.
3. [skills/](skills/README.md) — recipes for specific pieces. Read only the one you need.

Supporting:
- [commands/](commands/README.md) — slash-command style procedures.
- [hooks/](hooks/README.md) — automated check scripts (PreToolUse/PostToolUse/Stop).
- [audit/](audit/README.md) — checklists for reviewing the finished app and the hand-off.

## Map
| Directory | Contents | When |
|---|---|---|
| `rules/` | language, stack, structure, TS, motion, haptics, UI, code style | always |
| `agents/` | ui-builder, code-reviewer, test-engineer, drawer-motion-specialist, expo-setup | when delegating a role |
| `skills/` | setup, drawer, SVG chart, haptics, random pick, entering animations, JSON data, tokens | when building a piece |
| `commands/` | new-component, new-feature, review, add-tests, run-checks, audit-motion, record-demo | repeatable tasks |
| `hooks/` | 4 `.sh` scripts | automation in Claude Code / git |
| `audit/` | checklists + log entry template | before hand-off |

## Format conventions
- All file content in English (see [rules/language.md](rules/language.md)); file names kebab-case.
- File ≤ ~80 lines. Bullet lists, imperative mood, code samples ≤ ~15 lines.
- Element with details = folder: short `README.md` with links + detail files.
- YAML frontmatter: `name`, `description` (1 sentence: when to use) in agents, skills and commands;
  agents also `tools` (list) and optionally `model`.
- `[UNVERIFIED]` = not confirmed by the research/docs. Check before relying on it.
- Relative links only.

## Wiring into tools (description only — files outside `.ai/` are created by a human)
- **Claude Code:** add to root `CLAUDE.md`: "Read `.ai/README.md` and all of `.ai/rules/`".
  Copy/symlink agents to `.claude/agents/<name>.md` (Claude Code expects `tools` as a comma-separated
  string `[UNVERIFIED for YAML list form]`), commands to `.claude/commands/`, skills to
  `.claude/skills/<name>/SKILL.md`. Hooks: [hooks/README.md](hooks/README.md).
- **Cursor:** a `.cursor/rules/ai.mdc` rule with `alwaysApply: true` pointing to `.ai/rules/`;
  attach agents and skills in chat via `@.ai/...`.
- **Codex:** root `AGENTS.md` with the same pointer; run commands with
  "follow the steps in `.ai/commands/<name>.md`".
