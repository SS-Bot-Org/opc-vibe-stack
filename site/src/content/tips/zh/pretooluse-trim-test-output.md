---
title: 先裁掉测试输出，再让 Claude 看到
slug: pretooluse-trim-test-output
summary: "官方成本文档的做法：用 PreToolUse hook 只保留测试输出的最后 100 行，避免把整份日志送进上下文。"
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code，以 2026-11-29 查阅的官方成本文档为准。示例会改写 npm test、pytest 和 go test 的 Bash 调用。"
tags:
  - hooks
  - costs
  - context
evidence: documentation-backed
wording: "$cmd 2>&1 | tail -n 100"
wordingLang: bash
effect: "官方成本页面给出一个 PreToolUse hook，在 Claude 看到结果之前预处理 Bash 输入。对匹配 npm test、pytest 或 go test 的命令，hook 会改写命令，只返回输出的最后 100 行，把很长的日志收成一小段尾部。Anthropic 的示例脚本放在 ~/.claude/hooks/filter-test-output.sh，在 hooks.PreToolUse 下用 matcher Bash 注册，可用 /hooks 检查是否生效。"
limits: "文档里的正则只匹配 npm test、pytest 和 go test，并且对后续参数限制很严；其他测试命令不会被改写。hook 只看得到 Bash 工具调用，@ 文件引用仍然不会经过 PreToolUse。脚本需要 jq，且必须可执行；请用 /hooks 或 claude --debug-file 验证。本站未测量这条 hook 能节省多少 token。"
officialSource: &a1
  title: "Claude Code docs: Manage costs effectively (Offload processing to hooks and skills)"
  url: https://code.claude.com/docs/en/costs
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-26"
    note: "Vibe Coding briefing: PreToolUse hook to trim test/log output"
publicSources:
  - *a1
---
