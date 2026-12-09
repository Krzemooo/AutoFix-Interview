---
screen: <screen-name>
status: draft
accepted:
mockups: [mockup.html]
images: []
---

# <Screen name>

## Purpose
- Question the view answers: <one sentence>
- User and context: <who, where, in a hurry?>
- Inspirations: <link or inspiration/NN-source.png: what we take from it>

## Data used
| Field shown | Source (JSON key / domain field) | Format | Placeholder? |
|---|---|---|---|
| <Vehicle name> | `vehicle.make` + `vehicle.model` | `Skoda Octavia III` | no |

Selectors needed: <`getHealthScore(items, today)`, ...>

## Layout & hierarchy
1. <First thing the eye hits>
2. <Second>
3. <Background / secondary>
- Above the fold at 390x844: <what must be visible>
- Primary CTA: <one>

## Components
| Block | Future component | Props | Tokens |
|---|---|---|---|
| <Card> | `features/<f>/<Name>.tsx` | `item, status, onDone` | `surface`, `lg`, `headline` |

## States & variants
| State | Mockup | Image | Notes |
|---|---|---|---|
| default | `mockup.html` | `01-default.png` | <...> |

- Also covered: <empty, long text, large font, dark mode>

## Motion & haptics
- <Element>: <spring `motion.spring.x` / stagger `motion.stagger`>; haptic <type> on <event>.
- Reduce motion: <fallback>

## Accessibility
- Roles and labels: <pressable → accessibilityRole + label>
- Touch targets >= 44x44 pt; contrast >= 4.5:1 light and dark; reading order: <...>

## Implementation notes
- Files: <`features/<f>/...`, `components/...`, `domain/...`>
- Token proposals: <none / new token + value + reason>

## Acceptance criteria
- [ ] <Observable, pass/fail item referencing a PNG or token>
- [ ] <Every state matches its PNG in light and dark>
- [ ] <Every pressable >= 44x44 pt with accessibilityLabel>

## Open questions
- <Question> (owner: <user / agent>)

## Decision log
- <YYYY-MM-DD>: <decision> (<why>). <who>

## Deviations
| Date | Item | Spec says | Built | Why | Type |
|---|---|---|---|---|---|
