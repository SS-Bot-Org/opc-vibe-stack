---
title: Replace Codex's retired untrusted approval policy
slug: codex-trust-level-untrusted
summary: "Omit approval_policy to use project-derived approvals. Commands allowed by execution-policy rules can still run without a prompt."
locale: en
tools:
  - codex
appliesTo: "Codex CLI and ChatGPT Work, as documented on the Agent approvals & security page opened 2026-12-06."
tags:
  - permissions
  - security
evidence: documentation-backed
wording: |-
  [projects."/path/to/project"]
  trust_level = "untrusted"
wordingLang: text
effect: "Official docs: Codex and ChatGPT Work no longer support approval_policy = \"untrusted\", and the retired setting can prevent either client from starting. Remove it from user and project configuration, profile files, startup scripts, and managed defaults. To use the project-derived approval policy, omit an explicit approval_policy and add the project entry above to your user-level ~/.codex/config.toml. Commands in that project then require approval unless an execution-policy rule allows them."
limits: "The same entry disables project-local configuration for that project. An explicit approval_policy = \"on-request\" overrides the project-derived policy, and managed allowed_approval_policies must include untrusted to permit it. For read-only planning, the docs give codex --sandbox read-only --ask-for-approval on-request instead; with on-request, commands the sandbox allows can still run without approval and read accessible files. This site has not run the migration."
officialSource: &a1
  title: "Codex docs: Agent approvals & security (Migrate from the retired untrusted approval policy)"
  url: https://developers.openai.com/codex/agent-approvals-security
  kind: docs
discoverySource: &a2
  title: carelessdept, 2026-12-05
  url: https://x.com/carelessdept/status/2129139464543010950
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-05"
    note: "Vibe Coding briefing tip: project trust_level replaces the retired approval_policy untrusted"
publicSources:
  - *a1
  - title: "Codex configuration reference"
    url: https://developers.openai.com/codex/config-reference
    kind: docs
  - *a2
---
