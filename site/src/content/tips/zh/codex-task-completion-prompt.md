---
title: "无人值守的 GPT-6.3 任务遇到障碍时换方法继续"
slug: codex-task-completion-prompt
summary: "OpenAI 公开的 Codex 系统提示词节选，用于无人值守任务：在任务范围内换方法继续，而不是停下来，并说明哪些没做完。"
locale: zh
tools:
  - codex
appliesTo: "无人监督运行的 GPT-6.3 Astra 的提示词和指令文件，例如 API agent 或脚本化的 Codex 任务。节选自 2026-12-13 查阅的 OpenAI《Using GPT-6.3》指南。"
tags:
  - prompts
  - automation
evidence: documentation-backed
wording: "If your chosen approach creates an obstacle causing you to stop or pause work, change your approach within the task scope and continue unless the user's instructions, an applicable policy, or a genuine technical dependency independently requires that condition."
wordingLang: text
effect: "官方指南：这段是 Codex 系统提示词的节选，供你在需要调整“完成任务”这一行为时作为起点。对于无人监督的任务，指南还建议：写清怎么验证结果；给模型尝试不同做法的空间；如果要换成另一种结果，先让它问你；如果障碍只影响部分任务，让它先把其余部分做完，再说明哪些没完成、为什么。"
limits: "OpenAI 建议先删掉宽泛的指令，只有在需要调整某个具体行为时才加这类节选，并且每改一处都要在同样的任务、同样的生产推理设置下比较。越过障碍继续做，会让每一步操作的风险都更高，所以删除、部署等高风险操作要放在沙箱、审批或权限设置后面，不能只靠提示词。本站没有测量过效果。"
officialSource: &a1
  title: "OpenAI API docs: Using GPT-6.3 (Prompting best practices, Task completion)"
  url: https://developers.openai.com/api/docs/guides/latest-model
  kind: docs
discoverySource: &a2
  title: iskunzhenbai, 2026-12-12
  url: https://x.com/iskunzhenbai/status/2131707179480813739
  kind: x
dateAdded: "2026-12-13"
lastVerified: "2026-12-13"
status: active
internalBriefing:
  - date: "2026-12-12"
    note: "Vibe Coding briefing tip: Codex system-prompt excerpt for unattended task completion"
publicSources:
  - *a1
  - *a2
---
