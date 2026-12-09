# Mockup rules

Start from `design/_template/mockup.html` (tokens, type classes, device frame already set).

## File
- One self-contained file per screen state: inline `<style>`, inline SVG, no external CSS/JS/CDN.
- Allowed: relative images in `design/<screen>/assets/`; a web font `<link>` only if the app ships that font.
- No JS frameworks. Avoid JS entirely; states are separate files, not toggles.
- `<body>` is the device: `width: 390px; height: 844px; overflow: hidden`.
- Safe areas: `--safe-top: 47px`, `--safe-bottom: 34px`; pad the screen top and sticky bottom with them.
- No animation; frames are static. Describe motion in `SPEC.md`.

## Tokens as CSS variables
| `src/theme/` | CSS |
|---|---|
| `colors.surfaceAlt` | `--surface-alt` (camelCase → kebab-case) |
| `spacing.lg` | `--lg` (`--xs` … `--xxxl`) |
| `radii.md` | `--r-md` (`--r-sm` … `--r-pill`) |
| `typography.headline` | class `.headline` (`.display` … `.caption`) |
- Light values in `:root`, dark in `@media (prefers-color-scheme: dark)`; same keys in both.
- New token needed? Add it to `:root` and to `SPEC.md` Implementation notes as a token proposal.

## States
- Each visual state = `mockup-<state>.html`: `drawer`, `modal-<name>`, `empty`, `overdue`, `error`, `loading`.
- State names: lowercase `a-z0-9-` (the export script relies on it).
- Overlays reuse the base screen as a background layer instead of copying markup:
```html
<iframe class="under" src="mockup.html" inert tabindex="-1" aria-hidden="true"></iframe>
<div class="backdrop"></div>
<section class="sheet" role="dialog" aria-label="Mechanic tip">…</section>
```
- Component variants inside a file use data attributes, styled by attribute selectors:
```html
<article class="card" data-status="overdue">…<span class="pill">● 3 days overdue</span></article>
```
```css
.card[data-status="overdue"] { --status: var(--danger); }
```

## Data and copy
- Realistic values: names, km, currency, dates relative to today (`in 12 days`, `3 days overdue`).
- Format like the app will: `187 420 km`, `2 340 PLN`, tabular numbers.
- One long string per list to prove truncation or wrapping.
- Placeholders: `<span data-placeholder>…</span>`; list them in `SPEC.md` Data used.
- English UI copy, short and concrete; no lorem ipsum.

## Quality bar
- Every interactive element: `min-height: 44px`, a real `<button>` / `role`, an `aria-label` if no text.
- Status = color + icon + text, never color alone.
- One primary CTA (`--accent`) per view; max 3 type levels per card.
- Text contrast >= 4.5:1 in light and dark.
- Section gaps (`--xl`, `--xxl`) larger than in-card gaps (`--sm`, `--md`).
- Check the fold: the main answer is visible without scrolling at 390x844.
