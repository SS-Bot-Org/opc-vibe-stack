---
title: "Claude Code"
seoTitle: "Claude Code 实战：先计划后改码与可强制的 Hooks"
subtitle: "仓库内交互式编码 agent：先审计划、再改代码，并用 hooks 约束行为"
slug: claude-code
summary: "擅长仓库内交互式探索、先计划后改码、验证闭环与 hooks 强制约束的主力编码 agent。"
locale: zh
category: stack
stage: build
tools: [claude-code]
priority: P0
status: published
evidence: documentation-backed
applicableToolsVersions: "Claude Code CLI/agent（Anthropic）；命令与 hooks 配置结构请以最新官方文档为准"
published: "2026-11-06"
updated: "2026-12-17"
internalBriefing:
  - date: "2026-11-26"
    note: "Official costs page: PreToolUse hook can trim test output; /clear between tasks"
  - date: "2026-11-28"
    note: "opusplan alias; CLAUDE.md length and path-scoped rules; user-level CLAUDE.md does not block AGENTS.md"
  - date: "2026-11-29"
    note: "Enterprise average cost figures on the official costs page"
  - date: "2026-12-01"
    note: "Advisor tool: Sonnet main model consults Opus at decision points"
  - date: "2026-12-02"
    note: "permissions.denyInsteadOfPrompting for unattended sessions (v2.1.319+)"
  - date: "2026-12-06"
    note: "2.1.337: claude -p exits 1 when auto mode could not check an action"
  - date: "2026-12-09"
    note: "Anthropic Unhobbling agent harnesses: try higher effort before adding boosters"
  - date: "2026-12-11"
    note: "2.1.345: auto mode ignores skill/command/agent hook approvals; sandbox auto-allow no longer approves in auto mode"
publicSources:
  - title: "Claude Code overview"
    url: "https://docs.anthropic.com/en/docs/claude-code/overview"
    kind: docs
  - title: "Automate actions with hooks (Claude Code)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    kind: docs
  - title: "How Claude remembers your project (CLAUDE.md, AGENTS.md, imports)"
    url: "https://code.claude.com/docs/en/memory"
    kind: docs
  - title: "Configure permissions (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions"
    kind: docs
  - title: "Extend Claude with skills (SKILL.md)"
    url: "https://code.claude.com/docs/en/skills"
    kind: docs
  - title: "Claude Code quickstart"
    url: "https://code.claude.com/docs/en/quickstart"
    kind: docs
  - title: "Manage costs effectively (Claude Code)"
    url: "https://code.claude.com/docs/en/costs"
    kind: docs
  - title: "Model configuration (Claude Code)"
    url: "https://code.claude.com/docs/en/model-config"
    kind: docs
  - title: "Escalate hard decisions with the advisor tool (Claude Code)"
    url: "https://code.claude.com/docs/en/advisor"
    kind: docs
  - title: "Settings reference: permissions.denyInsteadOfPrompting (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting"
    kind: docs
  - title: "Claude Code changelog (2.1.319, 2.1.337, 2.1.345)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Configure permissions: hook approvals in auto mode (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode"
    kind: docs
  - title: "Settings reference: sandbox.autoAllowBashIfSandboxed (Claude Code)"
    url: "https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed"
    kind: docs
  - title: "Unhobbling agent harnesses (Claude blog, 2026-12-08)"
    url: "https://claude.dev/blog/unhobbling-agent-harnesses/"
    kind: blog
tags: [stack, build, hooks, workflow]
toolId: claude-code
toolAvailability: active
bestFor: "仓库内 agent 循环、先计划再实现、用规则/hooks 强制约束。"
poorFit: "没有验证命令的盲目一次生成；把聊天记忆当成策略。"
caveats: "密钥勿进提示词；硬性禁区写进权限规则与 hooks，而不是指望文字叮嘱。"
---

## 结论

当改动跨越多个文件、需要先摸清仓库耦合关系再落笔，或需要用 `PreToolUse` 在调用执行前守住边界、`PostToolUse` 做事后检查、`Stop` 检查收工条件时，把 **Claude Code** 作为你的仓库主力交互式 agent。

## 第一次实践：完成一处小范围仓库改动

**适用情况：** 你已有仓库，以及一个具体缺陷或行为改动。开始前保存现有工作或使用独立分支；不要为了照做而重置有未提交改动的工作区。

1. 按[官方快速开始](https://code.claude.com/docs/en/quickstart)安装，在新终端运行 `claude --version`。进入项目目录后运行 `claude`，完成官方登录流程。
2. 先问：“阅读项目说明和 README，找出涉及的文件与已有验证命令，暂时不要编辑。”把回答与实际脚本或测试配置核对。
3. 自己先跑一次验证命令，保留基线；如果原本就失败，先记录，不把旧问题误算成本次改动。
4. 用下方模板只交付**一个**行为，并要求列出改动文件、实际执行命令、退出结果和未验证部分。

**保留产物：** 任务说明、聚焦的 diff 和验证输出。涉及界面时，还要在实际页面完成约定操作。范围扩大或检查失败时，先解决当前切片的问题；agent 说“完成”不等于验收通过。

> [!FLOW] 仓库内会话闭环
> 1. **框定与计划** — 给出切片目标、文件边界与验证命令，要求先出计划。
> 2. **收敛范围** — 在改任何文件前砍掉顺手重构与超范围改动。
> 3. **实现与自检** — 让 agent 修改并反复跑验证命令，直到退出码为 `0`。
> 4. **沉淀护栏** — 把重复踩坑当天写进 `CLAUDE.md`、`SKILL.md` 或阻断式 hook。

## 何时选 Claude Code、何时交接

<figure class="article-figure article-figure--overview">
  <div class="theme-diagram" role="img" aria-label="一眼看懂 Hook 时机">
    <img class="theme-diagram__light" src="/illustrations/claude-code/overview.zh.light.svg" alt="" data-decorative="true" width="420" height="556" loading="lazy" decoding="async" />
    <img class="theme-diagram__dark" src="/illustrations/claude-code/overview.zh.dark.svg" alt="" data-decorative="true" width="420" height="556" loading="lazy" decoding="async" />
  </div>
  <figcaption><strong>一眼看懂 Hook 时机</strong> PreToolUse 可在工具执行前拒绝调用；PostToolUse 检查已经成功执行的操作；Stop 检查完成条件。事后检查和结束检查都不能逆转此前动作。</figcaption>
</figure>

| 场景 | 最佳负责工具 | 原因 |
|---|---|---|
| 多文件新功能或耦合不清的重构 | **Claude Code** | 交互式读库能力强，适合「先审计划、再动代码」 |
| 已有明确规格、可拆成多条独立切片并行推进 | [Codex](/zh/articles/codex/) | 边界和测试清晰时，CLI 批处理与单切片产出更干脆 |
| 功能已通，准备打磨落地页、卖点与公开演示路径 | [Grok Build](/zh/articles/grok-build/) | 聚焦买家视角与主 CTA 冒烟，不把销售页写成技术日志 |
| 严禁改动数据库迁移、`.env` 或部署核心脚本 | [规则 + hooks](/zh/articles/rules-hooks/) | 文字规则会漂移。权限规则与 PreToolUse 可在执行前拒绝调用；hooks 与 CI 能对禁止操作给出确定性失败，但 PostToolUse / Stop 等事后检查不能逆转已经发生的动作 |

## 前置条件

- 按 Anthropic 官方文档完成 Claude Code 安装与登录鉴权
- Git 工作区干净，便于单任务结束后直接用 `git diff` 审阅变更
- 至少一条快速、无副作用的本地验证命令（如 `npm test`、`npm run check` 或冒烟脚本）

## 步骤

1. **按官方文档完成安装与登录**——严禁把原始 API 密钥写进仓库文件或直接粘进会话提示词。
2. **建立精简的项目规则文件**，控制在约 80 行以内（Anthropic 文档目标是 200 行以内）：写明产品定位、唯一验证命令、以及硬禁区路径。若同时使用 Codex，规则以 `AGENTS.md` 为唯一源，`CLAUDE.md` 首行写 `@AGENTS.md`，让两套工具读同一份。禁区路径与命令同时写入 `.claude/settings.json` 的 `permissions.deny` / `ask`——权限规则由 Claude Code 强制执行，`CLAUDE.md` 正文只是建议。官方事实（[memory 文档](https://code.claude.com/docs/en/memory)，2026-11-29 查阅）：超过 200 行的文件会占用更多上下文，并可能降低遵从度；超过 4 MiB 的文件会被跳过。把只在特定流程里才需要的说明放到按路径生效的 `.claude/rules/` 或 skill 里，用到时再加载。你的 `~/.claude/CLAUDE.md` 不会挡住项目里的 `AGENTS.md`；只有工作目录或其上级目录中的 `CLAUDE.md`、`.claude/CLAUDE.md` 或 `CLAUDE.local.md` 才会。
3. **多文件任务默认「先计划、后落盘」。** 先让 agent 检查相关文件并列出修改清单；在动代码前砍掉多余改动，返工成本最低。官方事实（[模型配置](https://code.claude.com/docs/en/model-config)，2026-11-29 查阅）：`opusplan` 别名会在计划模式使用 `opus`，进入执行后再切换到 `sonnet`。启动可用 `claude --model opusplan`，也可以在会话里输入 `/model opusplan`。各别名具体对应哪个模型取决于提供方；若要固定某个版本，请使用完整模型名。官方事实（[顾问工具](https://code.claude.com/docs/en/advisor)，2026-12-06 查阅）：`claude --model sonnet --advisor opus` 让 Sonnet 继续当主模型，由 Claude 在关键决策点请教 Opus，例如确定方案之前、同一错误反复出现时，或宣布任务完成之前。该工具为实验功能，不支持 Amazon Bedrock、Google Cloud 的 Agent Platform 和 Microsoft Foundry；顾问模型的档次必须不低于主模型。API 账户按 Opus 顾问模型的输入、输出 token 费率付费。订阅账户使用这组 Sonnet 与 Opus 搭配时，顾问用量计入套餐额度。本站未将它与 `opusplan` 做过对比。见[顾问 Tip](/zh/tips/#advisor-opus)。
4. **以验证命令作为唯一完工门槛。** 要求 agent 亲自执行测试/类型检查/构建并汇报真实退出码，不接受口头「应该没问题」。
5. **把失误当天转成硬护栏。** 一旦 agent 误碰禁区目录或重复犯错，立即补一行清晰规则，或直接升级为生命周期 hook（见[规则文件 + hooks](/zh/articles/rules-hooks/)）。官方建议（Anthropic《[Unhobbling agent harnesses](https://claude.dev/blog/unhobbling-agent-harnesses/)》，2026-12-08）：如果结果显得浅，先试更高的 effort（`/effort`），再考虑加指令；避免使用 IMPORTANT、MUST、CRITICAL 这类加码词。保留下来的规则，要写清楚什么时候适用、为什么。这条建议针对的是“用力程度”的措辞；审批和禁止路径仍应交给权限规则和 hooks。见 [effort Tip](/zh/tips/#effort-before-boosters)。
6. **不同任务之间主动清空上下文。** 切新切片时开新会话，防止上一任务的临时假设污染后续代码。官方事实（[有效管理成本](https://code.claude.com/docs/en/costs)，2026-11-29 查阅）：切换到无关任务时用 `/clear` 开新会话；如果之后还可能 `/resume`，先用 `/rename` 给当前会话起名。`/clear` 本身不产生费用；`/compact` 因为要读一遍被摘要的对话，本身就是一次大请求。同一页还给出一个 `PreToolUse` hook，可在 Claude 看到结果之前预处理 Bash 输出——官方示例只保留 `npm test`、`pytest` 和 `go test` 的最后 100 行。在实际运行改写后管道的 shell 中启用 `pipefail`，这样即使 `tail` 成功也能保留测试的失败退出码。用 `/hooks` 检查注册情况，再故意让一项测试失败，确认命令返回非零。见[可复制的 Bash 示例](/zh/tips/#pretooluse-trim-test-output)。示例中的正则不匹配其他测试命令，而且 hook 只看得到 Bash 工具调用（`@` 文件引用仍然不会经过 `PreToolUse`）。
7. **让无人值守和脚本运行的失败清晰可见。** 官方事实（[设置参考](https://code.claude.com/docs/en/settings-reference#permissions-denyinsteadofprompting)，2026-12-06 查阅）：在 `~/.claude/settings.json`、托管设置或 `--settings` 中写入 `{ "permissions": { "denyInsteadOfPrompting": true } }`（需要 v2.1.319 或更高版本）后，本该等待权限确认的调用会被直接拒绝，当前回合继续。仓库里的 `.claude/settings.json` 无法打开它。被 allow 规则、当前权限模式或 auto 模式放行的调用仍会执行，所以绝不能发生的操作仍要靠 deny 规则和 `PreToolUse` hook。官方事实（[changelog 2.1.337](https://code.claude.com/docs/en/changelog)，发布于 2026-12-04）：auto 模式没能检查某个操作时，`claude -p` 和 SDK 运行现在会以 `is_error: true`、退出码 1 结束；设置 `CLAUDE_CODE_DISABLE_UNCHECKED_ACTIONS_ERROR=1` 可恢复旧行为。编辑建议：在 CI 中以退出码而不是输出文本作为判断依据，并在确认运行完成前查看对话记录里有哪些调用被拒绝。本站未在 CI 中试过这两项设置。见[无人值守 Tip](/zh/tips/#deny-instead-of-prompting)。官方事实（[auto 模式下的 hook 批准](https://code.claude.com/docs/en/permissions#hook-approvals-in-auto-mode)与 [`sandbox.autoAllowBashIfSandboxed`](https://code.claude.com/docs/en/settings-reference#sandbox-autoallowbashifsandboxed)，2026-12-13 查阅；v2.1.345，2026-12-10 发布）：在 auto 模式下，Claude Code 会忽略 skill、命令或子 agent 中定义的 `PreToolUse` 或 `PermissionRequest` hook 给出的 `"allow"`；这些 hook 仍然可以拒绝。对于 `AskUserQuestion` 和 `ExitPlanMode`，携带 `updatedInput` 的 `"allow"` 仍然生效。沙箱的自动放行在 auto 模式下不再批准沙箱内的 Bash 命令，这些命令会和其他命令一样接受检查；如果对整个 `Bash` 设了 ask 规则，沙箱命令也会询问。把信得过的 hook 移到设置文件里，可以恢复它的批准能力，但文档提醒：移过去之后，它会在每个匹配的调用上运行，而它放行的调用可以跳过 auto 模式的分类器。编辑建议：升级后，重跑一个依赖 skill hook 或沙箱自动放行来跳过确认的 auto 模式任务或脚本任务；以前能直接通过的步骤，现在可能会被检查、询问，或者在开启 `denyInsteadOfPrompting` 时被拒绝。本站未做过这项检查。

> [!NOTE] 先替换项目专属配置
> 下方 `site/`、`npm run check` 与 `ops/` 路径属于 OPC Vibe Stack。用于其他项目时，先查 README 和已有脚本再替换。本站完整测试使用 Linux CI 环境；部署示例依赖 GNU 工具和 `flock`。跳过平台测试不等于部署通过。

官方事实（同一成本页面，2026-11-29 查阅）：在企业部署中，平均成本约为每位开发者每个活跃日 13 美元、每月 150–250 美元，90% 用户每个活跃日的费用仍低于 30 美元。该页同时写明，个人费用会因模型、代码库规模和使用方式而差异很大，并建议先用小范围试点建立基线。这些数字是厂商报告的企业平均值，不是本站测得的结果，描述的是 Claude Code 的 API token 消耗；订阅套餐的计费方式不同（见该成本页面）。

## 可直接复制的起步模板

### 共用的 `AGENTS.md`（按你的项目调整此本站示例）

```markdown
# Project Rules

## 当前产品切片
基于 Astro 与受校验内容集合的静态知识站。所有命令均在 `site/` 目录执行。

## 验证门槛（宣称完成前必须全绿）
- 类型检查与单测：`npm run check && npm test`
- 完整构建与产物链接校验：`npm run build`

## 硬性禁区（未经明确批准严禁触碰）
- 严禁读取、打印或提交 `.env*`、SSH 私钥或部署凭证
- 严禁修改 `ops/` 生产主机目标或削弱 `scripts/validate*.mjs` 校验规则
- 严禁为静态文案或简单样式问题引入新的运行时依赖

## 协作约定
- 涉及超过 2 个文件的改动，先给出按文件列出的简短计划，获批后再编辑
- 保持 diff 聚焦当前切片；顺手发现的优化记入待办，不要同批混改
```

共用规则放在上面的 `AGENTS.md`。如仍使用 `CLAUDE.md`，以以下导入开头，不手工维护第二份规则：

```markdown
@AGENTS.md
```

### 先计划后实现的会话提示词

```text
任务：新增 / 修复 [填写一个具体、可观察的用户侧功能或问题]。
范围内文件：[填写精确路径，例如 site/src/components/SearchControl.astro、site/tests/search.test.mjs]。
范围外 / 绝对不做：不新增第三方依赖、不改现有路由 URL、不动无关样式。
完成标准：[填写可勾选的行为结果]，且 `npm run check && npm test && npm run build` 退出码为 0。
第一步：请先阅读范围内文件，给出不超过 4 条的实现计划，等我确认后再修改文件。
```

> [!WARNING] 提示词与密钥卫生
> 把每一次提示词输入与每一台外部 MCP 服务器都视作不可信边界。`.env` 必须加入 `.gitignore`，部署密钥与日常编码终端隔离；安装市场扩展或第三方 skill 包前请先对照[安全速查](/zh/articles/security-quickcheck/)。

## 完成定义

- [ ] Claude Code 已完成官方登录，仓库与终端历史中无硬编码密钥
- [ ] 项目说明写清实际快速检查与完整验证命令，以及合理耗时
- [ ] 禁改路径与密钥边界不仅写在文档里，还由 hooks 或 CI 兜底拦截
- [ ] 多文件任务养成「先看计划、再改代码」习惯
- [ ] 提交前人工审阅 `git status` 与 `git diff`（重点核查 lockfile、鉴权与部署配置）

## 反模式

- **图省事把 `.env` 或线上令牌粘进对话框** —— 一旦暴露请立即轮换，本地一律通过被忽略的环境变量注入。
- **一句「帮我把整个模块重构干净」** —— 无边界指令只会产出难以审阅的大面积 diff；按单条可验证行为切分（见[先写规格](/zh/articles/spec-first-agent-loop/)）。
- **往 `CLAUDE.md` 塞上千行操作手册** —— 常驻上下文越臃肿，核心禁令越容易被稀释；特定流程应拆成按需调用的 `SKILL.md`。
