# skills/ — recipes for specific pieces

Each skill is a folder: `README.md` (frontmatter, when to use, steps) + detail files.
Read only the skill you need. Rules from [rules/](../rules/README.md) always take precedence.

| Skill | When | Details |
|---|---|---|
| [design-first](design-first/README.md) | before coding any screen/modal/drawer/state: HTML mockup brainstorm → acceptance → PNG + SPEC in `design/` | [brainstorm](design-first/brainstorm.md), [mockup-rules](design-first/mockup-rules.md), [inline-preview](design-first/inline-preview.md), [export](design-first/export.md), [spec-template](design-first/spec-template.md), [handoff](design-first/handoff.md) |
| [expo-project-setup](expo-project-setup/README.md) | scaffolding, installs, tsconfig, running | [install](expo-project-setup/install.md), [run](expo-project-setup/run.md) |
| [local-data-json](local-data-json/README.md) | JSON data, types, mapper, selectors | [data-shape](local-data-json/data-shape.md), [mapper-and-selectors](local-data-json/mapper-and-selectors.md) |
| [theme-tokens](theme-tokens/README.md) | colors, spacing, typography, motion | [tokens-example](theme-tokens/tokens-example.md) |
| [bottom-sheet-drawer](bottom-sheet-drawer/README.md) | drawer (gorhom or custom) | [gorhom](bottom-sheet-drawer/gorhom.md), [custom-sheet](bottom-sheet-drawer/custom-sheet.md), [pitfalls](bottom-sheet-drawer/pitfalls.md) |
| [svg-chart](svg-chart/README.md) | bar chart / gauge in the drawer or hero | [examples](svg-chart/examples.md) |
| [haptics-feedback](haptics-feedback/README.md) | `lib/haptics.ts` wrapper | [wrapper](haptics-feedback/wrapper.md) |
| [random-tip-no-repeat](random-tip-no-repeat/README.md) | random tip without repeating | [test](random-tip-no-repeat/test.md) |
| [entering-animations](entering-animations/README.md) | entering, stagger, layout animations | [examples](entering-animations/examples.md) |

## Suggested build order
design-first (per screen, before any React) → setup → theme-tokens → local-data-json → screen (ui-builder) →
haptics-feedback → bottom-sheet-drawer + random-tip-no-repeat → svg-chart → entering-animations.
