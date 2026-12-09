#!/usr/bin/env bash
# Stop: once per stop, remind the agent about checklists when .ts/.tsx files changed.
set -euo pipefail

root=${CLAUDE_PROJECT_DIR:-$(pwd)}
input=""
[ -t 0 ] || input=$(cat)

# Avoid loops: Claude sets stop_hook_active when a Stop hook already continued the turn.
if printf '%s' "$input" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true'; then exit 0; fi

[ -f "$root/package.json" ] || exit 0
cd "$root"
changed=$(git status --porcelain -- '*.ts' '*.tsx' 2>/dev/null | head -n 20 || true)
[ -z "$changed" ] && exit 0

cat >&2 <<'EOF'
Before finishing, confirm (or state what was skipped):
- .ai/commands/run-checks.md: tsc, lint, jest, expo-doctor
- UI changed: .ai/agents/ui-builder/taste-checklist.md
- Motion/haptics changed: .ai/audit/motion-and-haptics.md
- New domain/lib logic has tests (.ai/agents/test-engineer/what-to-test.md)
- README updated if behavior or setup changed
EOF
exit 2
