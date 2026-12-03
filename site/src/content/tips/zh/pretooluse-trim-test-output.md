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
wording: "bash -o pipefail -c 'npm test 2>&1 | tail -n 100'"
wordingLang: bash
effect: "在定义了 npm test 脚本的包目录中运行这条命令。它将标准输出和错误输出合并，只显示最后 100 行；tail 成功时，命令保留测试的退出码。Anthropic 的 PreToolUse 示例会在执行前改写匹配的 Bash 命令。改编该 hook 时，要在实际执行改写后管道的 shell 中启用 pipefail。"
limits: "这条命令只运行一次测试。若要自动裁剪，按文档把可执行脚本注册为匹配 Bash 的 PreToolUse hook，并保留原有的测试命令匹配条件。用 /hooks 核对注册情况，再故意让一项测试失败，确认改写后的命令返回非零。较早的诊断可能落在最后 100 行之外。本站未测量 token 节省量。"
officialSource: &a1
  title: "Claude Code docs: Manage costs effectively (Offload processing to hooks and skills)"
  url: https://code.claude.com/docs/en/costs
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-12-03"
status: active
internalBriefing:
  - date: "2026-11-26"
    note: "Vibe Coding briefing: PreToolUse hook to trim test/log output"
publicSources:
  - *a1
---
