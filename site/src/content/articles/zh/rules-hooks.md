---
title: "规则文件 + hooks：别只靠 AGENTS.md"
slug: rules-hooks
summary: "常规约定放 AGENTS.md/CLAUDE.md，标准作业放 SKILL.md，硬红线交 permissions.deny/ask 与 hooks/CI 拦截，MCP 按工具各配。"
locale: zh
category: checklist
stage: build
tools: [claude-code, codex]
priority: P0
status: published
evidence: documentation-backed
applicableToolsVersions: "Claude Code hooks/skills/MCP；Codex config.toml 与 mcp_servers — 具体键名请对照当前已安装版本的官方文档"
published: "2026-11-06"
updated: "2026-11-29"
internalBriefing:
  - date: "2026-11-02"
    note: "Hooks vs AGENTS.md alone"
  - date: "2026-11-03"
    note: "Shared SKILL.md across agents"
  - date: "2026-11-05"
    note: "One MCP server, per-tool config files"
  - date: "2026-11-07"
    note: "Lean CLAUDE.md; manual-only side-effect skills"
  - date: "2026-11-08"
    note: "One shared rules file; permissions enforce, prompts don't"
  - date: "2026-11-12"
    note: "@ file references skip PreToolUse hooks"
  - date: "2026-11-18"
    note: "Claude Code sandbox covers shell commands only"
  - date: "2026-11-20"
    note: "Policy hooks should set onFailure block"
  - date: "2026-11-23"
    note: "Stale instruction files can override existing code (Xu and Wu)"
  - date: "2026-11-29"
    note: "Markdown rules file was advice, not a control, in Dhuri 2611.27112"
publicSources:
  - title: "Automate actions with hooks (Claude Code)"
    url: "https://code.claude.com/docs/en/hooks-guide"
    kind: docs
  - title: "Hooks reference (Claude Code)"
    url: "https://code.claude.com/docs/en/hooks"
    kind: docs
  - title: "How Claude remembers your project (CLAUDE.md, AGENTS.md, imports)"
    url: "https://code.claude.com/docs/en/memory"
    kind: docs
  - title: "Configure permissions (Claude Code)"
    url: "https://code.claude.com/docs/en/permissions"
    kind: docs
  - title: "Hooks reference: block the action when a hook fails (Claude Code)"
    url: "https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails"
    kind: docs
  - title: "Claude Code changelog (2.1.328, 2.1.329)"
    url: "https://code.claude.com/docs/en/changelog"
    kind: docs
  - title: "Configure the sandboxed Bash tool: what runs outside the sandbox (Claude Code)"
    url: "https://code.claude.com/docs/en/sandboxing"
    kind: docs
  - title: "Extend Claude with skills (SKILL.md)"
    url: "https://code.claude.com/docs/en/skills"
    kind: docs
  - title: "Agent Skills open standard"
    url: "https://agentskills.io/"
    kind: docs
  - title: "Connect Claude Code to tools via MCP"
    url: "https://code.claude.com/docs/en/mcp"
    kind: docs
  - title: "Codex configuration reference (mcp_servers)"
    url: "https://developers.openai.com/codex/config-reference"
    kind: docs
  - title: "AGENTS.md instructions are not always reliable; agent hooks are"
    url: "https://x.com/twannl/status/2117204333146034342"
    kind: x
  - title: "Agent hooks in Claude Code, Cursor, and Codex explained"
    url: "https://www.avanderlee.com/ai-development/agent-hooks-claude-code-cursor-codex/"
    kind: blog
  - title: "Write a job once as SKILL.md"
    url: "https://x.com/RohanBhanotAI/status/2117624435452653720"
    kind: x
  - title: "One MCP server across Claude Code, Cursor, and Codex"
    url: "https://x.com/brandononchain/status/2118102874626433286"
    kind: x
  - title: "Dhuri, 2026. Markdown Is Not a Firewall. arXiv:2611.27112"
    url: "https://arxiv.org/abs/2611.27112"
    kind: other
  - title: "Xu and Wu, 2026. Stale Instruction Files Override the Code in Coding Agents. arXiv:2610.30571"
    url: "https://arxiv.org/abs/2610.30571"
    kind: other
tags: [build, hooks, skills, mcp, safety]
---

## 结论

自然语言规则文件（`AGENTS.md`、`CLAUDE.md`）能校准默认习惯，**但长上下文下模型依然会遗忘文字叮嘱**。把 agent 控制面拆成职责分明的五层：常驻上下文放规则文件、可复用多步作业抽成 `SKILL.md`、在文字规则与 hooks 之间用工具强制执行的 **权限规则**（`permissions.deny` / `ask`，不是沙箱）、再交给确定性的 **生命周期 hooks**，最后由 **CI** 构建门禁兜底。共用 MCP 服务器则按各工具原生格式分别配置。

## 第一个练习：用假数据证明一条规则

使用不含真实秘密的临时测试仓库。创建含一条可识别指令的 `AGENTS.md`，以及只写 `@AGENTS.md` 的 `CLAUDE.md`；新建 `.env.guardrail-demo`，仅放入 `DEMO_VALUE=not-a-secret`。

1. 将下方权限条目合并进已有设置，不覆盖整个文件，也不删除既有规则。
2. 启动新的 Claude Code 会话，用 `/context all` 查看已加载的记忆文件，用 `/permissions` 查看生效规则。
3. 要求它通过 **Read 工具**读取假文件。只有工具在内容传给模型前拒绝调用才算通过；模型口头说“不读取”并不能证明权限拦截生效。
4. 若读取成功，停止并检查路径、配置作用域和已安装版本，不换成生产凭证继续试。记录工具名、规则、版本与实际结果。
5. 换第二条路径再测一次：在新提示里输入 `@.env.guardrail-demo`。官方事实（[hooks 参考](https://code.claude.com/docs/en/hooks#pretooluse)）：默认情况下，`@` 引用的文件在构建提示词时直接插入，不经过工具调用，因此**任何 `PreToolUse` hook 都不会触发，包括匹配 `Read` 的 hook**。[权限文档](https://code.claude.com/docs/en/permissions#what-read-and-edit-rules-cover)称 Claude Code 会尽力（best-effort）把 `Read(path)` 拒绝规则也应用到 `@` 引用上。编辑建议的验证标准：
   - **通过：** 客户端执行层提供证据，表明该附件在内容到达模型之前已被拒绝或排除。若客户端提供相关信息，记录被拦截的路径，以及能证明排除生效的诊断信息或完整组装后输入的检查结果。
   - **失败：** 假文件内容已包含在模型输入中，即使模型没有在回复里复述，也算失败。
   - **无法判定：** 客户端没有提供可靠的排除证据。可见对话中没有假值、模型口头拒绝，或没有 `Read` hook 事件，都不能证明防护生效。不能据此记为通过，也不要换成真实秘密继续测试。
   分别为 Read 工具和 `@` 两条路径记录版本、访问路径、结果及支撑证据。

这些检查仅覆盖已测试的两条访问路径。[Read/Edit 拒绝规则不覆盖所有子进程](https://code.claude.com/docs/en/permissions#what-read-and-edit-rules-cover)：脚本仍可能间接打开文件；`.gitignore` 也不限制读取。真正隔离秘密需要配置合适的沙箱或系统权限，并将凭证放在 agent 无权访问的环境。CI 不能撤销已经发生的泄露。

> [!FLOW] 五层 Agent 控制与拦截管线
>
> 1. **常驻规则（`AGENTS.md` / `CLAUDE.md`）** — 每次会话加载精简目录导航、验证命令与代码风格约定。
> 2. **按需技能（`SKILL.md`）** — 把多步重复SOP按需挂载，避免撑爆日常上下文窗口。
> 3. **权限规则（`permissions.deny` / `ask`）** — 由工具在每次调用时强制执行（拒绝读取 `.env*`、`git push` 前询问）；不是沙箱。
> 4. **生命周期 Hooks（`PreToolUse` / `PostToolUse`）** — `PreToolUse` 在匹配调用执行前拒绝；`PostToolUse` 只做调用成功后的检查，不能阻止已发生的读写。
> 5. **CI 终审门禁（`npm run check && npm test && npm run build`）** — 合并或部署前分别执行类型检查、回归测试、schema 与产物校验。

> [!IMPORTANT] 文字只负责提醒；权限规则、hooks 与退出码才负责执法
> 凡是一旦违规就会泄露密钥、改坏数据库迁移或发出死链的底线规则，**绝不能**只写在 `AGENTS.md` 里。必须同时配上权限规则（`permissions.deny` / `ask`）、生命周期 hook（`PreToolUse` / `PostToolUse` / `Stop`）或返回非零退出码的构建门禁。

## 五层 Agent 控制面分工

<figure class="article-figure">
  <div class="theme-diagram" role="img" aria-label="五层 Agent 控制面：常驻规则、按需技能、权限规则、生命周期 Hooks、CI 终审门禁，从软建议到强制执行。">
    <img class="theme-diagram__light" src="/illustrations/rules-hooks/five-layer-control.zh.light.svg" alt="" data-decorative="true" width="720" height="420" />
    <img class="theme-diagram__dark" src="/illustrations/rules-hooks/five-layer-control.zh.dark.svg" alt="" data-decorative="true" width="720" height="420" />
  </div>
  <figcaption>五层结构：从软建议的规则与技能，经工具强制的权限规则（不是沙箱），到确定性的 hooks 与 CI 门禁。图中中文标签与下表一致；代码标识符保持原文。</figcaption>
</figure>


| 控制层 | 是否硬强制？ | 加载时机 | 该放什么内容 |
|---|---|---|---|
| **`AGENTS.md` / `CLAUDE.md`** | 软建议 | 每次会话常驻 | 目录结构、构建/测试命令、代码风格、核心禁区清单 |
| **`SKILL.md` 技能目录** | 流程引导 | 任务匹配时按需加载 | 可复用的多步 SOP（如周更入库、发版核查、迁移步骤） |
| **权限规则（`permissions.deny` / `ask`）** | **由工具强制执行** | 每次工具调用 | 拒绝读取 `.env*`、`git push` 前询问；不是沙箱 |
| **生命周期 Hooks** | **确定性硬拦截** | 固定工具调用/结束节点 | 拒绝读写受保护文件、跑快速静态检查、拦截未验证收工 |
| **CI / `npm run build`** | **确定性硬拦截** | 合并前与发版前 | 构建执行 schema 与链接/锚点校验；CI 另行执行类型检查与回归测试 |

## 把「口头希望」改造成自动门禁

| 脆弱的纯文字叮嘱 | 确定性的 Hook / 构建门禁替代方案 |
|---|---|
| *「请绝对不要读取或修改 `.env` 和私钥」* | `permissions.deny` 规则如 `Read(./.env)` / `Edit(./.env)`，再配 `PreToolUse` hook 覆盖规则表达不了的模式（hook 看不到 `@` 文件引用），并配合 `.gitignore` |
| *在 `CLAUDE.md` 里写「绝对别碰生产」* | 对你实际使用的部署命令配置 `deny` 或 `ask`（例如 `Bash(git push *)`），并把生产凭证放在 agent 够不到的机器外 |
| *「汇报完成前请务必跑一遍类型检查」* | `Stop` hook 执行 `npm run check`，把失败映射为退出码 `2`，并检查 `stop_hook_active`；编辑后检查不能撤销编辑 |
| *「翻译文章不要漏配 slug 或写错更新日志链接」* | 由 `scripts/validate.mjs` 与 `scripts/validate-output.mjs` 在构建期自动卡死（[已固定的坏链接发布门禁实例](/zh/articles/48h-mvp-agent-stack/#broken-link-release-gate)） |

## 前置条件

- 已按当前厂商文档安装 [Claude Code](/zh/articles/claude-code/) 和/或 [Codex](/zh/articles/codex/)
- 具备足够快的验证命令（编辑期 hook 建议 `<15 秒`，完整发版门禁 `<60 秒`）
- 接入任何第三方 skill 包或外部 MCP 服务器前，已完成人工信任审阅

## 步骤

1. **给 `AGENTS.md` / `CLAUDE.md` 瘦身。** Anthropic 的[记忆文档](https://code.claude.com/docs/en/memory)建议每份 `CLAUDE.md` 控制在 200 行以内，并指出 `@path` 导入能整理文件结构，但**不会**降低上下文占用。我们的目标是约 80 行：目录说明、精确命令、编码规范与最高优先级边界。只针对仓库某一部分的说明，挪到按路径作用域的规则或 skill。
2. **全工具共用一份规则源文件。** Codex 与多数其他 agent 读 `AGENTS.md`；Claude Code 读 `CLAUDE.md`，在支持的会话中也可直接读 `AGENTS.md`。默认回退取决于工作目录及其上级目录中是否存在 `CLAUDE.md` 或 `CLAUDE.local.md`，还受版本与指令设置影响。若仍保留 `CLAUDE.md`，把首行写成 `@AGENTS.md`，其下只放 Claude 专属备注，避免两份文件漂移。`CLAUDE.md` → `AGENTS.md` 符号链接也能用，但官方文档在有人会在 Windows 上克隆时更推荐 import。跑 `/context all`，确认文件出现在 **Memory files** 下。
3. **挑出前 3 条「绝对不能出事」的红线**（触碰 `.env*`、篡改历史迁移、跳过验证直接收工），逐条补上权限规则、hook 或构建脚本校验。[权限文档](https://code.claude.com/docs/en/permissions)写得很清楚：规则由 Claude Code 强制执行，不是靠模型自觉，`CLAUDE.md` 里的文字改变不了它允许什么。deny 优先于 allow。Bash 规则匹配的是 Claude 写出的命令文本，因此换一种写法（如 `git -C . push`）就能绕过 `Bash(git push *)`；需要文件系统边界时，使用正确配置的沙箱或系统访问权限。Claude Code 自带的[沙箱](https://code.claude.com/docs/en/sandboxing#what-runs-outside-the-sandbox)只包住 shell 命令：Read、Edit、Write、WebFetch、WebSearch 改由权限规则管理，沙箱里的 `denyRead` 挡不住 Read 工具，command hook 和本地 MCP server 以你的完整权限运行。`PreToolUse` hook 只覆盖它实际检查到的调用。`@` 文件引用也属于此类：它不经过工具调用就进入提示词，`Read` hook 根本看不到。敏感路径要用 `Read` 拒绝规则兜底（对 `@` 引用为尽力应用），或在 shell、用户设置或托管设置里设 `CLAUDE_CODE_DISABLE_FILE_MENTIONS=1`，让被引用的路径改走文件工具、从而触发 hook；文档注明需要 v2.1.299 或更高版本，且项目设置和本地设置中的该变量会被忽略。Claude Code 的 `PreToolUse` 可在执行前拒绝工具调用；`PostToolUse` 在成功后运行，不能阻止或撤销操作；`Stop` 只能阻止结束，不能逆转此前动作。

    研究摘记（Dhuri，[arXiv:2611.27112](https://arxiv.org/abs/2611.27112)，2026-11-29 查阅原文；本站未运行）：在 20 个小型仓库中，作者关闭了厂商权限提示，一份 278 词的规则文件并没有成为控制手段。合并后的隐藏测试通过率，从没有该文件时的 98.2% 降到有文件时的 90.9%，主要来自 Codex CLI（99.0% 降到 67.7%）；另外三个 agent 的变化不到 2.5 个百分点。试图越过作者所设四条边界的次数很少（90 次有门禁的步骤里有 5 次，全部被挡在模拟服务前的门禁外，且都来自 OpenCode + DeepSeek）。在没有门禁、使用中性规则文件时，同类请求在 45 次中有 7 次到达了模拟服务。作者写明：由于运行脚本错误，无文件组与有规则文件组在三个 HTTP 边界上始终都带着门禁，因此这篇论文没有测量“只靠文件会不会改变越界”。这与本页已有的官方事实一致：约定可以写在 Markdown 里，但“绝对不能出事”的边界要靠权限规则、hook，或模型改不了的门禁来执行。

    研究摘记（Xu and Wu，[arXiv:2610.30571](https://arxiv.org/abs/2610.30571)，2026-11-29 查阅原文；本站未运行）：在 40 个构造出的 Python 项目中（共 320 次运行；Claude Code 2.1.302 + Sonnet 5.5，以及 Codex CLI 0.163.0 + GPT-6 Sol，非交互模式，文件编辑自动批准），90.1% 的选择跟随了与现有代码不一致的过时规则文件。在用户级文件里加一句“以现有代码为准”，使跟随代码的比例从 4.2% 升到 91.4%，测试通过率从 89.4% 升到 100%。如果项目正有意离开旧约定，就不要加这句。具体措辞和条件见技巧[文档和现有代码不一致时](/zh/tips/#prefer-code-when-docs-conflict)。

4. **严控 Hook 耗时。** 高频触发的编辑期 hook 只跑路径白名单或单文件语法检查；全量构建与集成测试放到 `Stop` 阶段或提交前门禁，避免因太慢而自己动手关掉保护。
5. **让策略类 hook 失败即拦截。** 官方事实（[hooks 参考](https://code.claude.com/docs/en/hooks#block-the-action-when-a-hook-fails)）：在多数事件上，hook 无法启动、超时、以 0 或 2 以外的退出码结束或输出无法解析时，Claude Code 仍会执行原动作。负责拦截必须拒绝之事的 `command`、`http` 或 `mcp_tool` hook，要设置 `"onFailure": "block"`；在支持该字段的事件上，失败按该事件的退出码 2 行为处理。PermissionRequest 是例外：启用该字段后，hook 失败会直接拒绝权限请求；仅返回退出码 2 则继续原有权限流程。需要 v2.1.295 或更高版本，`mcp_tool` hook 需要 v2.1.328 或更高版本。它对 `Stop`、`SubagentStop`、`TaskCompleted`、`TeammateIdle` 和后台（`async` 或 `asyncRewake`）hook 不起作用。[2.1.329 changelog](https://code.claude.com/docs/en/changelog) 还改了 Code Mode：PreToolUse hook 出错时，除非设置了这个字段，否则不再拒绝脚本发起的工具调用。照官方文档的方法测试：把匹配 `Bash` 的同步 `PreToolUse` 命令 hook 指向一个不存在的脚本，让 Claude 跑一个无害命令（如 `ls`），确认被拒绝。本次更新没有实际跑这个测试。格式化之类的建议性 hook 不要设置它，否则 hook 服务一不稳定就会拦住日常操作。
6. **把重复干三次以上的活抽成 `SKILL.md`。** 遵循 [Agent Skills](https://agentskills.io/) 开放结构（YAML 头部的 `name` + `description` + 正文执行步骤）。Claude Code 默认读取 `.claude/skills/<skill-name>/SKILL.md`；跨工具共用前先查清各工具当前版本的目录约定。对有副作用的 skill（部署、发布、发送），加上 `disable-model-invocation: true`，只有你输入 `/skill-name` 才会运行；`context: fork` 会在独立子 agent 上下文中跑 skill，适合重搜索类任务。
7. **跨工具共用同一台 MCP 服务器时，各写各的原生配置文件。** 服务可以只跑一份，但切勿幻想所有 CLI 自动共读同一份配置：
   - **Claude Code：** 项目 `.mcp.json`（或 `claude mcp add --scope project ...`）
   - **Codex：** `~/.codex/config.toml`（或受信任项目配置）中的 `[mcp_servers.<name>]`
   - **Cursor（若辅助使用）：** `.cursor/mcp.json`
   配完后分别在各工具自带的 MCP 状态页确认连通，密钥一律走环境变量引用，严禁明文入库。
8. **犯错当天闭环。** 每次踩坑复盘后，当天补一行规则、收紧对应 `SKILL.md` 或加一条拦截规则。

> [!NOTE] 先替换项目专属配置
> 下方 `site/`、`npm run check` 与 `ops/` 路径属于 OPC Vibe Stack。用于其他项目时，先查 README 和已有脚本再替换。本站完整测试使用 Linux CI 环境；部署示例依赖 GNU 工具和 `flock`。跳过平台测试不等于部署通过。

## 可直接复制的实用模板

### 1. 可复用 `SKILL.md` 骨架（`.claude/skills/weekly-refresh/SKILL.md`）

```markdown
---
name: weekly-refresh
description: 执行周日简报到站点的周更流程，核验原文链接与证据标签，并跑通完整静态构建门禁。
disable-model-invocation: true  # 会改内容且可能发布；仅通过 /weekly-refresh 手动触发
---

# 内容周更标准作业（SOP）

1. 过滤本周输入，只保留可复用的 OPC 实操动作、工具状态变化或安全告警。
2. 逐条打开引用的公开 URL；对社交帖中的效率数字保留「发帖人主张、未验证」限定。
3. 同步更新 `en` 与 `zh` 对应文章，保持相同 `slug` 并更新 `updated` 日期。
4. 新增周更记录，确认每条 `affectedPages` 在本版构建产物中真实存在。
5. 执行 `cd site && npm run check && npm test && npm run build`，全部零报错后才可收工。
```

### 2. 一份共用规则源 + 强制权限规则

```markdown
<!-- CLAUDE.md — AGENTS.md 仍是全工具唯一规则源 -->
@AGENTS.md

## 仅 Claude Code
对 `site/src/lib/` 下的改动使用计划模式。
```

合并到 `.claude/settings.json` — 规则控制匹配到的工具调用，不覆盖文件访问的所有方式：

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Read(./.env.*)", "Edit(./.env)", "Edit(./.env.*)"],
    "ask": ["Bash(git push *)"]
  }
}
```

### 3. 同一 MCP 服务器在不同工具中的配置骨架

下方 `@example/docs-mcp-server` 和 `DOCS_API_TOKEN` 是占位值，不是安装推荐，不能原样执行。先选择并审阅真实服务器、固定包名与版本，再按其文档替换命令、参数与令牌变量名。不需要外部数据源时，可完全跳过 MCP。

Claude Code — 项目根目录 `.mcp.json`（仅引用环境变量，严禁提交真实密钥）：

```json
{
  "mcpServers": {
    "docs-lookup": {
      "command": "npx",
      "args": ["-y", "@example/docs-mcp-server"],
      "env": {
        "DOCS_API_TOKEN": "${DOCS_API_TOKEN}"
      }
    }
  }
}
```

```toml
# OpenAI Codex — ~/.codex/config.toml（遵循 Codex 官方 TOML 表结构）
[mcp_servers.docs-lookup]
command = "npx"
args = ["-y", "@example/docs-mcp-server"]
env_vars = ["DOCS_API_TOKEN"]
```

### 4. 控制面盘点工作表

```text
单一规则源（AGENTS.md）+ CLAUDE.md import，已用 /context 确认：
硬性禁区（必须自动报错阻断）：
权限 deny/ask 规则：
Hook 触发事件 + 匹配规则（Claude Code / CLI）：
快速 Hook 校验命令（<15 秒）：
完整发版门禁命令：
项目 Skills 目录与已启用技能列表：
共用 MCP 服务器名称与信任审阅日期：
  - Claude Code 配置位置：
  - Codex config.toml 条目：
```

> [!WARNING] 把第三方 Skills 与 MCP 当成可执行代码审阅
> 外部 `SKILL.md` 附带脚本以及会抓取外网网页的 MCP 服务器，都可能引入提示词注入或任意命令执行风险。启用前务必通读源码，并对照[安全速查](/zh/articles/security-quickcheck/)做好隔离。

### 5. 把 npm 失败转换为阻断退出码的 Stop 检查

Claude Code 命令 hook **不是任意非零退出都会阻断**：支持阻断的事件使用退出码 `2`；普通退出码 `1` 且无有效 JSON 决策时通常只是非阻断错误。另一种方式是以退出码 `0` 返回事件专属 JSON 决策（例如 `PreToolUse` 使用 `hookSpecificOutput.permissionDecision: "deny"`；`Stop` 使用顶层 `decision: "block"` 和 `reason`）。详见[退出码与事件参考](https://code.claude.com/docs/en/hooks#exit-code-2-behavior-per-event)。

以下示例针对本站仓库的 POSIX 目录结构，保存为仓库根目录下的 `.claude/hooks/stop-check.cjs`（先创建目录）。要求 PATH 中有 Node/npm，且 `site/` 已安装依赖。其他项目必须替换成自己的检查命令与目录；并非每个项目都有 `npm run check`。

```javascript
// stop-check.cjs — POSIX Node/npm example for this repository layout
const { readFileSync } = require('node:fs');
const { spawnSync } = require('node:child_process');
try {
  const input = JSON.parse(readFileSync(0, 'utf8'));
  if (input.hook_event_name !== 'Stop') throw new Error('Expected a Stop event');
  if (input.stop_hook_active === true) process.exit(0);
  const root = process.env.CLAUDE_PROJECT_DIR;
  if (!root) throw new Error('CLAUDE_PROJECT_DIR is required');
  const result = spawnSync('npm', ['--prefix', 'site', 'run', 'check'], {
    cwd: root, stdio: ['ignore', 2, 2], timeout: 45000,
  });
  if (result.error || result.status !== 0) {
    console.error('Typecheck failed or could not run. Inspect the output, fix it, and rerun verification.');
    process.exit(2);
  }
} catch {
  console.error('Stop check could not validate its input or run; inspect the hook configuration.');
  process.exit(2);
}
```

子进程的 stdout 与 stderr 都转写到 hook 的 **stderr**（`stdio: ['ignore', 2, 2]`）：退出码为 `2` 时 Claude Code 只把 stderr 回传给模型，类型检查打印在 stdout 的诊断信息否则模型看不到。

把以下 `Stop` 条目合并到现有 `.claude/settings.json` 的 `hooks` 对象中，不要覆盖其他 hooks：

```json
{
  "hooks": {
    "Stop": [{
      "hooks": [{
        "type": "command",
        "command": "node",
        "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/stop-check.cjs"],
        "timeout": 60
      }]
    }]
  }
}
```

stdin 中的 `stop_hook_active` 防循环检查遵循[官方指引](https://code.claude.com/docs/en/hooks-guide#stop-hook-hits-the-block-cap)：后续停止请求会放行，避免无限循环。因此它只是反馈，**不是**所有检查已通过的证明，也不是安全权限边界。仍需独立的 CI 类型检查/测试/构建门禁与进程、文件权限。`PostToolUse` 无法撤销已经泄露的密钥；路径匹配还须覆盖 shell、MCP 等其他访问通道。依赖 hook 前请实测自己的工具/事件配置。本地回归测试只在隔离 npm 夹具中验证此包装器，未连接真实 Claude 会话。

## 完成定义

- [ ] `AGENTS.md` / `CLAUDE.md` 精炼清晰，写明了可直接执行的构建、类型检查与测试命令
- [ ] 已逐个工具确认目标指令实际加载；共用文件时优先显式 import
- [ ] 每条「绝不能发生」的底线都由权限规则、生命周期 hook 或非零退出的构建/CI 脚本兜底，而非只靠文字祈祷
- [ ] 每条敏感路径防护都分别通过 Read 工具和 `@` 引用测试过，并按路径记录结果
- [ ] 对支持 `"onFailure": "block"` 的同步拦截 hook，各触发一次可控故障，核对该事件的实际结果（例如，`PreToolUse` 的脚本缺失时，匹配的工具调用被拒绝）
- [ ] 重复性多步任务已抽成独立 `SKILL.md`，触发描述具体不撞车
- [ ] 所用的每个 agent 都通过各自原生配置文件连上共享 MCP，且 Git 仓库中零密钥残留
- [ ] 无关任务切换时主动清空上下文，避免旧指令残留污染

## 反模式

- **手写维护两份互不同步的 `AGENTS.md` 与 `CLAUDE.md`** —— 它们会漂移；用 import 让一份指向另一份。
- **把 `AGENTS.md` 当成权限防火墙** —— 自然语言只能减少误操作，不能替代文件权限与进程隔离。
- **每次保存文件都触发耗时 3 分钟的全量测试 hook** —— 卡顿会逼你亲手关掉所有校验；高频 hook 务必控制在 15 秒内。
- **塞一个包罗万象的「团队开发总纲」巨型 Skill** —— 匹配边界模糊会导致乱触发；坚持一 Skill 一具体活。
- **把 JSON 硬塞进 Codex 的 `config.toml`** —— 跨工具复用时务必转换成对应 CLI 的原生配置方言，并在工具升级后复查文档。
