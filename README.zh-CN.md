# pstack 双平台版

[English](README.md) · [完整技能和流程清单](plugins/pstack/README.md) · [同步校验](PARITY.md)

同一个插件支持 Codex 与 Antigravity CLI（`agy`）。基于 [Lauren Tan 的 pstack 0.15.51](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack)，保留全部 22 个工作流程、36 个上游工作命令和 24 个工程原则。另有 `next`、`automate-maintainer` 和 `automate-team`，合计 63 个技能。

## 安装

在本仓库根目录运行对应平台的命令。已有插件请先核对来源，避免在同一平台启用两份同名插件。安装后新建会话。

### Codex

```powershell
codex plugin marketplace add .
codex plugin add pstack@capsoskw-pstack
codex plugin list --marketplace capsoskw-pstack --json
```

### AGY

```powershell
agy plugin validate ./plugins/pstack --strict
agy plugin install ./plugins/pstack
agy plugin list --json
agy agent
```

AGY 安装目标是含有 `.antigravity-plugin` 的插件目录。Codex 注册目标是含有 `.agents/plugins/marketplace.json` 的仓库根目录。Bash 也可用 `bash scripts/install.sh codex` 或 `bash scripts/install.sh agy`，脚本会先运行 Python 3.11+ 的校验。

## 第一次使用

| 用途 | Codex | AGY |
|---|---|---|
| 选择流程 | `$pstack:poteto-mode` | `/pstack:poteto-mode` |
| 给出下一步提示 | `$pstack:next` | `/pstack:next` |
| 配置模型 | `$pstack:setup-pstack` | `/pstack:setup-pstack` |
| 将模糊目标改写为专业描述 | `$pstack:reframe` | `/pstack:reframe` |
| 检查 Agent 文档能否精简 | `$pstack:no-prose` | `/pstack:no-prose` |
| 评审改动 | `$pstack:interrogate` | `/pstack:interrogate` |

例如，在 Codex 输入下面的提示。

```text
$pstack:poteto-mode 只读调查当前仓库如何配置模型，给出调用顺序和文件位置。
```

AGY 支持同样的需求，也可以在 PowerShell 中使用单次调用。

```powershell
agy -p "/pstack:poteto-mode 只读调查当前仓库如何配置模型，给出调用顺序和文件位置。"
```

`next` 只在显式调用时给出一个建议和一段可复制的提示词。它不会执行建议、改动文件或启动代理。

## 从旧版升级

- 主入口按上游规则分派任务。上游已经移除 `Orchestrate` 和 `check-plan`，大型、跨模块或无人值守的任务按上游路由交给 `figure-it-out`。旧版 L0–L4 分级表仅供明确引用它的历史计划使用。
- 新的工作流程包含提交、创建 PR、监控和合并等步骤。要限定操作，可以在请求中明确写「只读」「只改本地，不提交、不推送」等。主机限制、项目规则和用户授权始终有效。
- [模型设置](plugins/pstack/docs/model-routing.md)按平台分开。Codex 保留 `$CODEX_HOME/pstack-models.md`，默认在 `~/.codex/` 下。AGY 使用 `~/.gemini/config/pstack-models.md`。默认评审和 Arena 候选各有三个席位。可用模型、推理强度和独立评审能力由当前宿主决定。安装不会改写个人配置。
- Windows 原生运行 [statechart](plugins/pstack/skills/statechart/SKILL.md) 需要 Node 22.18–22.x 或 23.6 以上版本。TLA+ 检查还需要 Java 和 TLC，Lean 证明检查需要 Lean 4.34.1。
- 插件不会自动启用外部服务或新增定时任务。跨厂商评审、后台唤醒、历史会话和界面验证受平台实际能力限制。详见 [Codex](plugins/pstack/CODEX.md)、[AGY](plugins/pstack/AGY.md) 和 [测试记录](INTEGRATION-TESTS.md)。

## 来源和许可

本仓库延续 [ScriptedAlchemy 的 Codex 移植版](https://github.com/ScriptedAlchemy/pstack-codex)。上游版本见 [UPSTREAM.json](UPSTREAM.json)。采用 [MIT 许可](LICENSE)。
