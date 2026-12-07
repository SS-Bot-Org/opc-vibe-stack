---
title: "Unattended runs: deny instead of waiting on a prompt"
slug: deny-instead-of-prompting
summary: For unattended Claude Code sessions, deny calls that would wait on a permission prompt so the turn keeps going.
locale: en
tools:
  - claude-code
appliesTo: "Claude Code v2.1.319 or later. Set in ~/.claude/settings.json, managed settings, or a file passed with --settings."
tags:
  - permissions
  - automation
evidence: documentation-backed
wording: |-
  {
    "permissions": {
      "denyInsteadOfPrompting": true
    }
  }
wordingLang: text
effect: "Save this JSON as a settings file for --settings. When editing existing user settings, merge denyInsteadOfPrompting into the existing permissions object and keep its other entries. Official docs: a tool call that would otherwise wait on a permission prompt is denied and the turn continues; the 2.1.319 changelog (2026-11-06) says this also applies in subagents and teammates. Calls approved by an allow rule, your permission mode, or auto mode's classifier still run. Unlike dontAsk, which is a permission mode of its own, this key works with whatever mode you are in."
limits: "A repository can't set it for you; project .claude/settings.json is not a valid scope. Denied actions simply don't happen, so add what the task needs to permissions.allow beforehand, or answer from a PermissionRequest hook. It does not replace deny rules or PreToolUse hooks for actions that must never run, because an allowed or auto-approved call still executes. Setting false is the same as leaving it unset and does not cancel a true from another source. This site has not run an unattended session with it."
officialSource: &a1
  title: "Claude Code settings reference: permissions.denyInsteadOfPrompting"
  url: https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting
  kind: docs
discoverySource: &a2
  title: VeyroAI, 2026-12-01
  url: https://x.com/VeyroAI/status/2127879976024264786
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-02"
    note: "Vibe Coding briefing tip: permissions.denyInsteadOfPrompting for unattended runs (v2.1.319+)"
publicSources:
  - *a1
  - title: "Claude Code docs: Configure permissions"
    url: https://code.claude.com/docs/en/permissions
    kind: docs
  - title: "Claude Code changelog (2.1.319)"
    url: https://code.claude.com/docs/en/changelog
    kind: docs
  - *a2
---
