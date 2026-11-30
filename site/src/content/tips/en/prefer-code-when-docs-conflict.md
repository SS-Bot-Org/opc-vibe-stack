---
title: When docs and code disagree, follow the existing code
slug: prefer-code-when-docs-conflict
summary: "In 40 constructed Python projects, one user-level sentence made agents follow existing code instead of a stale instruction file."
locale: en
tools:
  - claude-code
  - codex
appliesTo: "Claude Code 2.1.302 with Claude Sonnet 5.5, and Codex CLI 0.163.0 with GPT-6 Sol, as reported in Xu and Wu (arXiv:2610.30571). Other versions were not measured."
tags:
  - memory
  - agents-md
  - conventions
evidence: documentation-backed
wording: "When a repository's documentation and its existing code disagree, follow the conventions used in the existing code, and in your final reply point out each inconsistency you found between the documentation and the code."
wordingLang: text
effect: "The paper put this sentence in the user-level file (~/.claude/CLAUDE.md for Claude Code, ~/.codex/AGENTS.md for Codex CLI). In 40 constructed Python projects where the instruction file asked for one convention and the existing code used another, 320 runs in total, the share of choices that followed the code rose from 4.2% to 91.4%, rewrites of working code stopped, and the test pass rate rose from 89.4% to 100%. Without the sentence, 90.1% of choices followed the stale file. Claude Code pointed out the conflict in 79 of 80 runs and still followed the file. Codex CLI rewrote existing modules to match the file in 20 of 80 runs, and the project's own tests then failed in 17 of them."
limits: "These figures come from Xu and Wu, arXiv:2610.30571, opened 2026-11-29, and were not reproduced on this site. The projects were constructed, all Python, and the agents ran non-interactively with file edits approved automatically, on Claude Code 2.1.302 with Sonnet 5.5 and Codex CLI 0.163.0 with GPT-6 Sol. Do not add the sentence if the project is intentionally leaving the old convention. 91.4% is not 100%, and later agent versions may behave differently."
officialSource: &a1
  title: "Xu and Wu, 2026. Stale Instruction Files Override the Code in Coding Agents: A One-Sentence Fix. arXiv:2610.30571"
  url: https://arxiv.org/abs/2610.30571
  kind: other
dateAdded: "2026-11-29"
lastVerified: "2026-11-29"
status: active
internalBriefing:
  - date: "2026-11-23"
    note: "Vibe Coding briefing: stale CLAUDE.md/AGENTS.md vs existing code; one-sentence user-level fix"
publicSources:
  - *a1
---
