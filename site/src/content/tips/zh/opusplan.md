---
title: 用 opusplan，让计划阶段走 Opus
slug: opusplan
summary: "官方 opusplan 别名会在计划模式使用 Opus，进入执行后再切换到 Sonnet。"
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code，以 2026-11-29 查阅的官方模型配置文档为准。各别名具体对应哪个模型版本取决于提供方。"
tags:
  - models
  - planning
evidence: documentation-backed
wording: "claude --model opusplan"
wordingLang: bash
effect: "opusplan 是一个特殊的模型别名：计划模式使用 opus，进入执行后再切换到 sonnet。启动会话可用 claude --model opusplan，也可以在会话里输入 /model opusplan。"
limits: "opus、sonnet 和 haiku 别名在不同提供方上会解析到不同的模型版本（以模型配置页的对照表为准）。若要固定某个版本，请使用完整模型名。本站未比较使用或不使用 opusplan 时的计划质量或费用。"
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
