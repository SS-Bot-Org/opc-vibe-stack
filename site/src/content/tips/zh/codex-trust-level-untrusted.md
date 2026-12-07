---
title: 替换 Codex 已退役的 untrusted 审批策略
slug: codex-trust-level-untrusted
summary: approval_policy = "untrusted" 已退役，可能导致 Codex 无法启动。改用项目级 trust_level 保留逐条命令确认。
locale: zh
tools:
  - codex
appliesTo: "Codex CLI 与 ChatGPT Work，按 2026-12-06 查阅的 Agent approvals & security 文档。"
tags:
  - permissions
  - security
evidence: documentation-backed
wording: |-
  [projects."/path/to/project"]
  trust_level = "untrusted"
wordingLang: text
effect: "官方文档：Codex 和 ChatGPT Work 已不再支持 approval_policy = \"untrusted\"，这个已退役的设置可能让两者都无法启动。请把它从用户级和项目级配置、profile 文件、启动脚本以及托管默认值中删掉。若仍希望每条命令都要确认，不要显式设置 approval_policy，并在用户级 ~/.codex/config.toml 中加入上面的项目条目。之后该项目里的命令都需要你确认，除非命中 execution-policy 规则。"
limits: "同一条目还会禁用该项目的项目级配置。显式设置 approval_policy = \"on-request\" 会覆盖由项目推导出的策略；托管的 allowed_approval_policies 必须包含 untrusted 才允许使用它。若只想只读规划，文档给出的是 codex --sandbox read-only --ask-for-approval on-request；在 on-request 下，沙箱允许的命令仍可不经确认运行，并能读取可访问的文件。本站未实际做过这次迁移。"
officialSource: &a1
  title: "Codex docs: Agent approvals & security (Migrate from the retired untrusted approval policy)"
  url: https://developers.openai.com/codex/agent-approvals-security
  kind: docs
discoverySource: &a2
  title: carelessdept, 2026-12-05
  url: https://x.com/carelessdept/status/2129139464543010950
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-06"
status: active
internalBriefing:
  - date: "2026-12-05"
    note: "Vibe Coding briefing tip: project trust_level replaces the retired approval_policy untrusted"
publicSources:
  - *a1
  - title: "Codex configuration reference"
    url: https://developers.openai.com/codex/config-reference
    kind: docs
  - *a2
---
