---
title: "先调高 effort，再考虑往提示词里加 IMPORTANT 或 MUST"
slug: effort-before-boosters
summary: "Claude 做得浅时，先试更高的 /effort 档位，不要急着在指令里堆 IMPORTANT、MUST 或“务必格外仔细”。"
locale: zh
tools:
  - claude-code
appliesTo: "支持 effort 档位的模型上的 Claude Code（例如 Fable、Opus 5.5、Sonnet 5.5）。建议出自 Anthropic 2026-12-08 的博客文章；/effort 的行为以 2026-12-13 查阅的模型配置文档为准。"
tags:
  - effort
  - prompts
  - memory
evidence: documentation-backed
wording: /effort high
wordingLang: text
effect: "官方建议（Anthropic《Unhobbling agent harnesses》，2026-12-08）：避免使用 IMPORTANT、MUST、CRITICAL 这类加码词；“如果结果显得浅，先试更高的 effort，再考虑加指令”。文章把加码词称为次要的、未经校准的 effort 信号。在 Anthropic 自己的小型客服工单基准上，一句“每张工单都格外仔细”让每张工单的平均成本上升约 11%；这是厂商给出的例子，不代表你的仓库里会得到同样结果。官方文档：在 /effort 后直接输入档位，会保存为当前模型的默认值；在 /effort 滑块里按 s，则只对本次会话生效（需要 v2.1.257 或更高版本）。"
limits: "可用档位取决于模型；不支持的档位会降到它下面最高的可用档位；组织也可能限制 effort 上限。更高的 effort 会消耗更多 token，建议在你自己的几个任务上比较结果和成本。删掉加码词只针对“用力程度”的措辞：关于审批、禁止路径和其他边界的规则要保留，绝不能违反的那些要用权限规则或 hooks 强制执行。本站没有测量过这两种改法的效果。"
officialSource: &a1
  title: "Claude blog: Unhobbling agent harnesses (Overall guidance, Effort)"
  url: https://claude.dev/blog/unhobbling-agent-harnesses/
  kind: blog
discoverySource: &a2
  title: ClaudeDevs, 2026-12-08
  url: https://x.com/ClaudeDevs/status/2130377920824877172
  kind: x
dateAdded: "2026-12-13"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses: boosters add cost without accuracy gains on its benchmark"
  - date: "2026-12-10"
    note: "Vibe Coding briefing tip: drop IMPORTANT / MUST / be extra careful, use effort instead"
publicSources:
  - *a1
  - title: "Claude Code docs: Model configuration (Adjust effort level)"
    url: https://code.claude.com/docs/en/model-config#adjust-effort-level
    kind: docs
  - *a2
---
