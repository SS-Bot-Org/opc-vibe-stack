---
title: 让 Sonnet 干活，用 --advisor 在关键处请教 Opus
slug: advisor-opus
summary: 本次会话仍用较便宜的主模型，由 Claude 在关键决策点向更强的顾问模型请教。
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code 顾问工具（实验功能），按 2026-12-06 查阅的官方文档。适用于 Anthropic API、Claude Platform on AWS 或 Claude Models on Google Cloud（Anthropic 托管）；后两者需要 v2.1.300 或更高版本。"
tags:
  - models
  - cost
evidence: documentation-backed
wording: "claude --model sonnet --advisor opus"
wordingLang: bash
effect: "官方文档：由 Sonnet 运行会话，Claude 自行决定何时请教 Opus 顾问，通常发生在确定方案之前、同一个错误反复出现时，以及宣布任务完成之前。顾问会收到完整对话，包括工具调用和结果。这个参数只对本次会话生效；/advisor opus 会把 advisorModel 写入用户设置，/advisor off 可以关闭。文档称这种搭配通常比全程使用更强的模型便宜；这是厂商的说法，不是本站的测量结果。"
limits: "实验功能，不支持 Amazon Bedrock、Google Cloud 的 Agent Platform 和 Microsoft Foundry。顾问模型的档次必须不低于主模型；档次更低的顾问不会被挂上。如果主模型不支持顾问，或 availableModels 白名单排除了所选模型，启动时会报错退出。每次请教都按顾问模型的价格计费，并且会不经缓存地重新读取完整对话。何时请教由模型决定：没有设置可以强制或限制调用次数，但可以在提示词里要求它请教。本站未测量成本或质量差异。"
officialSource: &a1
  title: "Claude Code docs: Escalate hard decisions with the advisor tool"
  url: https://code.claude.com/docs/en/advisor
  kind: docs
discoverySource: &a2
  title: Damir_Akaza, 2026-11-30
  url: https://x.com/Damir_Akaza/status/2127554581420740926
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-06"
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
