# hooks/ — automated checks for Claude Code (and git)

Claude Code hooks are shell commands run on agent events. They read a JSON payload on stdin
(`tool_name`, `tool_input`, …). Exit 0 = OK; exit 2 = block/feedback, stderr is shown to the agent.

| Script | Event | What it does |
|---|---|---|
| [guard-install.sh](guard-install.sh) | `PreToolUse` (Bash) | blocks `npm install` / `yarn add` / `pnpm add` / `bun add` of Expo-native packages; tells the agent to use `npx expo install` |
| [post-edit-typecheck.sh](post-edit-typecheck.sh) | `PostToolUse` (Edit/Write) | `tsc --noEmit` after editing `.ts`/`.tsx` when `package.json` + TypeScript exist |
| [pre-commit-checks.sh](pre-commit-checks.sh) | `PreToolUse` (Bash, `git commit`) or git `pre-commit` | tsc + lint + jest, skipping what is not configured |
| [stop-summary.sh](stop-summary.sh) | `Stop` | once per stop, reminds about checklists if `.ts`/`.tsx` files changed |

All scripts: `set -euo pipefail`, exit 0 when there is no `package.json` (nothing to check), JSON parsing
via `jq` (fallback `python3`; neither → allow).

## Wiring (example — create `.claude/settings.json` yourself)
```json
{
  "hooks": {
    "PreToolUse": [
      { "matcher": "Bash", "hooks": [
        { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.ai/hooks/guard-install.sh" },
        { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.ai/hooks/pre-commit-checks.sh" } ] }
    ],
    "PostToolUse": [
      { "matcher": "Edit|MultiEdit|Write", "hooks": [
        { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.ai/hooks/post-edit-typecheck.sh" } ] }
    ],
    "Stop": [
      { "hooks": [ { "type": "command", "command": "\"$CLAUDE_PROJECT_DIR\"/.ai/hooks/stop-summary.sh" } ] }
    ]
  }
}
```

## Git pre-commit (optional)
```bash
ln -s ../../.ai/hooks/pre-commit-checks.sh .git/hooks/pre-commit
```

## Manual test
```bash
echo '{"tool_input":{"command":"npm install react-native-reanimated"}}' | .ai/hooks/guard-install.sh; echo $?   # 2
echo '{"tool_input":{"command":"npx expo install react-native-reanimated"}}' | .ai/hooks/guard-install.sh; echo $?  # 0
```
