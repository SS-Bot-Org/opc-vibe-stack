---
title: "Keep unattended GPT-6.3 runs going when an approach hits a blocker"
slug: codex-task-completion-prompt
summary: "OpenAI's Codex system-prompt excerpt for unattended tasks: change approach within scope instead of stopping, and say what could not be finished."
locale: en
tools:
  - codex
appliesTo: "Prompts and instruction files for GPT-6.3 Astra runs without supervision, such as API agents or scripted Codex tasks. Excerpt from OpenAI's Using GPT-6.3 guide, opened 2026-12-13."
tags:
  - prompts
  - automation
evidence: documentation-backed
wording: "If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition."
wordingLang: text
effect: "Official guide: this is an excerpt from the Codex system prompt, offered as a starting point when you need to tune task completion. For unsupervised tasks, the guide also says to define how to verify the result, give the model room to try different approaches, ask it to check with you before substituting a different result, and, if a blocker affects only part of the task, have it finish the rest and explain what it couldn't complete and why."
limits: "OpenAI recommends trimming broad instructions first and adding excerpts like this only to tune a specific behavior, comparing each change on the same tasks with your production reasoning settings. Continuing past a blocker raises the stakes of every action, so keep deletions, deploys, and other risky actions behind sandbox, approval, or permission settings rather than relying on the prompt. This site has not measured the effect."
officialSource: &a1
  title: "OpenAI API docs: Using GPT-6.3 (Prompting best practices, Task completion)"
  url: https://developers.openai.com/api/docs/guides/latest-model
  kind: docs
discoverySource: &a2
  title: iskunzhenbai, 2026-12-12
  url: https://x.com/iskunzhenbai/status/2131707179480813739
  kind: x
dateAdded: "2026-12-13"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-12-12"
    note: "Vibe Coding briefing tip: Codex system-prompt excerpt for unattended task completion"
publicSources:
  - *a1
  - *a2
---
