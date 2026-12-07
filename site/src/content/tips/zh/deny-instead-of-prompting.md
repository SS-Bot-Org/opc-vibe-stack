---
title: 无人值守时：直接拒绝，而不是卡在权限确认上
slug: deny-instead-of-prompting
summary: 无人值守的 Claude Code 会话里，把本该等待权限确认的调用直接拒绝，让当前回合继续。
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code v2.1.319 或更高版本。写在 ~/.claude/settings.json、托管设置，或通过 --settings 传入的文件里。"
tags:
  - permissions
  - automation
evidence: documentation-backed
wording: |-
  {
    "permissions": {
      "denyInsteadOfPrompting": true
    }
  }
wordingLang: text
effect: "这段 JSON 可保存成独立文件并传给 --settings。编辑已有用户设置时，把 denyInsteadOfPrompting 加到现有 permissions 对象内，保留其中其他字段。官方文档：本该等待权限确认的工具调用会被直接拒绝，当前回合继续进行；2.1.319 changelog（2026-11-06）说明子代理和队员中同样生效。被 allow 规则、当前权限模式或 auto 模式分类器放行的调用仍会执行。dontAsk 本身是一种权限模式，而这个键可以和你当前所处的任意模式一起使用。"
limits: "仓库无法替你打开它：项目级 .claude/settings.json 不是有效作用域。被拒绝的操作就不会发生，所以要事先把任务必需的权限加入 permissions.allow，或用 PermissionRequest hook 来应答。对于绝不能执行的操作，它不能代替 deny 规则或 PreToolUse hook，因为已放行或被自动批准的调用照样会执行。设为 false 与不设置相同，也不会抵消其他来源设置的 true。本站未用它跑过无人值守会话。"
officialSource: &a1
  title: "Claude Code settings reference: permissions.denyInsteadOfPrompting"
  url: https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting
  kind: docs
discoverySource: &a2
  title: VeyroAI, 2026-12-01
  url: https://x.com/VeyroAI/status/2127879976024264786
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-02"
    note: "Vibe Coding briefing tip: permissions.denyInsteadOfPrompting for unattended runs (v2.1.319+)"
publicSources:
  - *a1
  - title: "Claude Code docs: Configure permissions"
    url: https://code.claude.com/docs/en/permissions
    kind: docs
  - title: "Claude Code changelog (2.1.319)"
    url: https://code.claude.com/docs/en/changelog
    kind: docs
  - *a2
---
