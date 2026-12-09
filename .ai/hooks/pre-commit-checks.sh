#!/usr/bin/env bash
# git pre-commit or Claude PreToolUse(Bash): tsc + lint + jest; skips what is not configured.
set -euo pipefail

root=${CLAUDE_PROJECT_DIR:-$(git rev-parse --show-toplevel 2>/dev/null || pwd)}

# As a Claude hook: only act on `git commit`.
if [ ! -t 0 ]; then
  input=$(cat)
  if [ -n "$input" ] && ! printf '%s' "$input" | grep -q 'git commit'; then exit 0; fi
fi

[ -f "$root/package.json" ] || { echo "pre-commit-checks: no package.json, skipping" >&2; exit 0; }
cd "$root"
bin=node_modules/.bin
failed=""

run() { # name, command...
  local name=$1; shift
  echo "pre-commit-checks: $name" >&2
  "$@" >&2 || failed="$failed $name"
}

if [ -f tsconfig.json ] && [ -x "$bin/tsc" ]; then run tsc "$bin/tsc" --noEmit; fi
if grep -q '"lint"[[:space:]]*:' package.json; then run lint npm run -s lint; fi
if [ -x "$bin/jest" ] && grep -q '"jest"' package.json; then run jest "$bin/jest" --ci --passWithNoTests; fi

if [ -n "$failed" ]; then
  echo "pre-commit-checks: failed:$failed — fix before committing (see .ai/commands/run-checks.md)" >&2
  exit 2
fi
exit 0
