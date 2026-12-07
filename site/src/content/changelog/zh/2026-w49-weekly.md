---
slug: 2026-w49-weekly
date: "2026-12-06"
title: "第 49 周：Cursor 更名 Grok Build；无人值守运行；Codex 退役 untrusted 策略"
summary: "依据厂商文档与发布说明更新三篇指南，含 Cursor 更名；新增五条技巧，主推工具保持不变。"
locale: zh
status: published
changes:
  - type: revised
    text: "在 opusplan 旁补充顾问工具（claude --model sonnet --advisor opus；实验功能，有提供方限制，顾问档次须不低于主模型），并新增一步讲无人值守与脚本运行：permissions.denyInsteadOfPrompting（v2.1.319+，仅限用户级、托管设置或 --settings）会把本该等待确认的调用直接拒绝；自 2.1.337 起，auto 模式没能检查某个操作时，claude -p 会以退出码 1 结束。绝不能执行的操作仍由 deny 规则和 PreToolUse hook 把关。"
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "approval_policy = \"untrusted\" 已退役，可能导致 Codex 无法启动；文档给出的替代做法是在 ~/.codex/config.toml 中为项目设置 trust_level = \"untrusted\"。执行策略已放行的命令仍可直接运行；显式的 on-request 会覆盖项目推导的策略。Codex CLI 0.174.0 起，codex exec 会遵守已配置的审批策略，并拒绝需要交互确认的请求。"
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: revised
    text: "根据 2026-11-30 的公告更新：Cursor 已成为 Grok Build 桌面应用，Grok Build TUI 是配套的终端产品；12 月 7 日起改用 @Build 标签；公告中的 Apps 托管功能本站未测试。新增迁移小节，涵盖 /import-claude、规则加载（不加载 .mdc 文件，可用 grok inspect 核对），以及未设置 failClosed 时默认放行的 hooks。文档链接改为 docs.grok.com。Grok Build 仍列为曾经的主推工具。留存的 X 日计数不完整，本次主推决定依据简报和抽样帖子。"
    affectedPages:
      - /en/articles/grok-build/
      - /zh/articles/grok-build/
    evidence: documentation-backed
  - type: added
    text: "新增五条技巧，均于 2026-12-06 对照官方来源核实：Claude Code 的顾问参数、用于无人值守运行的 permissions.denyInsteadOfPrompting、替代已退役 untrusted 审批策略的 Codex 项目级 trust_level、Grok Build 拦截 hook 的 failClosed，以及用 grok inspect 查看 Grok Build 加载了哪些规则文件。本周查阅的文档没有与现有技巧相矛盾之处，因此没有下线技巧。"
    affectedPages:
      - /en/tips/
      - /zh/tips/
      - /en/tips/#advisor-opus
      - /zh/tips/#advisor-opus
      - /en/tips/#deny-instead-of-prompting
      - /zh/tips/#deny-instead-of-prompting
      - /en/tips/#codex-trust-level-untrusted
      - /zh/tips/#codex-trust-level-untrusted
      - /en/tips/#grok-build-hooks-fail-closed
      - /zh/tips/#grok-build-hooks-fail-closed
      - /en/tips/#grok-inspect-rules
      - /zh/tips/#grok-inspect-rules
    evidence: documentation-backed
internalBriefing:
  - date: "2026-12-01"
    note: "Cursor is now Grok Build; /import-claude; Grok Build failClosed hooks; claude --advisor opus"
  - date: "2026-12-02"
    note: "permissions.denyInsteadOfPrompting for unattended runs"
  - date: "2026-12-03"
    note: "Background: OpenAI models remain available in Grok Build"
  - date: "2026-12-04"
    note: "Codex CLI 0.174.0: codex exec honors configured approvals; Sonnet plus Opus advisor"
  - date: "2026-12-05"
    note: "Codex approval_policy untrusted retired; project trust_level"
  - date: "2026-12-06"
    note: "Claude Code 2.1.337: claude -p exits 1 when auto mode could not check an action"
publicSources:
  - title: "Cursor is now Grok Build (Grok Build news, 2026-11-30)"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    kind: docs
  - title: "Grok Build docs: Terminal UI getting started"
    url: "https://docs.grok.com/build/overview"
    kind: docs
  - title: "Grok Build docs: Modes and commands"
    url: "https://docs.grok.com/build/modes-and-commands"
    kind: docs
  - title: "Grok Build docs: AGENTS.md project rules"
    url: "https://docs.grok.com/build/features/project-rules"
    kind: docs
  - title: "Grok Build docs: Terminal UI hooks"
    url: "https://docs.grok.com/build/features/hooks"
    kind: docs
  - title: "Escalate hard decisions with the advisor tool (Claude Code)"
    url: "https://code.claude.com/docs/en/advisor"
    kind: docs
  - title: "Settings reference: permissions.denyInsteadOfPrompting (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting"
    kind: docs
  - title: "Claude Code changelog (2.1.319, 2.1.337)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Agent approvals & security (Codex)"
    url: "https://developers.openai.com/codex/agent-approvals-security"
    kind: docs
  - title: "Codex CLI 0.174.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.174.0"
    kind: docs
---

依据本周简报做了一轮有文档依据的更新。每项改动都注明所依据的厂商页面或发布说明；本站没有实际运行其中任何一项。主推三款工具仍是 Claude Code、Codex 和 Google Antigravity。七天简报里有三天提及 Grok Build，多数内容围绕更名。留存的 X 日计数不完整，本次主推决定依据简报和抽样帖子的内容。更名后仅一周，还谈不上持续讨论，因此本周更新了 Grok Build 指南，而没有把它换回主推；具体计数见 PR。未收录：未经核验的第三方工具和 skill 包（Ratchet、unslop-anything、apple-design-skill）、作者自述的成本或 token 节省，以及没有官方页面可核对的、用户转述的 Grok Build alpha 更新日志。
