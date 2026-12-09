# 0004. Agent instructions in `.ai/`, all written text in English

- Status: Accepted
- Date: 2026-12-09

## Context
The app is built with AI agents, several in parallel. Without shared, verified instructions each agent falls back to
training data (old Reanimated/Gesture Handler APIs, wrong versions) and to its own conventions.
The user writes prompts in Polish and English; the repo is read by an international team.

## Options
1. **Tool-agnostic `.ai/` folder**: `rules/` (always on), `agents/` (roles), `skills/` (recipes), `commands/`, `hooks/`, `audit/`;
   short files, folder-per-item when details are needed; `AGENTS.md` as the entry point.
2. Tool-specific config only (`.claude/`, `.cursor/rules`): locks the workflow to one tool.
3. One long `CONTRIBUTING.md`: hard for agents to load selectively.

## Decision
Option 1, fed by a research sub-agent's verified version report. Every file written to the repo is English;
chat replies may be Polish (`.ai/rules/language.md`).

## Consequences
- Agents read only the rule/skill they need; facts not verified are marked `[UNVERIFIED]`.
- Decisions taken during the build (light theme, motion, no `withInitialValues`) are written back into `.ai/` so later agents do not undo them.
- The folder must be kept in sync with the code; stale guidance is a risk.
