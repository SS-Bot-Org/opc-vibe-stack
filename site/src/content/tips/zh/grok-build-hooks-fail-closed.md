---
title: 让 Grok Build 的拦截 hook 出错时直接拒绝
slug: grok-build-hooks-fail-closed
summary: Grok Build TUI 的 hook 超时或崩溃时默认放行。给安全 hook 设置 failClosed，出错时就拒绝这次操作。
locale: zh
tools:
  - grok-build
appliesTo: "Grok Build TUI 的 hooks，依据 Terminal UI hooks 文档（最后更新 2026-11-23），2026-12-06 查阅。Agents Window 另有单独的 hooks 文档。"
tags:
  - hooks
  - security
evidence: documentation-backed
wording: |-
  {
    "hooks": {
      "PreToolUse": [
        {
          "matcher": "Bash",
          "hooks": [
            {
              "type": "command",
              "command": "sh -c 'exit 2'",
              "failClosed": true
            }
          ]
        }
      ]
    }
  }
wordingLang: text
effect: "这是测试配置，会拒绝每个匹配的 Bash 调用。仅在专用的可信临时项目中保存为 .grok/hooks/guard-test.json。更新现有拦截 hook 时，把 failClosed 加在处理器对象内，与 type 和 command 同级，并保留原有匹配条件和命令。官方文档：退出码 0 放行，退出码 2 拒绝。其他情况，包括超时、崩溃和格式错误的输出，都按放行处理（fail-open）：故障会被记录，工具调用照常执行。在 hook 上把 failClosed 设为 true 后，超时、崩溃或返回 Grok 读不懂的输出都会拒绝这次操作。Grok 也会读取 .claude/settings.json 里的 Claude Code hooks，那里的同一设置写作 \"onFailure\": \"block\"；它还会读取 Cursor 的 .cursor/hooks.json，那里同样需要写 failClosed。"
limits: "只对 PreToolUse 和 UserPromptSubmit 生效；在其他事件上会被忽略并记录日志。PreToolUse hook 默认超时为 5 秒，较慢的检查请显式设置 timeout。项目级 hook 要在你用 /hooks-trust 或 --trust 信任该目录之后才会运行。只给必须拦截某些操作的 hook 设置；检查本身不稳定时，它也会拦下日常调用。本站未在 Grok Build 上做过 hook 测试。"
officialSource: &a1
  title: "Grok Build docs: Terminal UI hooks"
  url: https://docs.grok.com/build/features/hooks
  kind: docs
discoverySource: &a2
  title: tweekdev, 2026-12-01
  url: https://x.com/tweekdev/status/2127777664081481757
  kind: x
dateAdded: "2026-12-06"
lastVerified: "2026-12-07"
status: active
internalBriefing:
  - date: "2026-12-01"
    note: "Vibe Coding briefing tip: Grok Build security hooks should set failClosed true"
publicSources:
  - *a1
  - *a2
---
