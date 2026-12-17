---
title: Claude Code 的沙箱管不到 Read 工具
slug: sandbox-covers-shell-only
summary: 沙箱只包住 shell 命令。要挡住文件工具读取，用 Read 拒绝规则；沙箱里的 denyRead 挡不住 Read 工具。
locale: zh
tools:
  - claude-code
appliesTo: "Claude Code 沙箱与权限规则。默认凭据隐藏列表适用于 macOS、Linux 和 WSL2 中已启用文件系统隔离的 v2.1.341 及以上版本。"
tags:
  - sandbox
  - permissions
  - security
evidence: documentation-backed
wording: '"permissions": { "deny": ["Read(./.env)", "Read(./secrets/**)"] }'
wordingLang: text
effect: "官方沙箱文档写明：沙箱覆盖的是 Claude 通过 Bash、PowerShell 和 Monitor 工具运行的 shell 命令及其启动的程序。Read、Edit、Write、WebFetch、WebSearch 在沙箱之外运行，改由权限规则管理：沙箱里的拒绝条目挡不住 Read 工具，沙箱允许的主机列表也限制不了 WebFetch。要阻止 Claude 的文件工具读取某个路径，靠的是设置里的 Read 拒绝规则。"
limits: "沙箱默认关闭。启用后，标准预设对沙箱内命令隐藏 ~/.aws、~/.config/gcloud、~/.azure、~/.gnupg 和 ~/.ssh 中的大部分文件。SSH 例外包括 known_hosts、allowed_signers 和最多 100 个 *.pub 文件。部分 Claude Desktop 会话仍能读取这些位置。关闭文件系统隔离，或在 Linux、WSL2 设置 CLAUDE_CODE_SUBPROCESS_ENV_SCRUB 时，默认隐藏列表不生效。WSL2 也不保护 Windows 用户目录内的凭据。已导出的密钥以及 ~/.npmrc、~/.kube/config 等文件需通过 sandbox.credentials 另行保护。Read 工具仍需 Read(~/.aws/**) 等权限规则。命令 hook、本地 MCP 服务器、插件的 LSP 服务器和监视器、状态栏命令、apiKeyHelper、排除的命令、沙箱外重试及在 ! 后输入的命令均在沙箱外运行。若命令由不可信的一方决定，官方文档提醒不要单独依赖沙箱。本站未复测这些边界。"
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
