---
title: The Claude Code sandbox doesn't cover the Read tool
slug: sandbox-covers-shell-only
summary: The sandbox wraps shell commands only. Block file-tool reads with a Read deny rule; a sandbox denyRead entry doesn't stop the Read tool.
locale: en
tools:
  - claude-code
appliesTo: "Claude Code built-in sandbox (Bash, PowerShell, and Monitor commands) and permission rules, as documented on 2026-12-13. The hidden-credentials default needs v2.1.341 or later."
tags:
  - sandbox
  - permissions
  - security
evidence: documentation-backed
wording: '"permissions": { "deny": ["Read(./.env)", "Read(./secrets/**)"] }'
wordingLang: text
effect: "Official sandboxing docs say the sandbox covers the shell commands Claude runs with the Bash, PowerShell, and Monitor tools, and the programs they start. Read, Edit, Write, WebFetch, and WebSearch run outside the sandbox and follow permission rules instead: a sandbox deny entry doesn't stop the Read tool, and the sandbox's allowed hosts don't limit WebFetch. A Read deny rule in settings is what blocks Claude's file tools from reading a path."
limits: "Command hooks, local MCP servers, plugin LSP servers and monitors, the status line command, and apiKeyHelper run outside the sandbox with your full access; so do commands you exclude, unsandboxed retries, and commands you type after !. Since v2.1.341 the sandbox hides common credential locations from sandboxed commands by default, including ~/.ssh (except public keys and known_hosts), ~/.aws, ~/.config/gcloud, ~/.azure, and ~/.gnupg. Sandboxed commands can still read most other files, such as ~/.npmrc and ~/.kube/config, and see exported secrets like GITHUB_TOKEN unless you add sandbox.credentials entries. That hidden list does not apply to the Read tool, so ~/.aws still needs a rule such as Read(~/.aws/**). On older versions, sandboxed commands can read those locations too. The sandbox is off by default (/sandbox or sandbox.enabled turns it on), and the docs say it is not a security boundary against someone who can choose the commands Claude runs. This site has not re-tested these boundaries."
officialSource: &a1
  title: "Claude Code docs: Bash sandboxing reference (What runs outside the sandbox)"
  url: https://code.claude.com/docs/en/sandbox-reference#what-runs-outside-the-sandbox
  kind: docs
discoverySource: &a2
  title: leocx66, 2026-11-18
  url: https://x.com/leocx66/status/2122879897559302525
  kind: x
dateAdded: "2026-11-22"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-11-18"
    note: "Vibe Coding briefing tip: Claude Code sandbox covers shell commands only"
  - date: "2026-12-07"
    note: "Vibe Coding briefing tip: Read(./.env) deny rules; rechecked against the sandbox docs"
publicSources:
  - *a1
  - title: "Claude Code docs: Bash sandboxing reference (Credentials hidden by default)"
    url: https://code.claude.com/docs/en/sandbox-reference#credentials-hidden-by-default
    kind: docs
  - title: "Claude Code changelog (2.1.341)"
    url: https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md
    kind: docs
  - title: "Claude Code docs: Configure permissions (Read deny rules)"
    url: https://code.claude.com/docs/en/permissions
    kind: docs
  - *a2
---
