# DeepSeek Harness (DSH) 架构拆解

> 来源：官方页面 deepseek.com/harness + GitHub README（一手）｜量子位报道（生态侧）
> 拆解日期：2026-08-22 ｜ 状态：开发者预览（MIT，会有破坏性变更）｜ ~184k stars

## 一句话定位

**不是成品 Agent 应用，是插件化 Agent 框架**。核心公式：`Agent = Model + Harness`——模型是灵魂，Harness 是让 Agent 理解环境、用工具、持续工作的骨架。

## 两层架构（核心可抄点）

| 层 | 是什么 | 类比 |
|---|---|---|
| Cordis 内核 | 只管插件加载/卸载/依赖，**不带任何 Agent 能力** | 操作系统的进程管理器 |
| 插件层 | 模型、工具、技能、会话、沙箱、存储、循环、调度、UI **全部是插件** | 一切应用 |

**架构启示（给企业方案直接用）：**
1. **模型适配器是插件** → 换模型不动骨架 = 不被供应商锁死。企业最怕的"押错模型"问题被架构层面消解
2. **配置层组合** → 不改源码就能替换/扩展任何能力，交付时按客户需求组装插件集即可
3. **可追溯运行** → 所有模型可见内容（系统提示词、思维链、工具调用与结果、子Agent调度）写入**仅追加日志**，支持 Trajectory 视图查看/恢复/分叉/回放 → 直接回应企业审计与合规需求，AI不再是黑箱
4. 底层设计有论文背书：《A Programming Paradigm for Spatiotemporal Composability》

## 四种运行模式 = 四套插件组合 preset

| 模式 | 定位 | 要点 |
|---|---|---|
| 标准 | 完整编码 Agent | 文件编辑、Shell、检索、Skills、计划、子代理、工作流 |
| PTC | 标准能力之上 | 用 Code Mode SDK 让模型以一个 TypeScript 程序组合多步操作 |
| 极简 | 基准测试 | 仅 bash + str_replace_editor 双工具，最小化环境 |
| 创造 | 做插件的人用 | 可检查运行时、内存中试验插件、创作自定义 Agent preset |

## 安装与运行

- 快速体验（需 Node.js）：`npx @deepseek-ai/dsh web` → 默认 `http://127.0.0.1:3080` 自动开浏览器
- 源码：`git clone https://github.com/deepseek-ai/deepseek-harness` → `pnpm install && pnpm run build && pnpm dsh web`
- Windows：README 未明说原生支持（仅要求 Node.js）——待实测
- 仓库同时有 `.claude/`+CLAUDE.md 和 `.agents/`+AGENTS.md → 兼容多家 coding agent 配置规范

## 插件生态（2026-08 爆发期）

`dsh-plugin` topic 仓库 700+，精选目录：awesome-deepseek-harness、awesome-DSH-plugin。代表性插件：

| 插件 | 干什么 | 架构意义 |
|---|---|---|
| dsh-agent-teams | 会话内拉多Agent团队（拆任务/设依赖/互发消息） | 多Agent编排插件化的样本 |
| dsh-memory-evolve | 跨会话长期记忆+Git分支感知+Skill演化 | 记忆做成可插拔能力而非内置 |
| dsh-plugin-claude-bridge | 搬 Claude Code 的 Skills/CLAUDE.md/记忆进 DSH | 生态迁移成本被社区解决 |
| dsh-claude-move | 连历史会话整体迁 | 同上，更彻底 |
| ModLens | 外挂视觉模型，粘图先转结构化证据再推理 | "模型短板用外挂补"的典型模式 |
| context-vista | 看上下文 Token 被谁吃了 | 可观测性 |
| dsh-undo / dsh-record-replay | 回滚上下文 / 操作复现 | 安全网与自动化 |

生态侧也有噪声：电子宠物、18款小游戏、2005中文风广告——插件化开放生态的必然代价（自由度 vs 产品化收敛）。

## 批评/短板（面试和方案里要能说出来）

- 处理简单任务偏慢（有用户反馈同类任务 Claude 1 分钟、Grok 30 秒，DSH 明显更久）
- 偏技术人主导，体验不够产品化；developer preview 阶段有破坏性变更
- 插件质量参差，企业落地需要自建插件准入/审计层——**这本身就是架构师的机会**

## 与我手上东西的关系

- MyAgents + Claude 生态用得深（技能/记忆/MCP都在），**现阶段不迁移**，DSH 作观察对象
- 学习价值排序：① 一切皆插件的分层思想 ② 可追溯运行（审计合规）③ 模型可替换（防锁定）——这三点都是给企业讲方案时的现成论据
- 待办：实测 Windows 下 `npx @deepseek-ai/dsh web`；读 docs/architecture.md 补插件 API 细节
