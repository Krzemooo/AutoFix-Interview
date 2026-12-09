# design/

Accepted UI designs: HTML mockups, exported PNGs and a spec per screen.
Produced by the [design-first skill](../.ai/skills/design-first/README.md); read it before adding anything here.
An accepted folder is the source of truth for implementation in `src/`.

## Layout
```
design/
  README.md
  tools/export.mjs        # mockup*.html -> PNG, 390x844 @2x, zero dependencies
  _template/              # copy to start a new screen
    mockup.html           # tokens as CSS variables, type classes, device frame
    SPEC.md               # spec skeleton with frontmatter
  _example/               # pipeline sample (not an accepted design)
  <screen-name>/          # kebab-case, e.g. home
    mockup.html           # default state
    mockup-<state>.html   # drawer, modal-<name>, empty, overdue, ...
    01-default.png        # exported after acceptance, 780x1688
    02-<state>.png        # one per extra state; -dark suffix for dark mode
    SPEC.md               # status, spec, acceptance criteria, decision log, deviations
    inspiration/          # optional: user references
```
Folders starting with `_` are tooling, never screens.

## Status
`SPEC.md` frontmatter holds the status:
```yaml
status: draft        # brainstorm in progress; do not implement
status: accepted     # user accepted on `accepted: YYYY-MM-DD`; implement from here
```
Any change to an accepted mockup sets it back to `draft` until the user re-accepts.

## Start a screen
```bash
cp -R design/_template design/<screen-name>
```

## Export PNGs (after acceptance)
```bash
node design/tools/export.mjs design/<screen-name>          # light
node design/tools/export.mjs design/<screen-name> --dark   # dark
```
Needs Node >= 22 and a local Chrome (`$CHROME_PATH` overrides the lookup).
Details: [export.md](../.ai/skills/design-first/export.md).

## Rules
- No `node_modules`, build output or temp previews in this folder.
- PNGs are generated; edit the mockup, then re-export.
- Implementers log deviations in `SPEC.md` ([handoff.md](../.ai/skills/design-first/handoff.md)).
