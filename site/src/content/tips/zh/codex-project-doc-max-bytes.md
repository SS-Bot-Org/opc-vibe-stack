---
title: "Codex 项目指令默认共享 32 KiB 额度"
slug: codex-project-doc-max-bytes
summary: "从仓库根目录到工作目录的项目指令文件共享同一额度，全局指令单独加载。"
locale: zh
tools:
  - codex
appliesTo: "Codex，以 2026-11-29 查阅的官方文档 Custom instructions with AGENTS.md 为准。"
tags:
  - memory
  - agents-md
evidence: documentation-backed
wording: "project_doc_max_bytes = 65536"
wordingLang: text
effect: "Codex 单独读取全局指令。从仓库根目录到工作目录，每层最多选一个项目文件，依次检查 AGENTS.override.md、AGENTS.md 和配置的回退文件名。这条路径上的项目文件共享 project_doc_max_bytes（默认 32 KiB）。把上面的设置写入 ~/.codex/config.toml 可将额度提高到 64 KiB。"
limits: "文件超过剩余额度时会被截断。若根目录文件耗尽额度，这条路径上后续的子目录文件就不会加载。可精简当前路径上的文件或提高上限。按子项目拆分文件可以限定规则的适用范围。"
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
