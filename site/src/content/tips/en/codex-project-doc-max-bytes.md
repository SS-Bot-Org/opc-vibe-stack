---
title: Codex stops adding AGENTS.md at 32 KiB
slug: codex-project-doc-max-bytes
summary: "Codex concatenates instruction files until project_doc_max_bytes, 32 KiB by default. Raise the limit or split files if rules get cut off."
locale: en
tools:
  - codex
appliesTo: "Codex, as documented in Custom instructions with AGENTS.md, opened 2026-11-29."
tags:
  - memory
  - agents-md
evidence: documentation-backed
wording: "project_doc_max_bytes = 65536"
wordingLang: text
effect: "Codex builds an instruction chain at the start of a run: the global file under ~/.codex, then project files from the repository root down to the current directory, one file per directory (AGENTS.override.md if present, otherwise AGENTS.md, then any fallback names). It skips empty files and stops adding once the combined size reaches project_doc_max_bytes, which defaults to 32 KiB. To raise the cap, set project_doc_max_bytes in ~/.codex/config.toml (the docs example uses 65536) or split guidance across nested directories. Files closer to the current directory appear later and override earlier guidance."
limits: "The 32 KiB figure is the default combined cap, not the size of one file. Codex includes at most one instruction file per directory. Changing config.toml takes effect on the next run or TUI session; there is no separate cache to clear. This site did not measure how often real-world AGENTS.md files hit the default cap."
officialSource: &a1
  title: "Codex docs: Custom instructions with AGENTS.md"
  url: https://developers.openai.com/codex/guides/agents-md
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-28"
    note: "Vibe Coding briefing: Codex project_doc_max_bytes default 32 KiB"
publicSources:
  - *a1
---
