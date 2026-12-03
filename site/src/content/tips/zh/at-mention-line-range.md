---
title: 用 @file#10-12 只附上你需要的那几行
slug: at-mention-line-range
summary: "从 Claude Code 2.1.331 起，@file#10-12 只附上这几行。更早的版本会把整个文件都附进去。"
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code 2.1.331 或更高版本，以 2026-11-29 查阅的官方 changelog 为准。"
tags:
  - context
  - mentions
evidence: documentation-backed
wording: "@file#10-12"
wordingLang: markdown
effect: "写成 @path/to/file#10-12 时，现在只会附上该文件的第 10 到 12 行，可以把 Claude 指向一小段，而不必附上整个文件。官方 2.1.331 changelog 把它记为一次修复：更早的版本在使用这种行号写法时，仍会附上整个文件。"
limits: "需要先升级到 Claude Code 2.1.331 或更高版本；在更早的版本里，同样的写法仍会附上整个文件。@ 引用在构建提示词时直接插入，默认不经过 PreToolUse hook。本站未测量这种行号写法能节省多少上下文。"
officialSource: &a1
  title: "Claude Code changelog (2.1.331)"
  url: https://code.claude.com/docs/en/changelog
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-24"
    note: "Vibe Coding briefing: Claude Code 2.1.331 @file#10-12 attaches only those lines"
publicSources:
  - *a1
---
