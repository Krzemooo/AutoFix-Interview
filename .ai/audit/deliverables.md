# Audit: deliverables (hand-off)

All items are required unless marked optional.

## Repository
- [ ] Link to the repo (public, or access granted to the reviewer).
- [ ] Clean `main`: builds from a fresh clone, no secrets, no stray files.

## README
- [ ] How to run in an emulator/simulator:
      `npm install` → `npx expo start` → `i` / `a` (Node version, Expo Go note).
- [ ] Decisions in 3–5 sentences: screen idea for the driver, stack, gorhom vs custom sheet,
      custom SVG chart instead of victory-native, data/domain split.
- [ ] Known issues: gorhom warnings (#2785) silenced deliberately; haptics not felt in emulators
      (best on a physical device via Expo Go, login required on iOS).
- [ ] Reduce motion support mentioned.
- [ ] AI workflow: tools/models used, how `.ai/` (rules, agents, skills, hooks) guided the work,
      where AI output was corrected and why.
- [ ] "What's next" section: what was cut and what would come next (e.g. notifications,
      details screen, persistence, real API).

## Demo video
- [ ] 30–60 s recording following [commands/record-demo.md](../commands/record-demo.md).
- [ ] Shows: entering animation, statuses, filter, mark as done, drawer open/close, tip change, chart.
- [ ] Linked or attached (README link or file in the repo if small).

## AI session export (mandatory)
- [ ] Session transcript exported (Claude Code: `/export`) and attached/linked.
- [ ] Export readable (not truncated); covers the main build session(s).

## Final checks
- [ ] [commands/run-checks.md](../commands/run-checks.md) all green.
- [ ] [ui-taste.md](ui-taste.md) scores ≥ 2 on every criterion.
- [ ] Audit log written ([log-template.md](log-template.md)).
