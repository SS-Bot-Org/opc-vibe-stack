---
title: Mention only the lines you need with @file#10-12
slug: at-mention-line-range
summary: "From Claude Code 2.1.331, @file#10-12 attaches those lines only. Earlier versions attached the whole file."
locale: en
tools:
  - claude-code
appliesTo: "Claude Code 2.1.331 or later, as documented in the official changelog opened 2026-11-29."
tags:
  - context
  - mentions
evidence: documentation-backed
wording: "@file#10-12"
wordingLang: markdown
effect: "Writing @path/to/file#10-12 now attaches only lines 10 through 12 of that file, so you can point Claude at a short span instead of the whole file. The official changelog for 2.1.331 records this as a fix: earlier versions attached the entire file when the mention used this line-range form."
limits: "Upgrade to Claude Code 2.1.331 or later first; on earlier versions the same syntax still attached the whole file. An @ mention is inserted while the prompt is built and, by default, does not go through a PreToolUse hook. This site did not measure context savings from the line-range form."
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
