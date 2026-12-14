---
title: "Move a project to GPT-6.3 Astra with the OpenAI Docs skill"
slug: codex-migrate-gpt-6-3
summary: "In Codex, one $openai-docs line asks the OpenAI Docs skill to migrate a project's API calls from GPT-6.2 to GPT-6.3 Astra."
locale: en
tools:
  - codex
appliesTo: "Codex with the OpenAI Docs skill, for projects that call gpt-6.2-astra through the Responses API or Agents API. Per OpenAI's Using GPT-6.3 guide, opened 2026-12-13."
tags:
  - models
  - migration
evidence: documentation-backed
wording: $openai-docs migrate this project to gpt-6.3-astra
wordingLang: text
effect: "Official guide: in Codex, this line uses the OpenAI Docs skill to migrate your project. The manual equivalent is to change the model from gpt-6.2-astra to gpt-6.3-astra; most other settings, tools, and reasoning effort can stay. GPT-6.3 Astra does not support Pro mode or Ultrafast mode, so remove mode: \"pro\" from the reasoning object and change service_tier \"ultrafast\" to \"fast\" or omit it. In the Agents API, change a saved agent's tier in the same request as the model, or the update fails."
limits: "Review the diff before you merge: the skill edits your code, and the guide still advises running your own evals on representative inputs after switching models. This is about your application's API calls; the Codex CLI's own default model is a separate setting (Codex CLI 0.177.3 made GPT-6.3 Astra the bundled default). This site has not run the migration."
officialSource: &a1
  title: "OpenAI API docs: Using GPT-6.3 (Migrating from GPT-6.2 Astra)"
  url: https://developers.openai.com/api/docs/guides/latest-model
  kind: docs
dateAdded: "2026-12-13"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-12-12"
    note: "Vibe Coding briefing tip: $openai-docs migrate this project to gpt-6.3-astra"
publicSources:
  - *a1
  - title: "Codex CLI 0.177.3 release notes"
    url: https://github.com/openai/codex/releases/tag/rust-v0.177.3
    kind: docs
---
