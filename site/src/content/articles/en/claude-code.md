---
title: "Claude Code"
seoTitle: "Claude Code: Plan-First Edits and Enforceable Hooks"
subtitle: "Interactive, repo-aware agent for plan-first edits, verify loops, and hooks"
slug: claude-code
summary: "Interactive, repo-aware coding agent for plan-first refactors, verification loops, and enforceable hooks."
locale: en
category: stack
stage: build
tools: [claude-code]
priority: P0
status: published
evidence: documentation-backed
applicableToolsVersions: "Claude Code CLI/agent (Anthropic); confirm current commands and hook schema against live vendor docs"
published: "2026-11-06"
updated: "2026-12-17"
internalBriefing:
  - date: "2026-11-26"
    note: "Official costs page: PreToolUse hook can trim test output; /clear between tasks"
  - date: "2026-11-28"
    note: "opusplan alias; CLAUDE.md length and path-scoped rules; user-level CLAUDE.md does not block AGENTS.md"
  - date: "2026-11-29"
    note: "Enterprise average cost figures on the official costs page"
  - date: "2026-12-01"
    note: "Advisor tool: Sonnet main model consults Opus at decision points"
  - date: "2026-12-02"
    note: "permissions.denyInsteadOfPrompting for unattended sessions (v2.1.319+)"
  - date: "2026-12-06"
    note: "2.1.337: claude -p exits 1 when auto mode could not check an action"
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses: try higher effort before adding boosters"
  - date: "2026-12-11"
    note: "2.1.345: auto mode ignores skill/command/agent hook approvals; sandbox auto-allow no longer approves in auto mode"
publicSources:
  - title: "Claude Code overview"
    url: "https://docs.anthropic.com/en/docs/claude-code/overview"
    kind: docs
  - title: "Automate actions with hooks (Claude Code)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    kind: docs
  - title: "How Claude remembers your project (CLAUDE.md, AGENTS.md, imports)"
    url: "https://code.claude.com/docs/en/memory"
    kind: docs
  - title: "Configure permissions (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions"
    kind: docs
  - title: "Extend Claude with skills (SKILL.md)"
    url: "https://code.claude.com/docs/en/skills"
    kind: docs
  - title: "Claude Code quickstart"
    url: "https://code.claude.com/docs/en/quickstart"
    kind: docs
  - title: "Manage costs effectively (Claude Code)"
    url: "https://code.claude.com/docs/en/costs"
    kind: docs
  - title: "Model configuration (Claude Code)"
    url: "https://code.claude.com/docs/en/model-config"
    kind: docs
  - title: "Escalate hard decisions with the advisor tool (Claude Code)"
    url: "https://code.claude.com/docs/en/advisor"
    kind: docs
  - title: "Settings reference: permissions.denyInsteadOfPrompting (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting"
    kind: docs
  - title: "Claude Code changelog (2.1.319, 2.1.337, 2.1.345)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Configure permissions: hook approvals in auto mode (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode"
    kind: docs
  - title: "Settings reference: sandbox.autoAllowBashIfSandboxed (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed"
    kind: docs
  - title: "Unhobbling agent harnesses (Claude blog, 2026-12-08)"
    url: "https://claude.dev/blog/unhobbling-agent-harnesses/"
    kind: blog
tags: [stack, build, hooks, workflow]
toolId: claude-code
toolAvailability: active
bestFor: "Repo-local agent loops, plan-then-implement sessions, and rules/hooks enforcement."
poorFit: "Blind one-shot generation without a verification command; treating chat memory as policy."
caveats: "Keep secrets out of prompts; encode hard no-gos in permission rules and hooks, not prose."
---

## Conclusion

Use **Claude Code** as your primary interactive repository agent whenever a change spans multiple files, needs codebase exploration before editing, or needs lifecycle hooks: `PreToolUse` to reject a call before it executes, `PostToolUse` for checks after it has run, and `Stop` to check completion conditions.

## First run: one small repository change

**Use this when:** you have a repository and a specific bug or behavior change. Keep existing work on its own branch or save it before starting; do not reset a dirty worktree to follow this guide.

1. Install using the [official quickstart](https://code.claude.com/docs/en/quickstart), then run `claude --version` in a new terminal. Open your repository and run `claude`; finish the documented sign-in flow.
2. Ask: “Read the project instructions and README. Identify the affected files and the existing verification command. Do not edit yet.” Compare its answer with the actual scripts or test configuration.
3. Run that command yourself to capture the baseline. If it already fails, record the failure before asking for a change.
4. Use the scoped prompt below for **one** behavior. Ask for the changed files, exact commands run, exit results, and anything untested.

**Keep:** the task brief, focused diff, and verification output. For a UI change, also perform the named user action in the rendered app. If scope expands or a check fails, stop adding features and resolve that issue within the slice. A successful agent reply alone is not acceptance.

> [!FLOW] Repo-local session loop
> 1. **Frame & plan** — State the slice goal, file boundaries, and verify command; ask for a plan first.
> 2. **Approve scope** — Trim out-of-scope refactors before any file is edited.
> 3. **Implement & verify** — Let the agent edit and iterate until your verify command exits `0`.
> 4. **Codify lessons** — Promote repeated corrections to `CLAUDE.md`, `SKILL.md`, or a blocking hook.

## When to pick Claude Code vs hand off

<figure class="article-figure article-figure--overview">
  <div class="theme-diagram" role="img" aria-label="Hook timing at a glance">
    <img class="theme-diagram__light" src="/illustrations/claude-code/overview.light.svg" alt="" data-decorative="true" width="420" height="556" loading="lazy" decoding="async" />
    <img class="theme-diagram__dark" src="/illustrations/claude-code/overview.dark.svg" alt="" data-decorative="true" width="420" height="556" loading="lazy" decoding="async" />
  </div>
  <figcaption><strong>Hook timing at a glance</strong> PreToolUse can reject a call before execution. PostToolUse checks an action after it succeeds. Stop checks completion conditions. Neither an after-the-fact check nor a completion check can reverse an earlier action.</figcaption>
</figure>

| Situation | Best owner | Why |
|---|---|---|
| Multi-file feature or refactor where couplings are unclear | **Claude Code** | Strong interactive exploration + plan-before-edit review loop |
| Batching several independent, tightly specified slices | [Codex](/en/articles/codex/) | Clean CLI task execution when boundaries and tests already exist |
| Turning a working build into a public offer & demo path | [Grok Build](/en/articles/grok-build/) | Keeps last-mile shipping and CTA smoke checks focused on buyers |
| Preventing edits to migrations, `.env`, or production configs | [Rules + hooks](/en/articles/rules-hooks/) | Prose instructions drift; hooks and CI fail forbidden actions deterministically |

## Prerequisites

- Official Claude Code installation authenticated via Anthropic’s documented login flow
- Git working tree clean enough to inspect `git diff` after a single task
- One fast, non-destructive verification command (for example `npm test`, `npm run check`, or a local smoke script)

## Steps

1. **Install and verify authentication** against the official Claude Code documentation—never paste raw API keys into project files or chat prompts.
2. **Create a concise project rules file** under ~80 lines (Anthropic's docs target under 200): state what the product is, the exact verify command, and hard forbidden paths. If you also run Codex, keep the rules in `AGENTS.md` and start `CLAUDE.md` with `@AGENTS.md` so both tools read one file. Put forbidden paths and commands in `permissions.deny` / `ask` in `.claude/settings.json` as well, since permission rules are enforced by Claude Code while `CLAUDE.md` text is only advice. Official fact ([memory docs](https://code.claude.com/docs/en/memory), opened 2026-11-29): files over 200 lines consume more context and may reduce adherence, and Claude Code skips a file over 4 MiB. Move workflow-specific instructions into path-scoped `.claude/rules/` or a skill so they load only when needed. Your `~/.claude/CLAUDE.md` does not block a project `AGENTS.md`; only a `CLAUDE.md`, `.claude/CLAUDE.md`, or `CLAUDE.local.md` in the working directory or above it does.
3. **Default to plan-first on multi-file work.** Ask the agent to inspect affected files and list proposed edits before touching disk; reject scope creep early while changes cost zero tokens to undo. Official fact ([model configuration](https://code.claude.com/docs/en/model-config), opened 2026-11-29): the `opusplan` alias uses `opus` during plan mode, then switches to `sonnet` for execution. Start with `claude --model opusplan`, or type `/model opusplan` in a session. Which model each alias resolves to depends on your provider; pin a full model name when you need a specific version. Official fact ([advisor tool](https://code.claude.com/docs/en/advisor), opened 2026-12-06): `claude --model sonnet --advisor opus` keeps Sonnet as the main model and lets Claude consult Opus at decision points, such as before committing to an approach, when an error recurs, or before declaring a task done. The tool is experimental and not available on Amazon Bedrock, Google Cloud's Agent Platform, or Microsoft Foundry; the advisor must rank at or above the main model. API accounts pay the Opus advisor’s input and output token rates. On subscription plans, this Sonnet–Opus pairing counts toward the plan’s usage limits. This site has not compared it with `opusplan`. See the [advisor tip](/en/tips/#advisor-opus).
4. **Gate completion on your verify command.** Require the agent to run your test/typecheck/build command and report actual exit status rather than assuming edits work.
5. **Turn mistakes into durable guardrails.** If the agent touches a forbidden directory or repeats a bad pattern, add a concise rule or move the constraint into a lifecycle hook ([Rules files + hooks](/en/articles/rules-hooks/)) the same day. Official guidance ([Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/), Anthropic, 2026-12-08): if work looks shallow, try higher effort (`/effort`) before adding instructions, and avoid boosters such as IMPORTANT, MUST, or CRITICAL. For the rules you keep, say when they apply and why. That advice is about effort wording; approvals and forbidden paths still belong in permission rules and hooks. See the [effort tip](/en/tips/#effort-before-boosters).
6. **Reset context between unrelated slices.** Fresh context prevents stale assumptions from leaking into your next feature. Official fact ([Manage costs effectively](https://code.claude.com/docs/en/costs), opened 2026-11-29): use `/clear` to start fresh when switching to unrelated work; `/rename` the session first if you may `/resume` it later. `/clear` itself costs nothing; `/compact` is a large request because it reads the conversation it summarizes. The same page shows a `PreToolUse` hook that can preprocess Bash output before Claude sees it—the documented example keeps only the last 100 lines of `npm test`, `pytest`, and `go test`. Enable `pipefail` in the shell running the rewritten pipeline so a successful `tail` preserves a failed test’s exit status. Check registration with `/hooks`, then run a deliberately failing test and confirm the result is nonzero. See the [copyable Bash example](/en/tips/#pretooluse-trim-test-output). The example's regex does not match other test runners, and the hook only sees Bash tool calls (an `@` file reference still bypasses `PreToolUse`).
7. **Make unattended and scripted runs fail visibly.** Official fact ([settings reference](https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting), opened 2026-12-06): with `{ "permissions": { "denyInsteadOfPrompting": true } }` in `~/.claude/settings.json`, managed settings, or `--settings` (v2.1.319 or later), a call that would wait on a permission prompt is denied and the turn continues. A repository's `.claude/settings.json` can't turn it on. Calls an allow rule, your permission mode, or auto mode approves still run, so keep deny rules and `PreToolUse` hooks for actions that must never happen. Official fact ([changelog 2.1.337](https://code.claude.com/docs/en/changelog), dated 2026-12-04): `claude -p` and SDK runs now end with `is_error: true` and exit 1 when auto mode could not check an action; `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` opts out. Editorial recommendation: in CI, gate on the exit status rather than the output text, and read the transcript for denied calls before you call a run done. This site has not run either setting in CI. See the [unattended-runs tip](/en/tips/#deny-instead-of-prompting). Official fact ([hook approvals in auto mode](https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode) and [`sandbox.autoAllowBashIfSandboxed`](https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed), opened 2026-12-13; v2.1.345, released 2026-12-10): in auto mode, Claude Code ignores an `"allow"` from a `PreToolUse` or `PermissionRequest` hook defined in a skill, command, or subagent; those hooks can still deny. For `AskUserQuestion` and `ExitPlanMode`, an `"allow"` paired with `updatedInput` still takes effect. Sandbox auto-allow no longer approves sandboxed Bash commands in auto mode, so they are checked like any other command, and an ask rule on all of `Bash` asks for them too. Moving a trusted hook into a settings file restores its approvals, but the docs warn that it then runs on every matching call and an allow from it can skip the auto-mode classifier. Editorial recommendation: after upgrading, rerun one auto-mode or scripted task that relied on a skill hook or sandbox auto-allow to skip prompts; a step that used to pass may now be checked, asked, or, with `denyInsteadOfPrompting`, denied. This site has not run that check.

> [!NOTE] Adapt repository-specific examples
> `site/`, the `npm run check` script, and the `ops/` paths below belong to OPC Vibe Stack. In another project, inspect its README and available scripts before replacing them. For this repository’s full test suite, use its Linux CI environment; the deployment example requires GNU tools and `flock`. A skipped platform test is not a deployment pass.

Official fact (same costs page, opened 2026-11-29): across enterprise deployments, the average cost is around $13 per developer per active day and $150–250 per developer per month, with costs remaining below $30 per active day for 90% of users. The page also says per-developer costs vary widely with model, codebase size, and usage patterns, and tells teams to start with a small pilot. These figures are vendor-reported enterprise averages, not measurements from this site, and they describe Claude Code API token consumption; subscription-plan billing is different (see the costs page).

## Starter templates

### Shared project `AGENTS.md` (adapt this repository-specific example)

```markdown
# Project Rules

## Product slice
Static Astro site + validated content collections. Run all commands from `site/`.

## Verification gate (must pass before done)
- Typecheck & tests: `npm run check && npm test`
- Full build gate: `npm run build`

## Hard boundaries (never touch without explicit approval)
- Never read, print, or commit `.env*`, SSH keys, or deploy credentials
- Never edit `ops/` production host targets or weaken `scripts/validate*.mjs`
- Do not add runtime dependencies for static copy or simple CSS problems

## Working style
- Propose a short file-by-file plan before editing >2 files
- Keep diffs focused on the requested slice; log follow-up ideas instead of refactoring unrelated files
```

Keep the shared rules above in `AGENTS.md`. If Claude Code also uses `CLAUDE.md`, start it with the following import rather than maintaining a second copy:

```markdown
@AGENTS.md
```

### Scoped plan-first prompt

```text
Task: Add [one concrete user-visible capability or fix].
In scope: [exact files/folders, e.g. site/src/components/SearchControl.astro, site/tests/search.test.mjs].
Out of scope / never do: Do not add dependencies, change route URLs, or modify unrelated styles.
Done when: [exact observable behavior] AND `npm run check && npm test && npm run build` exits 0.
First step: Inspect the files in scope and give me a 4-bullet implementation plan. Wait for approval before editing.
```

> [!WARNING] Prompt & secret hygiene
> Treat every prompt and connected MCP server as an untrusted boundary for credentials. Keep `.env` files gitignored, scope deploy keys outside agent-accessible shells, and review [Security quickcheck](/en/articles/security-quickcheck/) before installing third-party extensions or skill packs.

## Definition of done

- [ ] Claude Code is authenticated without hardcoded keys in the repository or shell history
- [ ] Project instructions name the actual quick check and full verification commands, with realistic runtime expectations
- [ ] Forbidden paths and secret boundaries are stated in rules and backed by hooks or CI checks
- [ ] Multi-file tasks start with an explicit plan check before code edits begin
- [ ] You review `git status` and `git diff` (especially lockfiles, auth, and deploy configs) before committing

## Anti-patterns

- **Pasting `.env` or live tokens into chat “just once”** — rotate immediately if exposed; inject secrets via gitignored local environment variables instead.
- **“Rewrite the whole module and make it cleaner”** — unbounded prompts produce massive, unreviewable diffs; slice by one verifiable behavior at a time ([Spec first](/en/articles/spec-first-agent-loop/)).
- **Stuffing 1,000 lines of prose into `CLAUDE.md`** — bloated always-on context dilutes critical rules; move task-specific playbooks into on-demand `SKILL.md` files.
