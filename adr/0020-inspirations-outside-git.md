# 0020. Third-party inspiration screenshots stay out of git

- Status: Accepted
- Date: 2026-12-09

## Context
The design brainstorm used screenshots of other designers' work as inspiration (`design/home/inspiration/`).
The repo will be shared with reviewers and may be public; redistributing those images is not ours to do.

## Options
1. Commit them: full design history in the repo.
2. **Keep them local and gitignored**; describe in words what was taken from each.
3. Replace them with links: depends on external pages staying online.

## Decision
Option 2. `design/*/inspiration/` is in `.gitignore` and the files were removed from the index (commit `0e4f000`).
`design/home/DECISIONS.md` records what each inspiration contributed.

## Consequences
- A fresh clone has no inspiration images; the decision log still explains the design.
- The images remain in an earlier commit (`10f7853`); removing them from history would need a history rewrite.
