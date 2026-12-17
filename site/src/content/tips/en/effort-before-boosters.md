---
title: "Raise effort before adding IMPORTANT or MUST to prompts"
slug: effort-before-boosters
summary: "If Claude's work looks shallow, try a higher /effort level before stacking IMPORTANT, MUST, or \"be extra careful\" into your instructions."
locale: en
tools:
  - claude-code
appliesTo: "Claude Code with a model that supports effort levels (for example Fable, Opus 5.5, Sonnet 5.5). Guidance from Anthropic's 2026-12-08 blog post; /effort behavior per the model configuration docs opened 2026-12-13."
tags:
  - effort
  - prompts
  - memory
evidence: documentation-backed
wording: /effort high
wordingLang: text
effect: "Official guidance (Anthropic, \"Unhobbling agent harnesses\", 2026-12-08): avoid boosters such as IMPORTANT, MUST, and CRITICAL, and \"if work looks shallow, try higher effort before adding instructions.\" The post calls boosters a secondary, uncalibrated effort signal. On Anthropic's own small support-desk benchmark, a \"be extra careful on every ticket\" line raised cost about 11% per ticket on average; that is a vendor example, not a result to expect in your repository. Official docs: a level typed after /effort is saved as your default for the current model; pressing s in the /effort slider applies it to this session only (v2.1.257 or later)."
limits: "Available levels depend on the model, an unsupported level falls back to the highest supported one below it, and an organization can cap effort. Higher effort costs more tokens, so compare result and cost on a few of your own tasks. Removing boosters is about effort wording only: keep rules about approvals, forbidden paths, and other boundaries, and enforce the ones that must never be broken with permission rules or hooks. This site has not measured the effect of either change."
officialSource: &a1
  title: "Claude blog: Unhobbling agent harnesses (Overall guidance, Effort)"
  url: https://claude.dev/blog/unhobbling-agent-harnesses/
  kind: blog
discoverySource: &a2
  title: ClaudeDevs, 2026-12-08
  url: https://x.com/ClaudeDevs/status/2130377920824877172
  kind: x
dateAdded: "2026-12-13"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses: boosters add cost without accuracy gains on its benchmark"
  - date: "2026-12-10"
    note: "Vibe Coding briefing tip: drop IMPORTANT / MUST / be extra careful, use effort instead"
publicSources:
  - *a1
  - title: "Claude Code docs: Model configuration (Adjust effort level)"
    url: https://code.claude.com/docs/en/model-config#adjust-effort-level
    kind: docs
  - *a2
---
