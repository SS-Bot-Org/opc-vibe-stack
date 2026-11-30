# Release record (private — do not ship in dist/)

| Field | Value |
|---|---|
| Release id | not deployed (PR only; deployment waits for owner request) |
| Source revision (git SHA) | branch `content/2026-w48-weekly` on top of origin/main 62d616b |
| Build timestamp (UTC) | 2026-11-30 05:32 UTC (local 2026-11-29 21:32 America/Los_Angeles) |
| Editor | OPC Vibe Stack editorial team (AI-assisted draft; owner review pending in PR) |
| Changed slugs / paths | Revised: claude-code, codex, rules-hooks, security-quickcheck (EN + ZH). Tips added: prefer-code-when-docs-conflict, pretooluse-trim-test-output, codex-project-doc-max-bytes, opusplan, at-mention-line-range (EN + ZH). Tip updated: agents-md-single-source (EN + ZH; lastVerified 2026-11-29). Changelog 2026-w48-weekly (EN + ZH). Featured tools unchanged: claude-code, codex, antigravity. |
| Deploy result | n/a |

## Full §8 gate

| Field | Value |
|---|---|
| Verification date (America/Los_Angeles) | 2026-11-29 |
| Evidence basis per changed page | Claude Code: official costs page (enterprise averages with conditions, /clear vs /compact, PreToolUse trim-test-output example), model-config (opusplan), memory (200-line guidance, 4 MiB skip, path-scoped rules, ~/.claude/CLAUDE.md does not block project AGENTS.md). Codex: official AGENTS.md guide (project_doc_max_bytes default 32 KiB, discovery order). rules-hooks: papers opened 2026-11-29 — Dhuri arXiv:2611.27112 (including the author's stated script-error limitation at HTTP boundaries) and Xu and Wu arXiv:2610.30571 (40 constructed Python projects, 320 runs, stated agent versions). security-quickcheck: editorial recommendations from author reports (stas_sorokin_ 2026-11-27 and 2026-11-29), labelled unverified, not reproduced, not typical rates. Tips: same official pages and Xu and Wu paper; Claude Code changelog 2.1.331 for @file#10-12. |
| Source checks performed | Opened official vendor pages and both arXiv abstracts/HTML on 2026-11-29 and matched wording, versions, and conditions. Author report URLs taken from this week's briefings and cited as X posts, not vendor procedures. Featured-tool check: briefing vibe-section mention counts (Claude Code 50 on 7/7 days, Codex 45 on 7/7, Antigravity 1 on 1/7 unverified, Cursor 16 on 5/7 mostly multi-tool lists, Gemini 19 on 5/7) plus X `get_posts_counts_recent` non-retweet totals over the last 7 days (language-unrestricted / separate lang:zh): "Claude Code" 71,411 / 13,811 zh; Codex (OpenAI OR coding OR agent OR CLI) 22,035 / Codex (OpenAI OR 编程 OR CLI OR agent) lang:zh 7,579; Antigravity (Google OR Gemini OR IDE OR agent) 25,891 / Antigravity lang:zh 16,032; Cursor (agent OR coding OR composer) 6,733 / Cursor lang:zh 5,027. The Antigravity queries this week were looser than the exact-product-phrase queries used in w47, so the counts are not comparable to last week's table and are not a swap criterion by themselves. Excluded: unvetted third-party tools; ETH/LogicStar cost figures whose original paper was not opened; author-test warning rates presented as typical. |
| Reproduction notes (if tested) | Not tested on this site; no measured numbers added. Paper figures and vendor averages are quoted with their stated conditions. |
| Validation results | npm ci OK; astro check 0 errors/0 warnings/0 hints (83 files); node --test 52/52 pass; build + validate-output: validate ok 22 public articles (11 en / 11 zh), 4 en + 4 zh stack cards, 2 playbooks, 15 en + 15 zh tips; 46 HTML files, internal links/anchors, 44 images, 44 sitemap routes, SEO metadata OK. |
| Featured tools | Unchanged: Claude Code, Codex, Google Antigravity. Briefings 2026-11-23–29 had reusable Claude Code and Codex practices on all seven days. Antigravity appeared once (unverified /swarm vs /teamwork). Cursor and Gemini mentions were mostly multi-tool lists, not sustained product-specific practice that would justify a new featured card and EN+ZH illustrations. High Antigravity X volume under a loose query is not by itself a reason to swap, and a swap would also need a new card only if a different tool were coming in. Grok Build was not a candidate this week. |
