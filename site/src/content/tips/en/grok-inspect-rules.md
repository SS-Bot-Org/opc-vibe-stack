---
title: Check which rules files Grok Build actually loaded
slug: grok-inspect-rules
summary: Cursor .mdc rules don't load in the Grok Build TUI. Run grok inspect to list the rules files it found.
locale: en
tools:
  - grok-build
appliesTo: "Grok Build TUI (the grok command), per the AGENTS.md project rules page opened 2026-12-06. The Agents Window has its own rules page."
tags:
  - memory
  - agents-md
  - migration
evidence: documentation-backed
wording: "grok inspect"
wordingLang: bash
effect: "Official docs: grok inspect lists each rules file Grok found, with its path and approximate token count. In every directory from the repo root down to the working directory, Grok reads AGENTS.md, CLAUDE.md, CLAUDE.local.md and similar names, plus every *.md file in .grok/rules/. For compatibility it also reads plain *.md files placed directly in .claude/rules/ and .cursor/rules/."
limits: "Cursor project rules written as .mdc are not loaded at all. Copy them into .grok/rules/ as .md files or move the content into AGENTS.md. Rules read from .claude/rules/ or .cursor/rules/ load in every session: globs and alwaysApply frontmatter are stripped rather than applied, and subdirectories are not searched. Files ignored by .gitignore are skipped. Files load in full with no size cap; the docs say short, specific instructions are followed more reliably. This site has not run grok inspect."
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
