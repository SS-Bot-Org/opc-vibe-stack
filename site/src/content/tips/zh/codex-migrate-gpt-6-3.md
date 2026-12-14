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
effect: "官方指南：在 Codex 里，这一行会调用 OpenAI Docs skill 来迁移你的项目。手动做法是把模型从 gpt-6.2-astra 改成 gpt-6.3-astra；其他大部分设置、工具和 reasoning effort 都可以保留。GPT-6.3 Astra 不支持 Pro 模式和 Ultrafast 模式，所以要从 reasoning 对象里删掉 mode: \"pro\"，并把 service_tier \"ultrafast\" 改成 \"fast\" 或直接省略。在 Agents API 里，已保存 agent 的 tier 要和 model 在同一个请求里一起改，否则更新会失败。"
limits: "合并前先看 diff：这个 skill 会改你的代码，而且指南仍建议换模型后用代表性输入跑一遍你自己的评测。这里说的是你应用里的 API 调用；Codex CLI 自己的默认模型是另一项设置（Codex CLI 0.177.3 已把 GPT-6.3 Astra 设为内置默认模型）。本站没有实际跑过这次迁移。"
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
