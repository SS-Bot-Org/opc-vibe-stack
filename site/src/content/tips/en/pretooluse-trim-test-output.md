---
title: Trim test output before Claude sees it
slug: pretooluse-trim-test-output
summary: "Official costs guidance: a PreToolUse hook can keep only the last 100 lines of test output instead of a huge log."
locale: en
tools:
  - claude-code
appliesTo: "Claude Code, as documented on the costs page opened 2026-11-29. The example rewrites npm test, pytest, and go test Bash calls."
tags:
  - hooks
  - costs
  - context
evidence: documentation-backed
wording: "$cmd 2>&1 | tail -n 100"
wordingLang: bash
effect: "The official costs page shows a PreToolUse hook that preprocesses Bash input before Claude sees it. For commands matching npm test, pytest, or go test, the hook rewrites the command so only the last 100 lines of output are returned, cutting a large log down to a short tail. Anthropic's example lives at ~/.claude/hooks/filter-test-output.sh, is registered under hooks.PreToolUse with matcher Bash, and can be checked with /hooks."
limits: "The documented regex only matches npm test, pytest, and go test, with a tight pattern for trailing arguments; other runners are left unchanged. The hook only sees Bash tool calls, so an @ file reference still bypasses PreToolUse. The script needs jq, must be executable, and should be verified with /hooks or claude --debug-file. This site did not measure token savings from the hook."
officialSource: &a1
  title: "Claude Code docs: Manage costs effectively (Offload processing to hooks and skills)"
  url: https://code.claude.com/docs/en/costs
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-26"
    note: "Vibe Coding briefing: PreToolUse hook to trim test/log output"
publicSources:
  - *a1
---
