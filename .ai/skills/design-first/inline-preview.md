# Inline preview

Goal: the user sees the rendered mockup inside the session after every change.
Images reach the user as attachments of tool results, not as HTML in chat text.

## A. eval `browser` helper (primary, tested 2026-12-09)
Headless WebKit tab; `tab.screenshot()` attaches the image inline to the eval result.
```js
const tab = await browser.open({ name: "design",
  url: "file:///<repo>/design/<screen>/mockup.html" });
await tab.emulate({ viewport: { width: 390, height: 844, deviceScaleFactor: 2 },
  colorScheme: "light" });
await tab.reload();
await tab.screenshot();
```
- After an edit: `await tab.reload(); await tab.screenshot();` in one cell.
- Other state: `await tab.goto("file:///<repo>/design/<screen>/mockup-drawer.html")`.
- Dark mode: `colorScheme: "dark"` (applies to all WebKit tabs; last call wins).
- Use an absolute `file://` path. Done: `await browser.close({ name: "design" })`.
- Inspect values when the user asks "why": `await tab.styles(".card")`, `await tab.box(".cta")`.

## B. Chrome render + `read` (fallback, pixel-identical to the final export)
Use when the browser helper is unavailable or before acceptance to check Chrome output.
```bash
node design/tools/export.mjs design/<screen> --out /tmp/design-preview
```
Then `read /tmp/design-preview/01-default.png`: the image is shown inline.
Never preview into the screen folder before acceptance (no PNGs there until accepted).

## C. User's own browser (optional, not inline)
- macOS: `open design/<screen>/mockup.html` opens it in the default browser for live inspection.
- Ask the user to set the window or devtools device to 390x844; still show A or B in the session.

## Not used
- HTML (`<iframe>`, `<img>`) inside chat replies: the chat renders Markdown text, so it is not a reliable
  preview. Always attach a real image via A or B.
- No form/`ask` tool with images exists in this harness (checked 2026-12-09).

## Presenting
- One image per message turn, captioned: `Round N: <what changed>. <one closed question>`.
- Before asking for acceptance: show every state in light and dark.
- If the render differs from intent (clipping, overflow), fix it before showing it.
