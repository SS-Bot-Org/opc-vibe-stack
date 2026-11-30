---
title: Use opusplan so plan mode gets Opus
slug: opusplan
summary: "The official opusplan alias uses Opus during plan mode, then switches to Sonnet for execution."
locale: en
tools:
  - claude-code
appliesTo: "Claude Code, as documented on the model configuration page opened 2026-11-29. Which model each alias resolves to depends on the provider."
tags:
  - models
  - planning
evidence: documentation-backed
wording: "claude --model opusplan"
wordingLang: bash
effect: "opusplan is a special model alias: it uses opus during plan mode, then switches to sonnet for execution. You can start a session with claude --model opusplan, or type /model opusplan inside a session."
limits: "The opus, sonnet, and haiku aliases resolve to different model versions depending on the provider (the model configuration page lists the current mapping). To pin a specific version, use the full model name. This site did not compare plan quality or cost with and without opusplan."
officialSource: &a1
  title: "Claude Code docs: Model configuration (Model aliases)"
  url: https://code.claude.com/docs/en/model-config
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-28"
    note: "Vibe Coding briefing: claude --model opusplan"
publicSources:
  - *a1
---
