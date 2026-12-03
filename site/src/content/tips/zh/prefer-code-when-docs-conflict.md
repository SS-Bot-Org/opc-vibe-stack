---
title: 文档和现有代码不一致时，以现有代码为准
slug: prefer-code-when-docs-conflict
summary: "在 40 个构造出的 Python 项目里，用户级指令中的一句话让 agent 跟随现有代码，而不是过时的规则文件。"
locale: zh
tools:
  - claude-code
  - codex
appliesTo: "论文报告的环境是 Claude Code 2.1.302 + Claude Sonnet 5.5，以及 Codex CLI 0.163.0 + GPT-6 Sol（Xu and Wu, arXiv:2610.30571）。其他版本未测量。"
tags:
  - memory
  - agents-md
  - conventions
evidence: documentation-backed
wording: "When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code."
wordingLang: text
effect: "论文把这句放进用户级指令文件（Claude Code 为 ~/.claude/CLAUDE.md，Codex CLI 为 ~/.codex/AGENTS.md）。在 40 个构造出的 Python 项目中，规则文件要求一种约定、现有代码使用另一种，共 320 次运行：跟随现有代码的选择从 4.2% 升到 91.4%，改写已有代码的情况停止，测试通过率从 89.4% 升到 100%。没有这句时，90.1% 的选择跟随了过时文件。Claude Code 在 80 次中有 79 次指出了冲突，但仍跟随文件。Codex CLI 在 80 次中有 20 次把已有模块改成与文件一致，其中 17 次随后让项目原有测试失败。"
limits: "以上数字来自 Xu and Wu, arXiv:2610.30571（2026-11-29 查阅原文），本站未复现。项目均为构造出的 Python 仓库；agent 以非交互模式运行，文件编辑自动批准；版本为 Claude Code 2.1.302 + Sonnet 5.5，以及 Codex CLI 0.163.0 + GPT-6 Sol。如果项目正有意离开旧约定，就不要加这句。91.4% 不是 100%，更晚的 agent 版本表现可能不同。"
officialSource: &a1
  title: "Xu and Wu, 2026. Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix. arXiv:2610.30571"
  url: https://arxiv.org/abs/2610.30571
  kind: other
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-23"
    note: "Vibe Coding briefing: stale CLAUDE.md/AGENTS.md vs existing code; one-sentence user-level fix"
publicSources:
  - *a1
---
