# pstack for Codex 中文指南

[English](README.md) · [技能目录](plugins/pstack/README.md) · [运行规则](plugins/pstack/CODEX.md)

这个 Fork 在 [ScriptedAlchemy 的 Codex 移植版](https://github.com/ScriptedAlchemy/pstack-codex)上改进了任务分派、模型选择和验证流程。保留 Lauren Tan 的 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 0.15.36 基线。插件共有 61 个技能，其中 37 个工作命令、24 个工程原则，主入口提供 23 个工作流程。

## 从 GitHub 安装

使用支持 `codex plugin` 的 Codex，在终端运行以下两条命令。

```sh
codex plugin marketplace add CapSOSkw/pstack-codex
codex plugin add pstack@capsoskw-pstack
```

安装后新建任务，输入 `$pstack:poteto-mode` 和你的需求，或用 `$pstack:next` 获取下一步建议。GitHub 安装和本地安装任选一种。

## 从本地安装

需要支持 `codex plugin` 的 Codex。仓库的安装脚本还需要 Python 3.11 或更高版本。在本仓库根目录运行以下命令。

```sh
./scripts/install.sh
codex plugin list --json
```

确认已安装 `pstack@capsoskw-pstack`，然后新建任务。在技能选择器中查找 `pstack:poteto-mode`。CLI 和桌面端可能使用不同的配置目录，需要分别确认。若只看到旧版，请检查市场来源和插件版本。同一个会话只启用一个提供 `pstack:` 的插件，避免命令重名。

如果 Python 没有被自动识别，可以用 `PSTACK_PYTHON=/实际路径/python3.11 ./scripts/install.sh` 指定解释器。安装不会修改项目的 AGENTS.md，也不会自动创建自定义代理或定时任务。

## 第一次使用

新任务中输入下面这段话。可以用技能选择器插入命令，余下内容照常用中文描述。

```text
$pstack:poteto-mode 只读解释这个仓库里模型配置如何生效，给我关键文件和调用顺序。
```

| 目的 | 示例 |
| --- | --- |
| 修复问题 | `$pstack:poteto-mode 先复现重复保存，再做最小修复并验证。只改本地，不提交。` |
| 先看方案 | `$pstack:architect 比较两个缓存方案，只给建议和验证计划。` |
| 独立评审 | `$pstack:interrogate 只审查当前变更，附复现证据，不改代码。` |
| 分工调查 | `$pstack:swarm 分别检查加载、取消和恢复流程，最多并行 3 个，只读。` |
| 比较实现 | `$pstack:arena 在隔离目录里比较两种解析方式，先报告结果。` |
| 了解代码 | `$pstack:how 解释请求从入口到存储的路径。` |
| 追溯决策 | `$pstack:why 根据提交和讨论说明为什么要保留这段兼容逻辑。` |
| 下一步建议 | `$pstack:next` 或 `$pstack:next 只看验证缺口` |
| 选择技能 | `$pstack:poteto-help 这个问题适合哪个流程？` |

一般问答和范围明确的小修改由主代理直接完成。计划或审查请求默认保持只读。普通开发默认完成到本地修改与验证。提交、改写历史、推送、创建 PR、合并和发布按任务授权分别执行。申请创建 PR 包含发布该分支所需的步骤，不包含合并。暂停时保留工作现场，恢复前先核对版本、在途任务和资源占用情况。

## 获取下一步建议

在技能选择器中搜索 `next`，选择 [`$pstack:next`](plugins/pstack/skills/next/SKILL.md)。可以直接发送，也可以附上关注范围。

```text
$pstack:next 只考虑当前分支的播放修复，暂不提交
```

它会结合当前对话和必要的本地证据，推荐一件最值得做的事，说明理由，并在回复里给出一条可复制的提示词。比如编译已通过但缺少首帧证据时，它可能建议在允许的模拟器上验证播放。任务已完成时，不会为了给建议而追加工作。

这个命令只在手动调用时运行，不执行建议，不修改输入框。如需先回顾同项目的过往会话，可以单独使用 `$pstack:recall`。

## 配置模型

安装后直接使用同一套子代理规则。输入 `$pstack:setup-pstack 只预览当前岗位分配，不写入` 可查看实际配置和已有覆盖项。

| 子代理任务 | 默认模型 | 推理强度 |
| --- | --- | --- |
| 代码探索、历史调查 | `gpt-6.2-sol` | `high` |
| 性能优化、代码重构、架构设计 | `gpt-6.3-astra` | `xhigh` |
| 其他任务，包括功能开发、Bug 修复、解释、综合分析、审查和验证 | `gpt-6.3-astra` | `high` |

主会话保持原模型和推理强度。并行任务按每个子任务的实际职责分配。默认两人评审、两个候选方案，仅在需要时启动。同一模型的独立评审不能算作跨模型验证。若宿主不允许指定模型或不支持目标组合，必须说明限制。用户要求精确匹配时，无法匹配的岗位会标为阻塞。

个人配置文件位于 Codex 主目录的 `pstack-models.md`，默认是 `~/.codex/pstack-models.md`。旧档位注释不再生效。明确指定的岗位设置仍优先于内置规则，可以要求「清除 feature 和 refactoring 的旧设置，恢复默认」。详见[岗位配置表](plugins/pstack/docs/model-defaults.json)和[模型选择规则](plugins/pstack/docs/model-routing.md)。

## 怎样判断验证是否足够

| 级别 | 典型变更 | 需要看到的证据 |
| --- | --- | --- |
| L0 | 无运行影响的文案和配置 | 内容、链接、格式或解析检查 |
| L1 | 行为不变的局部调整 | 相关单元测试和回归检查 |
| L2 | Bug 或可见行为变化 | 目标测试、至少一个实际场景，修复前后采用相同复现步骤 |
| L3 | 核心逻辑或跨模块修改 | 至少两个实际场景，含失败路径或回归，另有非作者审查 |
| L4 | 发布、高风险或指定严格模式 | 十个场景、至少两种环境、基线回归、两次独立审查和性能对照 |

验证按影响范围选择，模型选择不会降低验证要求。涉及性能影响或性能结论时，各级都要提供测量依据。旧版严格计划保留原来的检查项。十个场景可以分批执行。验收应列出测试版本、环境、实际结果和缺口，分开标记失败、阻塞和未测。详见[验证规则](plugins/pstack/docs/verification.md)。

## 升级和移除

本地安装使用当前仓库的内容。更新工作副本后运行 `./scripts/validate.sh`。要刷新已注册市场中的本地插件，先确认来源，移除该插件的旧缓存再重新添加。

```sh
codex plugin remove pstack@capsoskw-pstack
codex plugin add pstack@capsoskw-pstack
```

若使用 GitHub 安装，升级时先用 `codex plugin marketplace upgrade capsoskw-pstack` 刷新该市场，再重装并新建任务。远端只包含已发布的变更。

仅卸载时执行上面第一条命令即可。要一并取消市场注册，再运行 `codex plugin marketplace remove capsoskw-pstack`。保留个人角色设置和自定义代理文件，避免影响其他版本。

## 来源与许可

本项目采用 [MIT 许可](LICENSE)。保留原作者和 Codex 移植版的来源说明。当前基线记录在 [UPSTREAM.json](UPSTREAM.json)。
