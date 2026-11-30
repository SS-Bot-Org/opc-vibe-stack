---
slug: 2026-w48-weekly
date: "2026-11-29"
title: "第 48 周：文档过时就跟现有代码；裁掉 hook 输出；Codex 的 32 KiB 上限"
summary: "依据官方文档和两篇已打开的论文修订四篇指南；新增五条有依据的技巧；主推三款工具保持不变。"
locale: zh
status: published
changes:
  - type: revised
    text: "补清官方 memory 与成本说明：超过 200 行可能降低遵从度，按路径生效的 .claude/rules/ 会按需加载，~/.claude/CLAUDE.md 不会挡住项目里的 AGENTS.md，opusplan 在计划模式使用 Opus、执行时切到 Sonnet，无关任务之间 /clear 本身不产生费用，以及 PreToolUse hook 可以只保留 npm test、pytest 或 go test 的最后 100 行。同时按成本页面的条件记录了厂商报告的企业平均值（约每位开发者每个活跃日 13 美元、每月 150–250 美元，90% 用户每个活跃日低于 30 美元）：费用差异很大、建议先做小范围试点，订阅套餐的计费方式也不同。这些不是本站测得的结果。"
    affectedPages:
      - /en/articles/claude-code/
      - /zh/articles/claude-code/
    evidence: documentation-backed
  - type: revised
    text: "补充 Codex 官方的指令链上限：项目文件会从根目录向下拼接，直到达到 project_doc_max_bytes（默认 32 KiB）。碰到上限时，在 config.toml 里提高该值，或把规则拆到嵌套目录。"
    affectedPages:
      - /en/articles/codex/
      - /zh/articles/codex/
    evidence: documentation-backed
  - type: revised
    text: "新增两则研究摘记，均于 2026-11-29 对照原文核对，本站未运行：Dhuri（arXiv:2611.27112）在关闭厂商权限提示后发现，一份 278 词的规则文件只是建议而不是控制手段，并写明脚本错误导致无法单独测量文件在三个 HTTP 边界上的作用；Xu and Wu（arXiv:2610.30571）在 40 个构造出的 Python 项目中测量了过时规则文件压过现有代码，并测试了用户级的一句话修正。两者都支持本页已有的官方事实：硬边界应放在权限规则、hook 或门禁里，而不是只写在 Markdown 中。"
    affectedPages:
      - /en/articles/rules-hooks/
      - /zh/articles/rules-hooks/
    evidence: documentation-backed
  - type: revised
    text: "新增一条编辑建议（不是厂商规定的步骤）：信任克隆仓库之前，先列出指向仓库外的符号链接（find . -type l -ls），并检查指令文件里是否有隐藏 Unicode。手法来自作者报告（stas_sorokin_，2026-11-27 与 2026-11-29），本站未复现；样本很小，不能当作典型发生率。"
    affectedPages:
      - /en/articles/security-quickcheck/
      - /zh/articles/security-quickcheck/
    evidence: unverified
  - type: added
    text: "新增五条技巧，均于 2026-11-29 对照官方来源或论文核对：文档与现有代码不一致时以代码为准（Xu and Wu）、用 PreToolUse hook 裁掉测试输出、Codex 的 project_doc_max_bytes（默认 32 KiB）、opusplan 别名，以及 Claude Code 2.1.331 起 @file#10-12 只附上指定行。已有的 agents-md-single-source 技巧补充说明：~/.claude/CLAUDE.md 不会挡住项目里的 AGENTS.md。没有技巧被标记为过时。"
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

依据本周简报做了一轮有文档依据的更新。每条新主张都在 2026-11-29 对照上方链接的厂商页面或论文核对；本批内容均未在本站实际运行或测量。主推三款工具仍是 Claude Code、Codex 和 Google Antigravity：简报连续七天都有 Claude Code 与 Codex 的可复用做法，Antigravity 只出现一次且主张未核实，Cursor 或 Gemini 的提及多为多工具并列。X 上的数量本身不是更换主推工具的标准；具体计数见 PR。未收录：未经核验的第三方工具、未能打开原文的 ETH/LogicStar 费用数字，以及被当成典型发生率的作者自测预警比例。
