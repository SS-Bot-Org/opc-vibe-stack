---
title: "Codex"
seoTitle: "Codex 实战：从任务规格到可验证的代码改动"
subtitle: "规格驱动的编码 agent 与 CLI，适合边界清晰的单切片与可验证 diff"
slug: codex
summary: "OpenAI 面向规格驱动任务的编码 agent 与 CLI，擅长边界清晰的单切片执行、批处理修改与干净 diff。"
locale: zh
category: stack
stage: build
tools: [codex]
priority: P0
status: published
evidence: documentation-backed
applicableToolsVersions: "OpenAI Codex CLI/agent；默认模型与网页搜索说明已于 2026-11-22 对照 Codex CLI 0.171.0（2026-11-19 PT）及网页搜索文档核对；审批相关说明已于 2026-12-06 对照 Codex CLI 0.174.0（2026-12-03 PT）及 approvals & security 文档核对；默认模型、已删除命令和审批审查者相关说明已于 2026-12-13 对照 Codex CLI 0.175.0（2026-12-08 PT）、0.176.0（2026-12-10 PT）和 0.177.3（2026-12-11 PT）核对。具体参数与 config.toml 键名请以官方文档为准"
published: "2026-11-06"
updated: "2026-12-17"
internalBriefing:
  - date: "2026-11-18"
    note: "Codex web search defaults to cached results"
  - date: "2026-11-20"
    note: "Codex CLI 0.171.0 changes the default model"
  - date: "2026-11-28"
    note: "project_doc_max_bytes defaults to 32 KiB"
  - date: "2026-12-04"
    note: "Codex CLI 0.174.0: codex exec honors configured approvals"
  - date: "2026-12-05"
    note: "approval_policy untrusted is retired; use a project trust_level"
  - date: "2026-12-09"
    note: "Codex CLI 0.175.0: codex exec --cloud; codex cloud and codex apply removed; -c deprecated"
  - date: "2026-12-12"
    note: "GPT-6.3 Astra is the Codex default (0.177.3); OpenAI prompting guidance and Codex system-prompt excerpts"
publicSources:
  - title: "OpenAI Codex documentation"
    url: "https://developers.openai.com/codex"
    kind: docs
  - title: "Codex configuration reference (config.toml & mcp_servers)"
    url: "https://developers.openai.com/codex/config-reference"
    kind: docs
  - title: "Codex CLI setup"
    url: "https://learn.chatgpt.com/docs/codex/cli"
    kind: docs
  - title: "Codex CLI 0.171.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.171.0"
    kind: docs
  - title: "Codex CLI 0.175.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.175.0"
    kind: docs
  - title: "Codex CLI 0.176.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.176.0"
    kind: docs
  - title: "Codex CLI 0.177.3 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.177.3"
    kind: docs
  - title: "Using GPT-6.3 (OpenAI API docs)"
    url: "https://developers.openai.com/api/docs/guides/latest-model"
    kind: docs
  - title: "Web search (Codex CLI and local search modes)"
    url: "https://learn.chatgpt.com/docs/web-search"
    kind: docs
  - title: "Custom instructions with AGENTS.md (Codex)"
    url: "https://developers.openai.com/codex/guides/agents-md"
    kind: docs
  - title: "Agent approvals & security (Codex)"
    url: "https://developers.openai.com/codex/agent-approvals-security"
    kind: docs
  - title: "Codex CLI 0.174.0 release notes"
    url: "https://github.com/openai/codex/releases/tag/rust-v0.174.0"
    kind: docs
tags: [stack, build, cli, workflow]
toolId: codex
toolAvailability: active
bestFor: "规格驱动的编码任务、可批处理的编辑、以 CLI 为中心的流程。"
poorFit: "没有验收测试的模糊点子；跳过对安全敏感 diff 的人工审阅。"
caveats: "产品界面会演进；升级后请固定文档链接并复查命令。"
---

## 结论

当你手里已经有书面任务边界——输入输出、允许触碰的文件、验收条件与验证命令——希望编码 agent 干脆利落地交出一份可审阅的聚焦 diff 时，优先使用 **Codex**。

## 第一次实践：交付一个能明确验收的任务

**准备：** 已有仓库、一个可复现的问题，以及能区分成功与失败的检查。这个练习不需要多个 agent，也不需要先配置 MCP。

1. 按[官方 Codex CLI 指引](https://learn.chatgpt.com/docs/codex/cli)完成设置，或在桌面应用中选择此仓库。使用 CLI 时，安装登录后在仓库目录运行 `codex`。
2. 先让 Codex 找出项目说明、相关文件和已有测试，暂不修改；确认它打开的是目标仓库。
3. 提供下方四字段任务单，先记录失败行为。例如搜索泄露草稿时，新增“结果不能包含草稿”的回归检查。
4. 审阅 diff，重新执行同一检查；再用原始输入和一个空输入或非法输入各测一次，记录预期与实际结果。

**验收条件：** 原始问题通过验证、无关行为保持正常、改动路径符合任务单。若必须修改依赖、数据结构或权限，先重新确认范围。并行任务使用独立分支或 worktree；“适合并行”不代表让两个 agent 同时修改同一份工作区。

> [!FLOW] 规格到 Diff 的执行闭环
> 1. **写清任务单** — 锁定目标行为、允许修改的文件列表与验证命令。
> 2. **单切片执行** — 在干净 Git 工作区上每次只跑一个有边界的任务。
> 3. **验证门卡点** — 本地测试、类型检查与构建校验必须全绿通过。
> 4. **人工审敏感行** — 合并前逐行核查 lockfile、鉴权、schema 与部署脚本。

## 并行切片 vs 串行人工门禁

<figure class="article-figure article-figure--overview">
  <div class="theme-diagram" role="img" aria-label="任务边界分工图">
    <img class="theme-diagram__light" src="/illustrations/codex/overview.zh.light.svg" alt="" data-decorative="true" width="420" height="586" loading="lazy" decoding="async" />
    <img class="theme-diagram__dark" src="/illustrations/codex/overview.zh.dark.svg" alt="" data-decorative="true" width="420" height="586" loading="lazy" decoding="async" />
  </div>
  <figcaption><strong>任务边界分工图</strong> 独立缺陷修复和内容切片，只有在文件不重叠时才适合并行；共享数据结构与依赖变更应串行进行。无论哪条路径，都要验证结果并审阅敏感改动。</figcaption>
</figure>

独立切片只有在文件归属和验收检查都清楚时才适合并行。共享文件仍需要协调；并行并不会自动加快进度。

| 切片类型 | 推荐执行方式 | 原因 |
|---|---|---|
| 单一模块内的缺陷修复 + 回归测试 | **可安全并行** | 文件边界闭合，测试红绿信号明确 |
| 双语文章同步补全或独立新文草稿 | **可安全并行** | 内容路径互不重叠，由 `npm run validate` 自动兜底 |
| 共享数据契约（`content-schema.mjs`）或路由辅助函数 | **必须串行** | 牵一发动全身，下游页面全部依赖同一契约 |
| 依赖升级（`package.json` / `package-lock.json`） | **串行 + 人工门禁** | lockfile 极易冲突，且涉及供应链安全 |
| 登录鉴权、计费、SSH 或部署脚本（`ops/`） | **串行 + 逐行精审** | 爆炸半径高，绝不允许无人值守合并 |

## 前置条件

- 已按 OpenAI 官方文档安装并登录当前版本的 Codex CLI 或编码 agent 界面
- 仓库根目录（或子工程目录）配有 `AGENTS.md`，写明构建、测试与代码风格约定
- 有一条回归失败时会返回非零退出码的验证命令

## 步骤

1. **对照官方文档核实 CLI 与 `config.toml`。** Codex 的命令参数与沙箱审批模式迭代很快；升级后先核对 [Codex 配置参考文档](https://developers.openai.com/codex/config-reference) 中的权限模式与 `[mcp_servers.*]` 语法。
2. **让 `AGENTS.md` 写满操作事实，而非空洞口号。** 把工作目录、Node 版本、验证命令与禁止触碰的目录放在最顶部。官方事实（[Custom instructions with AGENTS.md](https://developers.openai.com/codex/guides/agents-md)，2026-11-29 查阅）：Codex 单独加载全局指令。从仓库根目录到工作目录，每层最多选一份项目文件（依次检查 `AGENTS.override.md`、`AGENTS.md` 和配置的回退文件名）。在已加载的文件中，更深层的指令优先。只有这些项目文件共享 `project_doc_max_bytes` 默认的 32 KiB 额度。若根文件耗尽额度，后续子目录文件就会被跳过。可精简当前路径上的文件，或在 `~/.codex/config.toml` 中提高上限。按子目录拆分可限定子项目规则的适用范围。[Codex 实现](https://github.com/openai/codex/blob/rust-v0.171.0/codex-rs/core/src/agents_md_manager.rs#L126-L139)
3. **每次投喂「四要素任务单」**（目标、范围内文件、范围外禁区、验证命令）。如果连验收怎么测都还没想好，先退回[先写规格，再让 agent 改代码](/zh/articles/spec-first-agent-loop/)。官方建议（[Using GPT-6.3](https://developers.openai.com/api/docs/guides/latest-model)，2026-12-13 查阅）：从现有提示词出发，把关于格式、代码风格和前端设计的宽泛指令一条一条删掉，每删一条都在同样的任务上比较；只有在需要调整某个具体行为时，才加入 Codex 系统提示词的节选。对于无人监督的运行，指南要求写清怎么验证结果。见[任务完成 Tip](/zh/tips/#codex-task-completion-prompt)。
4. **一会话只干一件事。** 切换到无关问题前先清空上下文或重开会话，避免上一次的文件假设污染新 diff。
5. **提交前跑 `git diff --stat` 并精读敏感改动**——重点看依赖项、环境变量处理与构建门禁脚本。

### 升级之后：复查你依赖的默认值

- **默认模型。** 官方事实（[Codex CLI 0.177.3 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.177.3)，2026-12-11 PT 发布）：GPT-6.3 Astra 现在是内置模型目录中的默认模型，并可在 Amazon Bedrock 和 Google Vertex AI 上使用；这两个平台会隐藏不支持的 Persistent reasoning 选项（Vertex AI 上还会隐藏 Fast 模式）。上一次变化（[0.171.0](https://github.com/openai/codex/releases/tag/rust-v0.171.0)，2026-11-19 PT）把 GPT-6.2 Sol 设为目录中的默认选项。编辑建议：升级后先确认新会话用的是哪个模型，再跑一遍验证命令和一个有代表性的任务，然后再沿用按旧默认模型调好的提示词或预算预期。你自己应用里的 API 调用要迁到 GPT-6.3 时，见[迁移 Tip](/zh/tips/#codex-migrate-gpt-6-3)。本站没有对比过这些模型。
- **网页搜索模式。** 官方事实（[网页搜索文档](https://learn.chatgpt.com/docs/web-search)）：本地 Codex 默认使用缓存搜索，结果来自 OpenAI 维护的索引，而不是实时抓取网页。这能降低提示注入风险，但不能消除。`codex --search` 只在本次运行中实时抓取；在 `config.toml` 里写 `web_search = "live"` 会把实时搜索设为默认，`"disabled"` 则关闭该工具。以完全访问权限运行时，搜索默认就是实时的。网页搜索是托管工具，不受沙箱网络代理和域名白名单限制。
- **审批策略。** 官方事实（[Agent approvals & security](https://developers.openai.com/codex/agent-approvals-security)，2026-12-06 查阅）：Codex 已不再支持 `approval_policy = "untrusted"`，这个已退役的设置可能导致 Codex 无法启动。请把它从用户级和项目级配置、profile、启动脚本和托管默认值中删掉。若要使用项目推导的审批策略，省略显式的 `approval_policy`，并在用户级 `~/.codex/config.toml` 的 `[projects."/path/to/project"]` 下设置 `trust_level = "untrusted"`。这会禁用项目本地配置。已被执行策略规则放行的命令可以直接运行，其他命令需要确认。显式设置 `approval_policy = "on-request"` 会覆盖项目推导的策略。若只想只读规划，文档给出的是 `codex --sandbox read-only --ask-for-approval on-request`，此时沙箱允许的命令仍可不经确认运行。见 [trust_level Tip](/zh/tips/#codex-trust-level-untrusted)。官方事实（[Codex CLI 0.176.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.176.0)，2026-12-10 PT 发布，以及同一份审批文档）：审批请求现在默认直接交给你（`approvals_reviewer = "user"`）。在 `config.toml` 里设置 `approvals_reviewer = "auto_review"` 后，`on-request` 或 granular 策略下符合条件的请求会先交给一个审查 agent；它不改变沙箱，会额外消耗模型调用；审查失败或超时时，操作都不会执行。
- **脚本化运行。** 官方事实（[Codex CLI 0.174.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.174.0)，2026-12-03 PT 发布）：`codex exec` 在新会话中会遵守已配置的审批策略，恢复或 fork 会话时沿用已保存的策略，并会拒绝需要交互确认的请求。官方事实（[Codex CLI 0.175.0 发布说明](https://github.com/openai/codex/releases/tag/rust-v0.175.0)，2026-12-08 PT 发布）：旧的 `codex cloud` 和 `codex apply` 命令已删除；用 `codex exec --cloud` 运行 Cloud 任务，用 `codex exec --cloud resume <thread-uuid>` 续跑已有线程。默认输出为普通文本。脚本需要解析事件时，运行 `codex exec --cloud --json "Run the test suite"`，按 [JSONL 格式](https://github.com/openai/codex/blob/rust-v0.175.0/codex-rs/exec/src/cli.rs#L85-L92) 逐行读取 JSON 对象。同一版本还弃用了 `-c` / `--config`，只接受旧版配置键；其他设置请改用专门的参数或 `config.toml`。编辑建议：升级前先在脚本和 CI 里搜索 `codex cloud`、`codex apply` 和 `-c`，再重跑一个脚本化任务；以前能通过的步骤现在可能会被拒绝或报错。本站未做过这项检查。
- 编辑建议：只在任务依赖索引建立之后才发布的页面（比如昨天的发布说明）时开启实时搜索，并把每条结果都当作不可信输入。做依赖升级时，优先看厂商的 changelog 或发布页，而不是搜索摘要。

> [!NOTE] 先替换项目专属配置
> 下方 `site/`、`npm run check` 与 `ops/` 路径属于 OPC Vibe Stack。用于其他项目时，先查 README 和已有脚本再替换。本站完整测试使用 Linux CI 环境；部署示例依赖 GNU 工具和 `flock`。跳过平台测试不等于部署通过。

## 可直接复制的起步模板

### Codex 聚焦任务单（空白模板 + 填好实例）

```text
# 空白模板
目标：
范围内文件：
范围外 / 绝对不做：
验证命令：

# 一人公司真实填写示例
目标：拦截更新日志（changelog）中 affectedPages 指向草稿状态译文的发布包。
范围内文件：site/scripts/validate-output.mjs、site/tests/content.test.mjs。
范围外 / 绝对不做：不修改已发布文章、不改 astro.config.mjs、不改动 package.json 依赖。
验证命令：cd site && npm run check && npm test && npm run build
```

### 高信噪比 `AGENTS.md` 命令头示例

```markdown
# Repository Guidelines

## 常用命令（在 `site/` 目录执行，要求 Node >= 22.23.4）
- `npm run validate` — 快速校验内容清单、工具卡完整性与双语状态
- `npm run check`    — Astro 与 TypeScript 严格类型检查
- `npm test`         — 运行回归测试套件（`tests/*.test.mjs`）
- `npm run build`    — 完整预检 + 静态构建 + 产物内部链接与锚点校验

## 硬约束
- 英文（`en`）与中文（`zh`）译文必须保持完全一致的稳定 slug
- 严禁编造公开来源 URL，严禁提交 `.env` 或构建产物 `dist/`
- 核心阅读与导航路径必须在无 JavaScript 时依然可用
```

> [!IMPORTANT] Lockfile 与 MCP 配置永远由人拍板
> 在 Codex 中接入共享 MCP 服务器时，请按 TOML 语法写入 `~/.codex/config.toml`（或受信任项目配置）的 `[mcp_servers.<name>]` 段——不要直接把其他编辑器的 JSON 粘进去，也绝不要把 API 令牌提交进仓库。详见[规则文件 + hooks](/zh/articles/rules-hooks/)。

## 完成定义

- [ ] 任务单明确列出了范围内文件、非目标与可运行的验证命令
- [ ] Codex 跑完后，`npm run check`、`npm test` 与 `npm run build`（或项目等价门禁）退出码均为 `0`
- [ ] 已审阅已跟踪与未跟踪路径，只暂存预期文件，排除秘密与生成产物，同时保留用户原有工作
- [ ] 凡涉及依赖、schema、鉴权或部署脚本的变更，均已由你本人逐行审完

## 反模式

- **一次会话塞进三个毫不相关的需求** —— 一旦某处单测挂掉，agent 会把三处逻辑搅在一起胡改；务必按原子提交拆分。
- **看都不看就放行 `package-lock.json` 改动** —— agent 有时会为了消掉一个类型报错擅自装新包；非必要依赖一律驳回。
- **照抄社交帖里的过期 CLI 参数** —— 升级后先跑 `codex --help` 或查官方文档，别盲信半年前的截图。
