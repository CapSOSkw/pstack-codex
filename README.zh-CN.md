# pstack 双平台版

[English](README.md) · [完整技能和流程清单](plugins/pstack/README.md) · [同步校验](PARITY.md)

同一个插件支持 Codex 与 Antigravity CLI（`agy`）。基于 [Lauren Tan 的 pstack 0.15.51](https://github.com/cursor/plugins/tree/af458a9b16b38f5777f6961c27cd628910380dfa/pstack)，保留全部 22 个工作流程、36 个上游工作命令和 24 个工程原则。另有 `next`、`automate-maintainer` 和 `automate-team`，合计 63 个技能。

## 一条命令安装或升级

需要 Node.js 20 以上版本、自带的 npm 和 npx、Git，以及至少一个在 PATH 中可用的客户端（`codex` 或 `agy`）。在 Windows、macOS 或 Linux 终端运行下面的命令，无需提前克隆仓库。

```sh
npx github:CapSOSkw/pstack-codex
```

首次安装和覆盖旧版用同一条命令。若两个客户端都在 PATH 中，安装器会同时配置两端。只装了一个客户端也能用，以后装好另一个再运行一次即可。安装完成后新开会话。Windows 原生双客户端已实测，macOS 尚未实机验证。

| 操作 | 命令 |
|---|---|
| 预览来源、旧版和目标路径 | `npx github:CapSOSkw/pstack-codex --dry-run` |
| 从 GitHub 更新 | `npx github:CapSOSkw/pstack-codex update` |
| 检查安装 | `npx github:CapSOSkw/pstack-codex status` |
| 卸载由 npx 管理的版本 | `npx github:CapSOSkw/pstack-codex uninstall` |

### 已经安装过旧版

- 安装器识别本仓库的 `pstack@capsoskw-pstack`、ScriptedAlchemy 的 `pstack@pstack-codex` 和本仓库的 AGY 独立安装。无需手动卸载。它先备份旧插件，验证新安装，再移除旧 Codex 插件注册。旧市场来源、原仓库、自定义代理和个人模型配置保留。个人修改过的插件文件可从备份找回，不会自动合并。
- 旧版备份保存在 `~/.pstack/backups/`。安装器遇到无法识别的同名插件、已禁用插件或较新版本时停止。安装命令报错时尝试回退并输出恢复目录。卸载不会自动恢复旧版。请在原来的用户配置和 `CODEX_HOME` 下更新或卸载。
- `~/.pstack/npx/` 保存本地市场来源。Codex 使用 `pstack@pstack-npx` 的原生缓存。AGY 通过 Windows 目录联接或 Unix 符号链接共用这份运行文件。只有 AGY 时链接直接指向本地市场里的插件。请通过上面的命令统一更新和卸载，避免单独删除 Codex 缓存导致 AGY 链接失效。
- 安装器直接从 GitHub 运行，不依赖 npm 公共包名。要锁定审核过的版本，可以在仓库名后加 `#<提交号>`。本地开发可运行 `node bin/pstack-install.mjs --dry-run` 检查当前工作副本。

## 可选的单平台原生安装

如果只想独立管理一个平台，在本仓库根目录运行对应命令。已使用 npx 的用户请勿重复安装。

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
