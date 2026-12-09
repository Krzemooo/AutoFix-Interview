# SPEC.md template

Copy [design/_template/SPEC.md](../../../design/_template/SPEC.md) to `design/<screen>/SPEC.md` at the
draft phase. Keep it <= ~80 lines; link files instead of repeating them.

## Frontmatter
```yaml
screen: home              # folder name
status: draft             # draft | accepted
accepted: 2026-12-09      # set only on explicit user acceptance
mockups: [mockup.html, mockup-drawer.html]
images: [01-default.png, 02-drawer.png]
```
- Any change to an accepted mockup sets `status: draft` until the user re-accepts.

## Sections and how to fill them
- **Purpose:** the one question the view answers, for whom, in what context. Inspiration links.
- **Data used:** each shown field → source (`data/*.json` key or domain type field) → format.
  Mark placeholders. Name the selectors needed (`getHealthScore`, `sortByUrgency`).
- **Layout & hierarchy:** top-to-bottom order, what is first/second/background, the fold, primary CTA.
- **Components:** each block → future component, props, tokens used (`surface`, `lg`, `headline`).
- **States & variants:** one line per state with its PNG; status variants (ok / soon / overdue);
  empty, long text, large system font, dark mode.
- **Motion & haptics:** springs (`motion.spring.*`), stagger, gestures, haptic per event
  ([rules/haptics.md](../../rules/haptics.md)). Mockups are static, so this text is the only source.
- **Accessibility:** roles, labels, touch targets, contrast, reduce motion, reading order.
- **Implementation notes:** map to future files from
  [rules/project-structure.md](../../rules/project-structure.md), e.g.
  `features/home/HealthHeader.tsx`, `domain/selectors.ts`. Token proposals go here.
- **Acceptance criteria:** checklist (below).
- **Open questions:** unresolved items with an owner; empty before acceptance if possible.
- **Decision log:** dated decisions and rejections from the brainstorm.
- **Deviations:** filled by implementers ([handoff.md](handoff.md)).

## Acceptance criteria rules
- Each item is observable and pass/fail, checked by a test, a screenshot compare, or a device check.
- Reference the PNG or token, not adjectives.
- Cover: content, hierarchy, every state, interactions, haptics, accessibility, dark mode.
```md
- [ ] Overdue card shows red bar, "●" icon and "N days overdue" text (01-default.png).
- [ ] "Urgent" filter shows only soon + overdue cards; selection haptic fires once.
- [ ] Every pressable is >= 44x44 pt and has an accessibilityLabel.
- [ ] Drawer opens with a spring, closes by swipe down and backdrop tap (02-drawer.png).
```
- Avoid: "looks nice", "feels premium", "fast".
