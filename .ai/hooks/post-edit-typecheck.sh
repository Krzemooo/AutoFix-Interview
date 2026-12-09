#!/usr/bin/env bash
# PostToolUse(Edit|Write): run `tsc --noEmit` after a .ts/.tsx edit, if the project has TypeScript.
set -euo pipefail

root=${CLAUDE_PROJECT_DIR:-$(pwd)}
input=""
[ -t 0 ] || input=$(cat)

file=""
if [ -n "$input" ]; then
  if command -v jq >/dev/null 2>&1; then
    file=$(printf '%s' "$input" | jq -r '.tool_input.file_path // empty')
  elif command -v python3 >/dev/null 2>&1; then
    file=$(printf '%s' "$input" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("file_path",""))')
  fi
fi

case "$file" in *.ts|*.tsx) ;; *) exit 0 ;; esac
[ -f "$root/package.json" ] || exit 0
[ -x "$root/node_modules/.bin/tsc" ] || exit 0

cd "$root"
if ! out=$(node_modules/.bin/tsc --noEmit 2>&1); then
  { echo "TypeScript errors after editing $file:"; printf '%s\n' "$out" | head -n 30; } >&2
  exit 2
fi
exit 0
