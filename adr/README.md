# Architecture Decision Records

One file per decision: the problem, the options considered, what was chosen and why, and the consequences.
Format: short [MADR](https://adr.github.io/madr/)-style. Status is `Accepted` unless a later ADR supersedes it.
All decisions were taken on 2026-12-09 while building the prototype.

## Platform and process
| # | Decision |
|---|---|
| [0001](0001-expo-sdk-58-and-expo-go.md) | Expo SDK 58 and Expo Go, installs only via `npx expo install` |
| [0002](0002-single-route-expo-router.md) | Default template with Expo Router, one route |
| [0003](0003-layered-project-structure.md) | Layered `src/` structure: data → domain → features |
| [0004](0004-agent-instructions-in-ai-folder.md) | Agent instructions in `.ai/`, all written text in English |
| [0005](0005-design-first-html-mockups.md) | Design first: HTML mockups accepted before React |

## Product and UI
| # | Decision |
|---|---|
| [0006](0006-home-screen-concept.md) | Home answers "what needs attention on my car" |
| [0007](0007-information-density-on-home.md) | No health score, no filter, no second attention box |
| [0008](0008-svg-car-model-with-hotspots.md) | Drawn SVG car model with status hotspots |
| [0009](0009-light-theme-only.md) | Light theme only |
| [0010](0010-colour-semantics.md) | Orange means action and "now"; status is colour + icon + text |
| [0011](0011-bottom-nav-with-central-tip.md) | Docked bottom nav with a central Tip button |

## Implementation
| # | Decision |
|---|---|
| [0012](0012-gorhom-bottom-sheet.md) | Drawer on `@gorhom/bottom-sheet` |
| [0013](0013-custom-svg-chart.md) | Custom SVG chart instead of a chart library |
| [0014](0014-semantic-haptics-wrapper.md) | Semantic haptics wrapper |
| [0015](0015-random-tip-without-repeat.md) | Random tip without repeat, picked before opening |
| [0016](0016-demo-dates-relative-to-today.md) | Sample dates shift with today's date |
| [0017](0017-done-reschedules-by-interval.md) | "Done" reschedules the item by its interval |
| [0018](0018-subtle-motion.md) | Subtle motion: no bounce, eased drawer |
| [0019](0019-test-pure-logic-with-jest-expo.md) | Test pure logic with jest-expo |
| [0020](0020-inspirations-outside-git.md) | Third-party inspiration screenshots stay out of git |

## New ADR
Copy the structure of any file: Status, Context, Options, Decision, Consequences. Next number, kebab-case title.
