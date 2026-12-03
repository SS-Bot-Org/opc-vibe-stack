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
wording: "bash -o pipefail -c 'npm test 2>&1 | tail -n 100'"
wordingLang: bash
effect: "Run this command in a package with an npm test script. It shows the last 100 lines of combined stdout and stderr and preserves a failing test’s exit status when tail succeeds. Anthropic’s PreToolUse example rewrites matched Bash commands before execution. When adapting it, enable pipefail in the shell that runs the rewritten pipeline."
limits: "The copyable command runs one test suite. For automatic filtering, register the vendor’s executable script as a Bash PreToolUse hook and keep its test-runner matcher. Check registration with /hooks, then deliberately fail a test and confirm the rewritten command exits nonzero. Earlier diagnostics can fall outside the last 100 lines. Token savings were not measured here."
officialSource: &a1
  title: "Claude Code docs: Manage costs effectively (Offload processing to hooks and skills)"
  url: https://code.claude.com/docs/en/costs
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-12-03"
status: active
internalBriefing:
  - date: "2026-11-26"
    note: "Vibe Coding briefing: PreToolUse hook to trim test/log output"
publicSources:
  - *a1
---
