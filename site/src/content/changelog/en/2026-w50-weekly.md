---
slug: 2026-w50-weekly
date: "2026-12-13"
title: "Week 50 — Auto-mode approvals tighten; Codex moves to GPT-6.3 Astra"
summary: "Two guides revised, three tips added, two updated. Antigravity had more all-language matches than Grok Build and Cursor. Chinese counts exclude Cursor. Keywords differ. Featured tools unchanged."
locale: en
status: published
changes:
  - type: revised
    text: "Claude Code v2.1.345 (2026-12-10): in auto mode, an allow from a PreToolUse or PermissionRequest hook defined in a skill, command, or subagent is ignored except when allow carries updatedInput for AskUserQuestion or ExitPlanMode (denials still apply), and sandbox.autoAllowBashIfSandboxed no longer approves sandboxed Bash commands there. The guide adds a post-upgrade check for unattended runs and Anthropic's 2026-12-08 guidance to try higher effort before adding IMPORTANT or MUST, with hard boundaries kept in permission rules and hooks."
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "Codex CLI 0.177.3 (2026-12-11 PT) makes GPT-6.3 Astra the bundled default. 0.175.0 (2026-12-08 PT) removed codex cloud and codex apply in favor of codex exec --cloud (add --json for JSONL events) and deprecated -c / --config for non-legacy keys. 0.176.0 (2026-12-10 PT) sends approval requests to you by default, with approvals_reviewer = \"auto_review\" as the opt-in. The task-brief step now points to OpenAI's GPT-6.3 prompting guidance: remove broad instructions one at a time and define how unattended runs are verified."
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: added
    text: "Three new tips, each checked against its official source on 2026-12-13: raise /effort before adding boosters (Anthropic blog), migrate a project with $openai-docs migrate this project to gpt-6.3-astra, and OpenAI's Codex system-prompt excerpt for unattended task completion."
    affectedPages:
      - /en/tips/
      - /zh/tips/
      - /en/tips/#effort-before-boosters
      - /zh/tips/#effort-before-boosters
      - /en/tips/#codex-migrate-gpt-6-3
      - /zh/tips/#codex-migrate-gpt-6-3
      - /en/tips/#codex-task-completion-prompt
      - /zh/tips/#codex-task-completion-prompt
    evidence: documentation-backed
  - type: revised
    text: "Two existing tips updated instead of duplicated. The sandbox tip covers the v2.1.341+ default credential list on macOS, Linux and WSL2, including SSH exceptions and cases where filesystem isolation, session type or configuration changes coverage. Read requires separate rules. The AGENTS.md tip adds the Project instructions setting claude-md-and-agents-md and the settings scopes that can set it. No tip was retired."
    affectedPages:
      - /en/tips/#sandbox-covers-shell-only
      - /zh/tips/#sandbox-covers-shell-only
      - /en/tips/#agents-md-single-source
      - /zh/tips/#agents-md-single-source
    evidence: documentation-backed
internalBriefing:
  - date: "2026-12-07"
    note: "Read(./.env) deny rules tip (existing sandbox tip rechecked)"
  - date: "2026-12-08"
    note: "Project instructions setting claude-md-and-agents-md"
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses; Codex CLI 0.175.0"
  - date: "2026-12-10"
    note: "Tip: drop boosters and use effort instead"
  - date: "2026-12-11"
    note: "Claude Code 2.1.345 auto-mode and sandbox changes"
  - date: "2026-12-12"
    note: "GPT-6.3 Astra; Codex CLI 0.177.3 default; OpenAI prompting guidance and $openai-docs migration"
  - date: "2026-12-13"
    note: "Featured-tool re-check; no new Claude Code release"
publicSources:
  - title: "PR #15: featured-tool queries and counts"
    url: "https://github.com/SS-Bot-Org/opc-vibe-stack/pull/15"
    kind: other
  - title: "Configure permissions: hook approvals in auto mode (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode"
    kind: docs
  - title: "Settings reference: sandbox.autoAllowBashIfSandboxed (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed"
    kind: docs
  - title: "Bash sandboxing reference: credentials hidden by default (Claude Code)"
    url: "https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default"
    kind: docs
  - title: "How Claude remembers your project: choose which instruction files load"
    url: "https://code.claude.com/docs/en/memory#choose-which-instruction-files-load"
    kind: docs
  - title: "Model configuration: adjust effort level (Claude Code)"
    url: "https://code.claude.com/docs/en/model-config#adjust-effort-level"
    kind: docs
  - title: "Claude Code changelog (2.1.341, 2.1.345)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Unhobbling agent harnesses (Claude blog, 2026-12-08)"
    url: "https://claude.dev/blog/unhobbling-agent-harnesses/"
    kind: blog
  - title: "Using GPT-6.3 (OpenAI API docs)"
    url: "https://developers.openai.com/api/docs/guides/latest-model"
    kind: docs
  - title: "Agent approvals & security (Codex)"
    url: "https://developers.openai.com/codex/agent-approvals-security"
    kind: docs
  - title: "Codex CLI 0.175.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.175.0"
    kind: docs
  - title: "Codex CLI 0.176.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.176.0"
    kind: docs
  - title: "Codex CLI 0.177.3 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.177.3"
    kind: docs
---

Documentation-backed pass on the week's briefings. Each change cites the vendor page or release notes it relies on; nothing here was run on this site, and no measured numbers were added. Featured tools stay Claude Code, Codex, and Google Antigravity. The all-language query returned more matches for Antigravity than for Grok Build or Cursor. The Chinese queries covered Antigravity and Grok Build only among those three. Keyword filters differ across tools, so the counts are approximate indicators of discussion. Not included: author-reported experiments and savings (squash-push trials, search smuggling, prompt-cache breakpoints, rule-violation rates), unvetted third-party tools (Orca, Worktrunk, MEX, Ideogram CLI), the /workflows resume tip (the changelog and workflow docs describe resuming differently), and API-only features such as persistent reasoning.
