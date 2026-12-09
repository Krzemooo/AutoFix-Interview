# Export

Run only after `SPEC.md` has `status: accepted`. Re-run after any later mockup change.

## Command
```bash
node design/tools/export.mjs design/<screen>          # light
node design/tools/export.mjs design/<screen> --dark   # dark, files end with -dark
node design/tools/export.mjs design/<screen> --out /tmp/x   # anywhere else (previews)
```
- Renders every `mockup*.html` in the folder at 390x844, device scale 2 → PNG 780x1688.
- Mobile emulation, `prefers-color-scheme` emulated, waits for load and fonts.
- Zero repo dependencies: Node >= 22 (global `WebSocket`) + a local Chrome, driven over CDP.

## Naming
| Mockup | PNG |
|---|---|
| `mockup.html` | `01-default.png` |
| `mockup-<state>.html` | `NN-<state>.png`, NN = alphabetical order after default |
| with `--dark` | `NN-<state>-dark.png` |
- Old `NN-*.png` of the same mode in the output folder are deleted first, so removed states do not linger.

## Chrome lookup
1. `$CHROME_PATH`
2. `/Applications/Google Chrome.app/...` (macOS system Chrome)
3. puppeteer caches: `~/.omp/puppeteer/chrome/*`, `~/.cache/puppeteer/chrome/*`
4. `/usr/bin/google-chrome`, `/usr/bin/chromium`, `/usr/bin/chromium-browser`

## Verify
```bash
file design/<screen>/*.png     # every PNG: 780 x 1688
```
- `read` at least one PNG per state and compare with the accepted preview.
- List the images in `SPEC.md` frontmatter `images:`. Light set only: the app has no dark theme (`--dark` is unused).
- Commit mockups, PNGs and `SPEC.md` together.

## Troubleshooting
- `No Chrome found` → `CHROME_PATH=/path/to/chrome node design/tools/export.mjs …`.
- Wrong font or blank text → external font blocked; use the system font stack.
- Overlay state shows no base screen → iframe `src` must be relative (`mockup.html`).
- Do not replace the script with `chrome --headless --screenshot --window-size=390,844`:
  on macOS that renders a 500x757 viewport (tested), not 390x844.
