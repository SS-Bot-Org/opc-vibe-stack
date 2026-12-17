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
effect: "The OpenAI Docs skill can update your API calls from gpt-6.2-astra to gpt-6.3-astra. Remove reasoning.mode if it is \"pro\". If you use \"ultrafast\", the replacement depends on the API. In Responses, set service_tier to \"fast\" or omit it. In the Agents API, update both fields in one request. For a saved agent, send model with service_tier set to \"fast\" or \"auto\". That change applies only to new sessions. For an existing session, send agent.model with agent.service_tier set to \"fast\" or null. Omitting the tier preserves \"ultrafast\" and the update fails."
limits: "Review the diff before you merge: the skill edits your code, and the guide still advises running your own evals on representative inputs after switching models. This is about your application's API calls; the Codex CLI's own default model is a separate setting (Codex CLI 0.177.3 made GPT-6.3 Astra the bundled default). This site has not run the migration."
officialSource: &a1
  title: "OpenAI API docs: Using GPT-6.3 (Migrating from GPT-6.2 Astra)"
  url: https://developers.openai.com/api/docs/guides/latest-model
  kind: docs
dateAdded: "2026-12-13"
lastVerified: "2026-12-17"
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
