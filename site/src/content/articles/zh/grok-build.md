---
title: "Grok Build"
seoTitle: "Grok Build 实战：面向买家的页面、诚实证据与主 CTA"
subtitle: "用编码代理完成一处公开页面改动：限定范围、真实证据与可验证的行动号召"
slug: grok-build
summary: "用编码代理完成一处面向用户的页面改动：限定范围、真实证据、验证 CTA，并单独完成发布。"
locale: zh
category: stack
stage: sell
tools: [grok-build]
priority: P0
status: published
evidence: documentation-backed
applicableToolsVersions: "Grok Build TUI（grok 命令）与 Grok Build 桌面应用（原 Cursor），依据 2026-11-30 的官方公告和 2026-12-06 查阅的 Grok Build 文档；具体界面请以最新线上文档为准"
published: "2026-11-06"
updated: "2026-12-07"
internalBriefing:
  - date: "2026-11-23"
    note: "Featured-tool notice: the seven-day X query and separate Chinese-language sample concerned Google Antigravity (PR #11)"
  - date: "2026-12-01"
    note: "Cursor is now Grok Build; /import-claude; Grok Build hooks fail open unless failClosed is set"
  - date: "2026-12-03"
    note: "Background: OpenAI models remain available in Grok Build"
publicSources:
  - title: "PR #11：将 Google Antigravity 列为主推工具的依据"
    url: "https://github.com/SS-Bot-Org/opc-vibe-stack/pull/11"
    kind: other
  - title: "Grok Build docs: Terminal UI getting started"
    url: "https://docs.grok.com/build/overview"
    kind: docs
  - title: "Grok Build news: Cursor is now Grok Build (2026-11-30)"
    url: "https://grok.com/news/cursor-is-now-grok-build"
    kind: docs
  - title: "Grok Build docs: Modes and commands (/import-claude)"
    url: "https://docs.grok.com/build/modes-and-commands"
    kind: docs
  - title: "Grok Build docs: AGENTS.md project rules"
    url: "https://docs.grok.com/build/features/project-rules"
    kind: docs
  - title: "Grok Build docs: Terminal UI hooks"
    url: "https://docs.grok.com/build/features/hooks"
    kind: docs
tags: [stack, sell, build, launch]
toolId: grok-build
toolAvailability: active
bestFor: "已有可运行仓库与明确检查时，完成有边界的页面或演示任务。"
poorFit: "以为开启编码会话就自动具备托管、录屏或生产环境访问能力。"
caveats: "上线环节是本站建议的分工，不是厂商能力排名；托管和录屏需分别核实。"
notice:
  text: "2026-11-22，Google Antigravity 取代 Grok Build，成为首页三款主推工具之一。针对 Google Antigravity 的不限语言 X 查询在所查的七天里每天都有结果；另行抽查的中文帖子也在讨论 Google Antigravity（见 PR #11）。本篇 Grok Build 指南继续保留。2026-12-06 根据 2026-11-30「Cursor 已成为 Grok Build 桌面应用」的公告更新了正文；当周重新核查了主推工具，未作调整。"
  relatedSlugs: [antigravity]
---

## 结论

Grok Build 是编码代理。本指南将它用于核心功能跑通之后的一处用户侧页面改动，这只是可选的工作流安排；Claude Code 或 Codex 也可以执行说明清楚的页面任务。验收实际构建、预览与 CTA 行为，托管和录屏则单独配置。

官方事实（[官方公告](https://grok.com/news/cursor-is-now-grok-build)，2026-11-30）：Cursor 现已成为 Grok Build 桌面应用，Grok Build TUI 是配套的终端产品，底层运行 Cursor 的 agent harness，并支持第三方模型。公告称 IDE、agent 会话和第三方模型的使用方式不变。从 12 月 7 日起，在 Slack、GitHub、Linear、Jira 等应用里改为 `@Build`，不再用 `@Cursor`；调用 `agent` 的命令行和 API 自动化照常可用。公告还列出 Apps 功能，可把做好的应用部署为托管应用并通过 URL 分享；本站未测试，本指南仍让人来掌握生产部署、凭证和回滚。

CTA 指主要行动入口，即让用户开始目标任务的按钮或链接。

## 第一次实践：改进一个已有页面

[官方入门文档](https://docs.grok.com/build/overview)介绍的是在项目目录运行 `grok` 的 Grok Build TUI。本站把它安排在上线环节，是一种**编辑性分工建议**，不代表它自带托管、视频导出，也不是它优于其他代理的比较结论。

1. 按官方指引安装，打开目标项目目录后运行 `grok`，通过文档所述方式登录。
2. 提供一个已有页面、主 CTA 的目标地址和项目构建命令。让它先提出明确价值主张的方案，不修改后端、登录、依赖或部署。
3. 确认一处小范围文案或布局改动后，执行构建，并用项目已有命令打开本地预览。
4. 在新浏览器会话中点击 CTA，完成目标操作；分别在桌面与 390px 宽度检查成功状态，以及一个失败或空状态。

**保留产物：** 已审阅的 diff、预览地址、简短的通过/失败记录。若账号暂不能使用该 CLI，可以把同一任务单交给现有仓库代理。托管与录屏需要另行确认工具；聊天回答或本地预览不等于产品已经部署。

> [!FLOW] 规格到公开转化的上线闭环
> 1. **锁定卖点与禁区** — 写清单一目标买家、核心痛点、演示路径与宣传红线。
> 2. **构建公开路径** — 快速迭代落地页信息层级、交互预览与引导路径。
> 3. **剔除注水话术** — 删掉一切编造的用户数、假徽章与未验证提速倍数。
> 4. **冷访客真机冒烟** — 在手机与桌面端走通「首页 → 演示 → 主 CTA → 404 恢复」。

## 从 Cursor 或 Claude Code 迁过来

以下均为 Grok Build TUI 文档中的官方事实，2026-12-06 查阅；本站未实际做过迁移。

- **设置与会话。** [`/import-claude`](https://docs.grok.com/build/modes-and-commands) 会打开 Claude 设置导入；公告称会一并带过来权限、环境变量、MCP 服务器和 hooks。`/resume-claude` 和 `/resume-codex` 可接着运行之前的 Claude Code 或 Codex 会话。
- **规则。** 从仓库根目录到工作目录的每一级，Grok 会读取 `AGENTS.md`、`CLAUDE.md` 和 `CLAUDE.local.md`，以及 `.grok/rules/*.md`。它不加载 Cursor 的 `.mdc` 规则文件；`.cursor/rules/` 或 `.claude/rules/` 下的普通 `.md` 文件会在每个会话中加载，其中的 `globs` 不会生效。用 [`grok inspect`](/zh/tips/#grok-inspect-rules) 列出实际加载了什么（[项目规则](https://docs.grok.com/build/features/project-rules)）。
- **Hooks。** Grok 也会运行 `.claude/settings.json` 和 `.cursor/hooks.json` 中的 hooks。退出码 2 表示拒绝，但超时、崩溃或无法读取的输出会让工具调用照常执行，除非 hook 设置了 `"failClosed": true`（在 Claude 设置文件里写作 `"onFailure": "block"`）。PreToolUse 默认超时 5 秒，项目级 hook 要在你信任该目录后才会运行（[hooks 文档](https://docs.grok.com/build/features/hooks)；见[失败即拒绝 Tip](/zh/tips/#grok-build-hooks-fail-closed)）。

**在专用的可信临时项目里验证迁移后的拦截 hook。** 使用[测试配置](/zh/tips/#grok-build-hooks-fail-closed)，让工具尝试一条能匹配的无副作用 Bash 命令，例如 `printf guard-check`。第一次按示例保留处理器的退出码 2，预期它主动拒绝调用。第二次仅将处理器命令改成 `sh -c 'exit 1'` 来模拟故障，重新加载配置，再尝试同一条命令。两次都要查看工具结果，确认调用被拒绝且命令没有产生输出。若第二次打印出 `guard-check`，说明故障时仍会放行。验证结束后移除测试配置。

## 工具栈接力：仓库深度 vs 上线速度

<figure class="article-figure article-figure--overview">
  <div class="theme-diagram" role="img" aria-label="从构建到用户的交接图">
    <img class="theme-diagram__light" src="/illustrations/grok-build/overview.zh.light.svg" alt="" data-decorative="true" width="420" height="570" loading="lazy" decoding="async" />
    <img class="theme-diagram__dark" src="/illustrations/grok-build/overview.zh.dark.svg" alt="" data-decorative="true" width="420" height="570" loading="lazy" decoding="async" />
  </div>
  <figcaption><strong>从构建到用户的交接图</strong> 从已验证的产品切片交接到真实的公开价值主张，再以陌生访客身份测试演示、主要行动与错误恢复。凭证、部署与回滚仍由人掌握。</figcaption>
</figure>

独立开发者最常见的两种卡壳：要么在后端抽象里无限内卷，要么发了一个话术浮夸却跑不通的壳子。把两类工作按工具分工切开：

| 工作层 | 主责角色 | 交接产物 |
|---|---|---|
| 核心业务逻辑、数据 schema、hooks 与回归测试 | [Claude Code](/zh/articles/claude-code/) / [Codex](/zh/articles/codex/) | 全绿的 `npm run build` + 明确的路由/接口契约 |
| 公开落地页动线、卖点拆解与演示切片 | **Grok Build** 或已有仓库代理 | 已审阅的页面 diff 与本地 CTA 检查；部署单独完成 |
| ≤90 秒产品演示脚本与上线前核查 | 人工 + 单独选定的录屏工具 + [上线与演示清单](/zh/articles/ship-demo-checklist/) | 真实录屏/动线 + 移动端冒烟记录 |
| 生产密钥、TLS/CDN 缓存策略与原子发版 | **人类创始人** | 源站与 Cloudflare 探针全绿 + 可一键回滚版本 |

## 前置条件

- 能访问当前 Grok Build 官方文档，以及 TUI 或桌面应用
- 一份写清边界的上线说明，以及访客能真正点开体验的产品切片（或预发环境）
- 演示/预发环境与真实客户生产数据已彻底隔离

## 步骤

1. **开跑前先核对最新的 [Grok Build 线上文档](https://docs.grok.com/build/overview)**——构建工具形态演进快，以官方文档记录的工作流为准，不盲信二手社交帖。
2. **投喂高密度上线说明**（目标买家、现状痛点、一句话卖点、60 秒演示主路径、唯一主 CTA、明确非目标）。
3. **强制执行「诚实话术过滤」。** 检查生成文案是否含无依据的「10,000+ 团队信赖」「提速 10 倍」或未获授权的合规徽章——凡是无法当场演示或给出真实出处的数字一律删掉。
4. **首屏只留一个毫不含糊的主动作**（立即试用演示、复制安装命令、加入候补或直接购买），不要在首屏摆五个平级按钮。
5. **亲自做冷访客真机冒烟**：覆盖桌面端与窄屏手机（`≤390px`），并顺手测一条异常恢复路径（如 `404` 页或空搜索结果）。

## 可直接复制的起步模板

### Grok Build 上线与演示任务单

```text
目标受众：用 AI 编码 agent 独立做 SaaS 或开发工具的一人公司创始人。
现状痛点：X 帖子与厂商文档太碎，不知道调研、写码护栏和销售上线该怎么分工。
一句话卖点：提供经过验证门核查的可执行清单与 Playbook，帮一人公司跑通调研→构建→销售。
快乐路径演示（<= 90 秒）：打开 /zh/ -> 查看三工具分工表 -> 进入 48 小时 MVP Playbook -> 勾选核对清单。
唯一主 CTA：「从 48 小时 MVP Playbook 开始」 -> /zh/articles/48h-mvp-agent-stack/
允许展示的证据：开源仓库回归测试、真实厂商文档链接、明确的证据等级徽章。
硬性红线：严禁编造用户量、严禁假客户评价、严禁未验证的效率倍数、严禁在前端暴露任何密钥。
```

### 落地页诚实话术过滤器（上线前必改）

| Agent 默认容易生成的浮夸文案 | 为什么会毁掉信任 | 一人公司诚实改写法 |
|---|---|---|
| 「全球 5,000+ 独立开发者信赖」 | 捏造社会证明，内行一眼识破 | 「专为一人公司打磨；可直接查阅开源仓库与实操清单」 |
| 「零 Bug、10 倍速交付你的 MVP」 | 未验证倍数 + 不可能兑现的承诺 | 「按 48 小时时限切分任务，每一步由仓库验证命令卡点」 |
| 「开箱即满足 SOC2 / FCC 合规」 | 高危合规越界声明 | 「附上线前自行核实清单（仅作工程自查，非法律认证）」 |

> [!TIP] 公开发布前的「10 秒同行测试」
> 把预发链接直接发给一位同行朋友，不要附任何语音解释。只问两个问题：*「这是做给谁用的？」* 以及 *「点主按钮会发生什么？」* 只要任一回答犹豫超过 10 秒，先改标题与主 CTA 再公开发布。

## 完成定义

- [ ] 已对照最新 Grok Build 官方文档确认当前工作流
- [ ] 首屏用大白话讲清受众、痛点、核心供给与唯一主 CTA
- [ ] 页面上的每一组数字、徽章与效果描述都可当场核验，零虚构指标
- [ ] 主 CTA、演示主路径、主题/语言切换与 `404` 恢复页在手机窄屏（`≤390px`）可顺畅操作
- [ ] 检查构建后的客户端资源与浏览器请求是否含意外秘密/私有地址，并记录检查范围（不宣称已证明绝无泄露）

## 反模式

- **把「构建变绿」等同于「可以开卖」** —— 没有旁白时，陌生访客依然需要清晰的卖点、演示与购买/开始入口（见[上线与演示清单](/zh/articles/ship-demo-checklist/)）。
- **放任占位假评价或虚构增长数字上线** —— 对技术型买家而言，一条假数据足以让整站信誉归零。
- **在复杂仓库里只靠口头提示词跑到底** —— 涉及严格代码不变量与禁改目录时，应配置并实测所选工具的权限、沙箱、hooks 与独立 CI 门禁。
