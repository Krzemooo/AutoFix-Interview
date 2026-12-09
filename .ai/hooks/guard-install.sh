#!/usr/bin/env bash
# PreToolUse(Bash): block installing Expo-native packages without `npx expo install`.
set -euo pipefail

input=$(cat)
if command -v jq >/dev/null 2>&1; then
  cmd=$(printf '%s' "$input" | jq -r '.tool_input.command // empty')
elif command -v python3 >/dev/null 2>&1; then
  cmd=$(printf '%s' "$input" | python3 -c 'import json,sys; print(json.load(sys.stdin).get("tool_input",{}).get("command",""))')
else
  exit 0
fi
[ -z "$cmd" ] && exit 0

native='^(expo(-[a-z0-9-]+)?|@expo/[a-z0-9-]+|react|react-dom|react-native(-[a-z0-9-]+)?|@react-native(-community)?/[a-z0-9-]+|@shopify/react-native-skia|@gorhom/bottom-sheet|jest-expo)(@.*)?$'

# Split chained commands into one segment per line.
cmd=${cmd//&&/$'\n'}; cmd=${cmd//||/$'\n'}; cmd=${cmd//;/$'\n'}; cmd=${cmd//|/$'\n'}

blocked=""
set -f # no glob expansion of words
while IFS= read -r seg; do
  set -- $seg
  while [ $# -ge 2 ]; do
    pair="$1 $2"; shift
    case "$pair" in
      "npm install"|"npm i"|"npm add"|"yarn add"|"pnpm add"|"pnpm install"|"pnpm i"|"bun add") ;;
      *) continue ;;
    esac
    shift
    for pkg in "$@"; do
      case "$pkg" in -*) continue ;; esac
      if [[ "$pkg" =~ $native ]]; then blocked="$blocked $pkg"; fi
    done
    break
  done
done <<< "$cmd"

if [ -n "$blocked" ]; then
  {
    echo "Blocked:${blocked} — Expo-native packages must be installed with 'npx expo install'."
    echo "Use: npx expo install${blocked}   (dev deps: add '-- -D')"
    echo "npm latest (Reanimated 4.8 / worklets 0.14 / RNGH 3.5) breaks Expo Go SDK 58. See .ai/rules/expo-stack.md"
  } >&2
  exit 2
fi
exit 0
