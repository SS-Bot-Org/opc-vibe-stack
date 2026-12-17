---
title: "用 OpenAI Docs skill 把项目迁到 GPT-6.3 Astra"
slug: codex-migrate-gpt-6-3
summary: "在 Codex 里用一行 $openai-docs，让 OpenAI Docs skill 把项目里的 API 调用从 GPT-6.2 迁到 GPT-6.3 Astra。"
locale: zh
tools:
  - codex
appliesTo: "装有 OpenAI Docs skill 的 Codex，适用于通过 Responses API 或 Agents API 调用 gpt-6.2-astra 的项目。以 2026-12-13 查阅的 OpenAI《Using GPT-6.3》指南为准。"
tags:
  - models
  - migration
evidence: documentation-backed
wording: $openai-docs migrate this project to gpt-6.3-astra
wordingLang: text
effect: "OpenAI Docs skill 可以把项目的 API 调用从 gpt-6.2-astra 迁到 gpt-6.3-astra。若 reasoning.mode 为 \"pro\"，请移除该字段。原来使用 \"ultrafast\" 时，Responses API 可把 service_tier 改为 \"fast\" 或省略。Agents API 需要在同一请求里同时更新模型和服务层级。对已保存的 agent，提交 model 时将 service_tier 设为 \"fast\" 或 \"auto\"，这只影响新会话。对已有会话，提交 agent.model 时将 agent.service_tier 设为 \"fast\" 或 null。遗漏层级字段会保留 \"ultrafast\"，导致更新失败。"
limits: "合并前先看 diff：这个 skill 会改你的代码，而且指南仍建议换模型后用代表性输入跑一遍你自己的评测。这里说的是你应用里的 API 调用；Codex CLI 自己的默认模型是另一项设置（Codex CLI 0.177.3 已把 GPT-6.3 Astra 设为内置默认模型）。本站没有实际跑过这次迁移。"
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
