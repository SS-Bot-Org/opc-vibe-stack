---
title: The Claude Code sandbox doesn't cover the Read tool
slug: sandbox-covers-shell-only
summary: The sandbox wraps shell commands only. Block file-tool reads with a Read deny rule; a sandbox denyRead entry doesn't stop the Read tool.
locale: en
tools:
  - claude-code
appliesTo: "Claude Code sandbox and permission rules. The default credential list requires v2.1.341+ on macOS, Linux or WSL2 with filesystem isolation enabled."
tags:
  - sandbox
  - permissions
  - security
evidence: documentation-backed
wording: '"permissions": { "deny": ["Read(./.env)", "Read(./secrets/**)"] }'
wordingLang: text
effect: "Official sandboxing docs say the sandbox covers the shell commands Claude runs with the Bash, PowerShell, and Monitor tools, and the programs they start. Read, Edit, Write, WebFetch, and WebSearch run outside the sandbox and follow permission rules instead: a sandbox deny entry doesn't stop the Read tool, and the sandbox's allowed hosts don't limit WebFetch. A Read deny rule in settings is what blocks Claude's file tools from reading a path."
limits: "The sandbox is off by default. When enabled, its standard preset hides ~/.aws, ~/.config/gcloud, ~/.azure, ~/.gnupg and most of ~/.ssh from sandboxed commands. SSH exceptions include known_hosts, allowed_signers and up to 100 *.pub files. Some Claude Desktop sessions leave these locations readable. The list does not apply with filesystem isolation disabled or with CLAUDE_CODE_SUBPROCESS_ENV_SCRUB set on Linux or WSL2. WSL2 leaves Windows profile credentials outside this protection. Check exported secrets and files such as ~/.npmrc and ~/.kube/config separately using sandbox.credentials. Read still needs permission rules such as Read(~/.aws/**). Command hooks, local MCP servers, plugin LSP servers and monitors, status line commands, apiKeyHelper, excluded commands, unsandboxed retries and commands typed after ! run outside the sandbox. The docs caution against relying on the sandbox alone if an untrusted party controls the commands. This site has not retested these boundaries."
officialSource: &a1
  title: "Claude Code docs: Bash sandboxing reference (What runs outside the sandbox)"
  url: https://code.claude.com/docs/en/sandbox-reference#what-runs-outside-the-sandbox
  kind: docs
discoverySource: &a2
  title: leocx66, 2026-11-18
  url: https://x.com/leocx66/status/2122879897559302525
  kind: x
dateAdded: "2026-11-22"
lastVerified: "2026-12-17"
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
