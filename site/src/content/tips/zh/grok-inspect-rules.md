---
title: 查看 Grok Build 实际加载了哪些规则文件
slug: grok-inspect-rules
summary: Cursor 的 .mdc 规则在 Grok Build TUI 中不会加载。运行 grok inspect，列出它找到的规则文件。
locale: zh
tools:
  - grok-build
appliesTo: "Grok Build TUI（grok 命令），依据 2026-12-06 查阅的 AGENTS.md 项目规则文档。Agents Window 另有单独的规则文档。"
tags:
  - memory
  - agents-md
  - migration
evidence: documentation-backed
wording: "grok inspect"
wordingLang: bash
effect: "官方文档：grok inspect 会列出 Grok 找到的每个规则文件，以及路径和大致 token 数。从仓库根目录到当前工作目录的每一级目录中，Grok 会读取 AGENTS.md、CLAUDE.md、CLAUDE.local.md 等同类文件名，以及 .grok/rules/ 下的所有 *.md 文件。出于兼容，它也会读取直接放在 .claude/rules/ 和 .cursor/rules/ 下的普通 *.md 文件。"
limits: "用 .mdc 写的 Cursor 项目规则完全不会加载。请把它们以 .md 格式复制到 .grok/rules/，或把内容移进 AGENTS.md。从 .claude/rules/ 或 .cursor/rules/ 读到的规则会在每个会话中加载：globs、alwaysApply 等 frontmatter 会被去掉而不是生效，子目录也不会被搜索。被 .gitignore 忽略的文件会跳过。文件会完整加载，没有大小上限；文档提到，简短、具体的指令更容易被遵守。本站未实际运行过 grok inspect。"
officialSource: &a1
  title: "Grok Build docs: AGENTS.md (Terminal UI project rules)"
  url: https://docs.grok.com/build/features/project-rules
  kind: docs
dateAdded: "2026-12-06"
lastVerified: "2026-12-06"
status: active
internalBriefing:
  - date: "2026-12-01"
    note: "Cursor is now Grok Build; rule and settings migration checked against the TUI docs"
publicSources:
  - *a1
  - title: "Grok Build news: Cursor is now Grok Build (2026-11-30)"
    url: https://grok.com/news/cursor-is-now-grok-build
    kind: docs
---
