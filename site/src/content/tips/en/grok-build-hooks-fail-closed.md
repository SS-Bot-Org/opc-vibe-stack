---
title: Make Grok Build guard hooks deny when they fail
slug: grok-build-hooks-fail-closed
summary: Grok Build TUI hooks fail open on timeouts and crashes. Set failClosed on a safety hook so a failure denies the action.
locale: en
tools:
  - grok-build
appliesTo: "Grok Build TUI hooks, per the Terminal UI hooks page (last updated 2026-11-23), opened 2026-12-06. The Agents Window has a separate hooks page."
tags:
  - hooks
  - security
evidence: documentation-backed
wording: |-
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "Bash",
          "hooks": [
            {
              "type": "command",
              "command": "sh -c 'exit 2'",
              "failClosed": true
            }
          ]
        }
      ]
    }
  }
wordingLang: text
effect: "This test fixture denies every matched Bash call. Use it only in a disposable trusted project, in .grok/hooks/guard-test.json. For an existing guard, merge failClosed into its command handler alongside type and command, retaining its own matcher and command. Official docs: exit 0 allows and exit 2 denies. Everything else, including timeouts, crashes, and malformed output, fails open: the failure is recorded and the tool call proceeds. With failClosed set to true on the hook, a run that times out, crashes, or returns output Grok cannot read denies the action instead. Grok also reads Claude Code hooks from .claude/settings.json, where the same setting is spelled \"onFailure\": \"block\", and Cursor .cursor/hooks.json files, which need failClosed as well."
limits: "Applies only to PreToolUse and UserPromptSubmit; on other events it is ignored and logged. PreToolUse hooks default to a 5-second timeout, so set timeout explicitly for slower checks. Project hooks run only after you trust the folder with /hooks-trust or --trust. Use it only on hooks that must refuse something; an unreliable check will also block routine calls. This site has not run a Grok Build hook test."
officialSource: &a1
  title: "Grok Build docs: Terminal UI hooks"
  url: https://docs.grok.com/build/features/hooks
  kind: docs
discoverySource: &a2
  title: tweekdev, 2026-12-01
  url: https://x.com/tweekdev/status/2127777664081481757
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-01"
    note: "Vibe Coding briefing tip: Grok Build security hooks should set failClosed true"
publicSources:
  - *a1
  - *a2
---
