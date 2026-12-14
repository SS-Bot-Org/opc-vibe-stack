---
title: Claude Code 的沙箱管不到 Read 工具
slug: sandbox-covers-shell-only
summary: 沙箱只包住 shell 命令。要挡住文件工具读取，用 Read 拒绝规则；沙箱里的 denyRead 挡不住 Read 工具。
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code 内置沙箱（Bash、PowerShell 和 Monitor 命令）与权限规则，按 2026-12-13 的官方文档。默认隐藏凭据需要 v2.1.341 或更高版本。"
tags:
  - sandbox
  - permissions
  - security
evidence: documentation-backed
wording: '"permissions": { "deny": ["Read(./.env)", "Read(./secrets/**)"] }'
wordingLang: text
effect: "官方沙箱文档写明：沙箱覆盖的是 Claude 通过 Bash、PowerShell 和 Monitor 工具运行的 shell 命令及其启动的程序。Read、Edit、Write、WebFetch、WebSearch 在沙箱之外运行，改由权限规则管理：沙箱里的拒绝条目挡不住 Read 工具，沙箱允许的主机列表也限制不了 WebFetch。要阻止 Claude 的文件工具读取某个路径，靠的是设置里的 Read 拒绝规则。"
limits: "command hook、本地 MCP server、插件的 LSP server 和 monitor、状态栏命令和 apiKeyHelper 都在沙箱之外、以你的完整权限运行；被排除的命令、沙箱外重试的命令，以及你在 ! 后面输入的命令也一样。从 v2.1.341 起，沙箱默认对沙箱内的命令隐藏常见的凭据位置，包括 ~/.ssh（公钥和 known_hosts 除外）、~/.aws、~/.config/gcloud、~/.azure 和 ~/.gnupg。沙箱内的命令仍能读到其他大部分文件，例如 ~/.npmrc 和 ~/.kube/config，也能看到 GITHUB_TOKEN 这类已导出的密钥，除非你另加 sandbox.credentials 条目。这份隐藏列表不作用于 Read 工具，所以 ~/.aws 仍需要 Read(~/.aws/**) 这样的规则。在更早的版本里，沙箱内的命令也能读到这些位置。沙箱默认关闭（用 /sandbox 或 sandbox.enabled 开启）；文档还写明，对能决定 Claude 运行哪些命令的人来说，沙箱不是安全边界。本站未复测这些边界。"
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
