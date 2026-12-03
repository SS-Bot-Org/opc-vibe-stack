---
title: "Codex project instructions share a 32 KiB default budget"
slug: codex-project-doc-max-bytes
summary: "Project files from the repository root to the working directory share one budget. Global instructions are loaded separately."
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
effect: "Codex reads global instructions separately. Along the path from the repository root to the working directory, it selects at most one project file per directory, checking AGENTS.override.md, AGENTS.md, then configured fallback names. These project files share project_doc_max_bytes (32 KiB by default). Set the value above in ~/.codex/config.toml to raise the budget to 64 KiB."
limits: "A file larger than the remaining budget is truncated. If the root file consumes the full budget, no nested file on that path is loaded. Shorten the active files or raise the limit. Nested files help scope rules to individual subprojects."
officialSource: &a1
  title: "Codex docs: Custom instructions with AGENTS.md"
  url: https://developers.openai.com/codex/guides/agents-md
  kind: docs
dateAdded: "2026-11-29"
lastVerified: "2026-12-03"
status: active
internalBriefing:
  - date: "2026-11-28"
    note: "Vibe Coding briefing: Codex project_doc_max_bytes default 32 KiB"
publicSources:
  - *a1
  - title: "Codex 0.171.0: project instruction budget"
    url: "https://github.com/openai/codex/blob/rust-v0.171.0/codex-rs/core/src/agents_md_manager.rs#L126-L139"
    kind: docs
---
