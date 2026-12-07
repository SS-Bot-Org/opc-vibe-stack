---
slug: 2026-w49-weekly
date: "2026-12-06"
title: "Week 49 — Cursor is now Grok Build; unattended runs; Codex's retired untrusted policy"
summary: "Three guides revised from vendor docs and release notes, including the Cursor rename. Five tips added; featured tools unchanged."
locale: en
status: published
changes:
  - type: revised
    text: "Added the advisor tool (claude --model sonnet --advisor opus; experimental, provider limits, advisor must rank at or above the main model) next to opusplan, and a step for unattended and scripted runs: permissions.denyInsteadOfPrompting (v2.1.319+, user, managed, or --settings scope only) denies calls that would wait on a prompt, and since 2.1.337 claude -p exits 1 when auto mode could not check an action. Deny rules and PreToolUse hooks remain the layer for actions that must never run."
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "approval_policy = \"untrusted\" is retired and can stop Codex from starting; the docs replace it with a project trust_level = \"untrusted\" entry in ~/.codex/config.toml. Execution-policy allow rules can permit commands directly, and explicit on-request overrides the project-derived policy. Codex CLI 0.174.0 makes codex exec honor configured approvals and decline requests that need interactive approval."
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: revised
    text: "Updated for the 2026-11-30 announcement that Cursor is now the Grok Build desktop app with the Grok Build TUI as its terminal companion, the @Build tag from December 7, and the Apps hosting feature (not tested here). A new migration section covers /import-claude, rules loading (.mdc files are not loaded; check with grok inspect), and hooks that fail open unless failClosed is set. Documentation links moved to docs.grok.com. Grok Build remains listed as a former featured tool. The daily X counts are incomplete, so this week’s decision used briefing coverage and a sample of posts."
    affectedPages:
      - /en/articles/grok-build/
      - /zh/articles/grok-build/
    evidence: documentation-backed
  - type: added
    text: "Five new tips, each checked against its official source on 2026-12-06: the Claude Code advisor flag, permissions.denyInsteadOfPrompting for unattended runs, Codex project trust_level in place of the retired untrusted approval policy, failClosed for Grok Build guard hooks, and grok inspect to see which rules files Grok Build loaded. No existing tip was contradicted by the docs opened this week, so none were retired."
    affectedPages:
      - /en/tips/
      - /zh/tips/
      - /en/tips/#advisor-opus
      - /zh/tips/#advisor-opus
      - /en/tips/#deny-instead-of-prompting
      - /zh/tips/#deny-instead-of-prompting
      - /en/tips/#codex-trust-level-untrusted
      - /zh/tips/#codex-trust-level-untrusted
      - /en/tips/#grok-build-hooks-fail-closed
      - /zh/tips/#grok-build-hooks-fail-closed
      - /en/tips/#grok-inspect-rules
      - /zh/tips/#grok-inspect-rules
    evidence: documentation-backed
internalBriefing:
  - date: "2026-12-01"
    note: "Cursor is now Grok Build; /import-claude; Grok Build failClosed hooks; claude --advisor opus"
  - date: "2026-12-02"
    note: "permissions.denyInsteadOfPrompting for unattended runs"
  - date: "2026-12-03"
    note: "Background: OpenAI models remain available in Grok Build"
  - date: "2026-12-04"
    note: "Codex CLI 0.174.0: codex exec honors configured approvals; Sonnet plus Opus advisor"
  - date: "2026-12-05"
    note: "Codex approval_policy untrusted retired; project trust_level"
  - date: "2026-12-06"
    note: "Claude Code 2.1.337: claude -p exits 1 when auto mode could not check an action"
publicSources:
  - title: "Cursor is now Grok Build (Grok Build news, 2026-11-30)"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    kind: docs
  - title: "Grok Build docs: Terminal UI getting started"
    url: "https://docs.grok.com/build/overview"
    kind: docs
  - title: "Grok Build docs: Modes and commands"
    url: "https://docs.grok.com/build/modes-and-commands"
    kind: docs
  - title: "Grok Build docs: AGENTS.md project rules"
    url: "https://docs.grok.com/build/features/project-rules"
    kind: docs
  - title: "Grok Build docs: Terminal UI hooks"
    url: "https://docs.grok.com/build/features/hooks"
    kind: docs
  - title: "Escalate hard decisions with the advisor tool (Claude Code)"
    url: "https://code.claude.com/docs/en/advisor"
    kind: docs
  - title: "Settings reference: permissions.denyInsteadOfPrompting (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting"
    kind: docs
  - title: "Claude Code changelog (2.1.319, 2.1.337)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Agent approvals & security (Codex)"
    url: "https://developers.openai.com/codex/agent-approvals-security"
    kind: docs
  - title: "Codex CLI 0.174.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.174.0"
    kind: docs
---

Documentation-backed pass on the week’s briefings. Each change cites the vendor page or release notes it relies on; nothing here was run on this site. Featured tools stay Claude Code, Codex, and Google Antigravity. The briefings mentioned Grok Build on three of seven days, mostly about the rename. The recorded daily X counts are incomplete, so the featured-tool decision uses the briefings and the content of the sampled posts. One week after a rebrand is not yet sustained discussion, so the Grok Build guide was updated instead of swapped in; the PR records the counts. Not included: unvetted third-party tools and skills packs (Ratchet, unslop-anything, apple-design-skill), author-reported cost or token savings, and the user-relayed Grok Build alpha changelog that had no official page.
