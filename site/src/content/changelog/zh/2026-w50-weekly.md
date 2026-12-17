---
slug: 2026-w50-weekly
date: "2026-12-13"
title: "第 50 周：auto 模式的批准收紧；Codex 默认改用 GPT-6.3 Astra"
summary: "依据发布说明和文档更新 Claude Code 与 Codex 指南；新增三条技巧，两条按新版本更新；主推工具保持不变。不限语言查询中，Antigravity 的匹配数高于 Grok Build 和 Cursor。这三款工具中，仅有 Antigravity 和 Grok Build 的中文计数。各工具查询关键词不同。"
locale: zh
status: published
changes:
  - type: revised
    text: "Claude Code v2.1.345（2026-12-10）：在 auto 模式下，skill、命令或子 agent 中定义的 PreToolUse 或 PermissionRequest hook 给出的 allow 会被忽略（AskUserQuestion 和 ExitPlanMode 携带 updatedInput 的 allow 仍生效，拒绝仍有效），sandbox.autoAllowBashIfSandboxed 也不再批准沙箱内的 Bash 命令。指南新增一项无人值守运行的升级后检查，并加入 Anthropic 2026-12-08 的建议：先试更高的 effort，再考虑加 IMPORTANT 或 MUST；硬边界仍交给权限规则和 hooks。"
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "Codex CLI 0.177.3（2026-12-11 PT）把 GPT-6.3 Astra 设为内置默认模型。0.175.0（2026-12-08 PT）删除了 codex cloud 和 codex apply，改用 codex exec --cloud（需要 JSONL 事件时加 --json），并对非旧版配置键弃用 -c / --config。0.176.0（2026-12-10 PT）起审批请求默认直接交给你，approvals_reviewer = \"auto_review\" 需要自行开启。任务单一步现在指向 OpenAI 的 GPT-6.3 提示词建议：一条一条删掉宽泛指令，并写清无人值守运行怎么验证。"
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: added
    text: "新增三条技巧，均于 2026-12-13 对照官方来源核对：先调高 /effort 再考虑加码词（Anthropic 博客）；用 $openai-docs migrate this project to gpt-6.3-astra 迁移项目；OpenAI 公开的、用于无人值守任务完成的 Codex 系统提示词节选。"
    affectedPages:
      - /en/tips/
      - /zh/tips/
      - /en/tips/#effort-before-boosters
      - /zh/tips/#effort-before-boosters
      - /en/tips/#codex-migrate-gpt-6-3
      - /zh/tips/#codex-migrate-gpt-6-3
      - /en/tips/#codex-task-completion-prompt
      - /zh/tips/#codex-task-completion-prompt
    evidence: documentation-backed
  - type: revised
    text: "更新两条已有技巧，而不是重复新增。沙箱技巧说明了 v2.1.341 起 macOS、Linux 和 WSL2 默认隐藏的凭据位置、SSH 例外，以及文件系统隔离、会话类型和配置对保护范围的影响。Read 工具仍需单独设置权限规则。AGENTS.md 技巧补充了 Project instructions 设置 claude-md-and-agents-md，以及可以设置它的配置范围。没有技巧被退役。"
    affectedPages:
      - /en/tips/#sandbox-covers-shell-only
      - /zh/tips/#sandbox-covers-shell-only
      - /en/tips/#agents-md-single-source
      - /zh/tips/#agents-md-single-source
    evidence: documentation-backed
internalBriefing:
  - date: "2026-12-07"
    note: "Read(./.env) deny rules tip (existing sandbox tip rechecked)"
  - date: "2026-12-08"
    note: "Project instructions setting claude-md-and-agents-md"
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses; Codex CLI 0.175.0"
  - date: "2026-12-10"
    note: "Tip: drop boosters and use effort instead"
  - date: "2026-12-11"
    note: "Claude Code 2.1.345 auto-mode and sandbox changes"
  - date: "2026-12-12"
    note: "GPT-6.3 Astra; Codex CLI 0.177.3 default; OpenAI prompting guidance and $openai-docs migration"
  - date: "2026-12-13"
    note: "Featured-tool re-check; no new Claude Code release"
publicSources:
  - title: "PR #15：主推工具查询条件与统计"
    url: "https://github.com/SS-Bot-Org/opc-vibe-stack/pull/15"
    kind: other
  - title: "Configure permissions: hook approvals in auto mode (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode"
    kind: docs
  - title: "Settings reference: sandbox.autoAllowBashIfSandboxed (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed"
    kind: docs
  - title: "Bash sandboxing reference: credentials hidden by default (Claude Code)"
    url: "https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default"
    kind: docs
  - title: "How Claude remembers your project: choose which instruction files load"
    url: "https://code.claude.com/docs/en/memory#choose-which-instruction-files-load"
    kind: docs
  - title: "Model configuration: adjust effort level (Claude Code)"
    url: "https://code.claude.com/docs/en/model-config#adjust-effort-level"
    kind: docs
  - title: "Claude Code changelog (2.1.341, 2.1.345)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Unhobbling agent harnesses (Claude blog, 2026-12-08)"
    url: "https://claude.dev/blog/unhobbling-agent-harnesses/"
    kind: blog
  - title: "Using GPT-6.3 (OpenAI API docs)"
    url: "https://developers.openai.com/api/docs/guides/latest-model"
    kind: docs
  - title: "Agent approvals & security (Codex)"
    url: "https://developers.openai.com/codex/agent-approvals-security"
    kind: docs
  - title: "Codex CLI 0.175.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.175.0"
    kind: docs
  - title: "Codex CLI 0.176.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.176.0"
    kind: docs
  - title: "Codex CLI 0.177.3 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.177.3"
    kind: docs
---

依据本周简报做了一轮有文档依据的更新。每项改动都注明所依据的厂商页面或发布说明；本站没有实际运行其中任何一项，也没有新增任何实测数字。主推三款工具仍是 Claude Code、Codex 和 Google Antigravity。不限语言的查询中，Antigravity 的匹配数高于 Grok Build 和 Cursor。这三款工具中，中文查询只统计了 Antigravity 和 Grok Build，前者匹配数较高。各工具的关键词不同，计数仅供参考。未收录：作者自述的实验和节省数据（squash 推送实验、“搜索走私”、prompt cache 断点、规则违反率）、未经核验的第三方工具（Orca、Worktrunk、MEX、Ideogram CLI）、/workflows 续跑技巧（changelog 和 workflow 文档对续跑的描述不一致），以及 persistent reasoning 这类仅限 API 的功能。
