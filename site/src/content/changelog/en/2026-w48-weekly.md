---
slug: 2026-w48-weekly
date: "2026-11-29"
title: "Week 48 — Follow existing code when docs go stale; trim hook output; Codex 32 KiB cap"
summary: "Four guides revised from official docs and two opened papers; five new documentation-backed tips; featured tools unchanged."
locale: en
status: published
changes:
  - type: revised
    text: "Clarified official memory and cost guidance: files over 200 lines may reduce adherence, path-scoped .claude/rules/ load on demand, ~/.claude/CLAUDE.md does not block a project AGENTS.md, opusplan uses Opus in plan mode then Sonnet for execution, /clear between unrelated tasks costs nothing, and a PreToolUse hook can keep only the last 100 lines of npm test, pytest, or go test. Also recorded vendor-reported enterprise averages from the costs page (~$13 per developer per active day, $150–250 per month, below $30 per active day for 90% of users) with the page's conditions: costs vary widely, start with a pilot, and subscription billing is different. These are not measurements from this site."
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "Added the official Codex instruction-chain cap: project files are concatenated root-down until project_doc_max_bytes, which defaults to 32 KiB. Raise the limit in config.toml or split rules across nested directories when you hit it."
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: revised
    text: "Added two research notes, each checked against the paper on 2026-11-29 and not run here: Dhuri (arXiv:2611.27112) found a 278-word rules file acted as advice, not a control, when vendor permission prompts were off, and states a script error prevented measuring the file alone at three HTTP boundaries; Xu and Wu (arXiv:2610.30571) measured stale instruction files overriding existing code in 40 constructed Python projects and tested a user-level one-sentence fix. Both support the existing official fact that hard boundaries belong in permission rules, hooks, or a gate, not markdown alone."
    affectedPages:
      - /en/articles/rules-hooks/
      - /zh/articles/rules-hooks/
    evidence: documentation-backed
  - type: revised
    text: "Added an editorial recommendation, not a vendor procedure, to list outbound symlinks (find . -type l -ls) and inspect instruction files for hidden Unicode before trusting a cloned repository. The patterns come from author reports (stas_sorokin_, 2026-11-27 and 2026-11-29) that were not reproduced here; sample sizes were small and are not typical rates."
    affectedPages:
      - /en/articles/security-quickcheck/
      - /zh/articles/security-quickcheck/
    evidence: unverified
  - type: added
    text: "Five new tips, each checked against its official source or paper on 2026-11-29: a user-level sentence that prefers existing code when docs disagree (Xu and Wu), a PreToolUse hook that trims test output, Codex project_doc_max_bytes (32 KiB default), the opusplan alias, and @file#10-12 line-range mentions from Claude Code 2.1.331. The existing agents-md-single-source tip was updated to state that ~/.claude/CLAUDE.md does not block a project AGENTS.md. No tips were retired."
    affectedPages:
      - /en/tips/
      - /zh/tips/
      - /en/tips/#prefer-code-when-docs-conflict
      - /zh/tips/#prefer-code-when-docs-conflict
      - /en/tips/#pretooluse-trim-test-output
      - /zh/tips/#pretooluse-trim-test-output
      - /en/tips/#codex-project-doc-max-bytes
      - /zh/tips/#codex-project-doc-max-bytes
      - /en/tips/#opusplan
      - /zh/tips/#opusplan
      - /en/tips/#at-mention-line-range
      - /zh/tips/#at-mention-line-range
      - /en/tips/#agents-md-single-source
      - /zh/tips/#agents-md-single-source
    evidence: documentation-backed
internalBriefing:
  - date: "2026-11-23"
    note: "Stale CLAUDE.md/AGENTS.md vs existing code; one-sentence user-level fix (Xu and Wu)"
  - date: "2026-11-24"
    note: "Claude Code 2.1.331: @file#10-12 attaches only those lines"
  - date: "2026-11-26"
    note: "PreToolUse hook to trim test/log output; official costs page"
  - date: "2026-11-27"
    note: "Author-reported symlink out of a cloned repository"
  - date: "2026-11-28"
    note: "opusplan; Codex 32 KiB cap; ~/.claude/CLAUDE.md does not block project AGENTS.md"
  - date: "2026-11-29"
    note: "Hidden Unicode in instruction files; Markdown Is Not a Firewall (Dhuri)"
publicSources:
  - title: "Xu and Wu, 2026. Stale Instruction Files Override the Code in Coding Agents. arXiv:2610.30571"
    url: "https://arxiv.org/abs/2610.30571"
    kind: other
  - title: "Dhuri, 2026. Markdown Is Not a Firewall. arXiv:2611.27112"
    url: "https://arxiv.org/abs/2611.27112"
    kind: other
  - title: "Manage costs effectively (Claude Code)"
    url: "https://code.claude.com/docs/en/costs"
    kind: docs
  - title: "How Claude remembers your project (Claude Code)"
    url: "https://code.claude.com/docs/en/memory"
    kind: docs
  - title: "Model configuration (Claude Code)"
    url: "https://code.claude.com/docs/en/model-config"
    kind: docs
  - title: "Claude Code changelog (2.1.331)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Custom instructions with AGENTS.md (Codex)"
    url: "https://developers.openai.com/codex/guides/agents-md"
    kind: docs
  - title: "stas_sorokin_, 2026-11-27: README pointing at a symlink out of the repository"
    url: "https://x.com/stas_sorokin_/status/2126057536562319657"
    kind: x
  - title: "stas_sorokin_, 2026-11-29: hidden Unicode in instruction files (author report)"
    url: "https://x.com/stas_sorokin_/status/2126735492481757302"
    kind: x
---

Documentation-backed pass on the week’s briefings. Each new claim was checked against the vendor page or paper linked above on 2026-11-29; nothing in this batch was run or measured on this site. Featured tools stay Claude Code, Codex, and Google Antigravity: briefings mentioned Claude Code and Codex on all seven days with reusable practices, while Antigravity appeared once with an unverified claim, and Cursor or Gemini mentions were mostly multi-tool lists. Volume on X is not a swap criterion by itself; the PR records the counts. Not included: unvetted third-party tools, ETH/LogicStar cost figures whose original paper was not opened, and author-test warning rates presented as typical.
