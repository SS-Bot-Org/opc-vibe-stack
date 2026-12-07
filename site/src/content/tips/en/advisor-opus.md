---
title: Let Sonnet do the work and consult Opus with --advisor
slug: advisor-opus
summary: Keep a cheaper main model for one session and let Claude consult a stronger advisor model at decision points.
locale: en
tools:
  - claude-code
appliesTo: "Claude Code advisor tool (experimental), as documented on 2026-12-06. Anthropic API, Claude Platform on AWS, or Claude Models on Google Cloud (Anthropic managed); the last two need v2.1.300 or later."
tags:
  - models
  - cost
evidence: documentation-backed
wording: "claude --model sonnet --advisor opus"
wordingLang: bash
effect: "Official docs: Sonnet runs the session and Claude decides when to consult the Opus advisor, which tends to happen before it commits to an approach, when an error keeps recurring, and before it declares a task done. The advisor receives the full conversation, including tool calls and results. The flag applies to this session only; /advisor opus saves advisorModel to your user settings, and /advisor off turns it off. The docs say this pairing typically costs less than running the stronger model throughout; that is the vendor's statement, not a measurement from this site."
limits: "Experimental, and not available on Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry. The advisor must rank at or above the main model; a lower-ranked advisor is not attached. If the main model does not support the requested advisor or availableModels excludes it, a foreground launch with --advisor exits with an error. A background session starts without the advisor in those cases. API accounts pay the Opus advisor’s input and output token rates. On subscription plans, this Sonnet–Opus pairing counts toward the plan’s usage limits. Each consultation rereads the full transcript without caching. The timing is model-driven: no setting forces or caps calls, though you can ask for a consultation in your prompt. This site has not measured cost or quality differences."
officialSource: &a1
  title: "Claude Code docs: Escalate hard decisions with the advisor tool"
  url: https://code.claude.com/docs/en/advisor
  kind: docs
discoverySource: &a2
  title: Damir_Akaza, 2026-11-30
  url: https://x.com/Damir_Akaza/status/2127554581420740926
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-01"
    note: "Vibe Coding briefing tip: claude --advisor opus"
  - date: "2026-12-04"
    note: "Sonnet main model with an Opus advisor; advisor usage checked against official docs"
publicSources:
  - *a1
  - *a2
---
