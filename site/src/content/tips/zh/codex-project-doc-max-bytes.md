---
title: Codex 加载 AGENTS.md 默认在 32 KiB 处停止
slug: codex-project-doc-max-bytes
summary: "Codex 会把指令文件拼起来，直到达到 project_doc_max_bytes（默认 32 KiB）。规则被截断时，可提高上限或拆到子目录。"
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
effect: "Codex 在每次运行开始时组装指令链：先读 ~/.codex 下的全局文件，再从仓库根目录走到当前目录，每个目录最多收录一份（若存在则用 AGENTS.override.md，否则 AGENTS.md，再然后是回退文件名）。空文件会被跳过；拼起来的总大小一旦达到 project_doc_max_bytes（默认 32 KiB）就停止继续添加。要提高上限，在 ~/.codex/config.toml 里设置 project_doc_max_bytes（文档示例为 65536），或把规则拆到嵌套目录。离当前目录更近的文件排在后面，会覆盖先前的说明。"
limits: "32 KiB 是合并后的默认上限，不是单份文件的大小。每个目录最多收录一份指令文件。改完 config.toml 后，要等下一次运行或新的 TUI 会话才生效，没有需要单独清理的缓存。本站未测量实际项目的 AGENTS.md 有多常碰到这个默认上限。"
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
