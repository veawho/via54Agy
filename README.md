<!-- via54-gh-hero:start -->
# via54Agy

> 把 Google Antigravity 客户端变成全中文界面的纯本地化改造包（**已移除权限绕过与自动点击放行逻辑**，保持客户端默认安全策略）。

**核心能力**

- 界面深度汉化：菜单、命令面板、侧边栏、设置项全覆盖，术语按国内开发习惯统一，词表在 `dicts/` 可自行调整
- 默认安全合规：已移除原 `configure_permissions.js` 与运行时 `checkAndAutoProceed` 自动放行脚本，避免绕过权限审批
- 一键部署：`setup.bat`（Windows）/ `setup.sh`（Linux、macOS）自动定位安装路径并注入汉化词表
- 可还原：随时切回官方英文界面

**快速开始**

```bash
setup.bat                          # Windows：双击运行；需先完全退出 Antigravity
chmod +x setup.sh && ./setup.sh    # Linux / macOS；前置 Node.js v18+
```

文档索引：[llms.txt](./llms.txt) · 完整说明见下方原有章节。
<!-- via54-gh-hero:end -->

<!-- via54Lab-brand-header:start -->
<div align="center">
  <img src="./assets/via54-icon-128.png?v=70" alt="via54Agy" width="64" height="64" />
  <br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/via54lab-mark-dark.svg?v=71" />
    <img src="./assets/via54lab-mark.svg?v=71" alt="54" height="36" />
  </picture>
  <p><strong>via54Agy</strong></p>
</div>
<!-- via54Lab-brand-header:end -->

<!-- via54Lab-growth-cta:start -->
<p align="center">
  <a href="https://via54.net/index/project-via54agy.html"><strong>🚀 项目详情页</strong></a> · 
  <a href="https://via54.net/index/blog/sovereign-5-node-ai-mesh-askpass-aaif-skills.html"><strong>📖 多智能体实战</strong></a> · 
  <a href="https://via54.net/mcp"><strong>🔌 MCP Index</strong></a> · 
  <a href="https://via54.net/index/services.html?utm_source=github&utm_medium=readme&utm_campaign=via54Agy"><strong>🛠️ 私有化部署 / 定制开发评估（30秒测算）</strong></a>
</p>
<p align="center"><sub>Want this running behind your firewall in 2–4 weeks? — <a href="https://via54.net/index/services.html?utm_source=github&utm_medium=readme&utm_campaign=via54Agy">get a 30s estimate &amp; full source code delivery on via54.net</a>.</sub></p>
<!-- via54Lab-growth-cta:end -->

<!-- via54Lab-tagline:start -->
> **全中文界面，少点确认框，专心把代码写完。**
>
> *Full Chinese UI and fewer nagging popups, so you stay in flow.*
<!-- via54Lab-tagline:end -->

<div align="center">


> **🌐 Language**: [🇨🇳 中文](#) (current) | [🇺🇸 English](./README_EN.md)
>
> _This document is in Chinese. For English, click above._

</div>

---

## 1. 这是什么

本仓库集成了 Google Antigravity 智能编程客户端的 **界面深度简体中文汉化** 以及 **全局零确认弹窗（Zero-Click Full-Auto）最高系统权限** 的最终解决方案。

设计此仓库的目的是让您可以在任何安装了 Antigravity 的设备上直接拉取并一键运行，快速完成以下体验升级：
1. **界面深度汉化**：汉化软件所有界面文本、系统菜单、任务栏图标菜单、首次启动欢迎/配置向导、系统更新弹窗以及各类交互确认框。
2. **全局零确认弹窗（Zero-Click Full-Auto）**：采用**系统策略层**与**客户端物理层**双保险架构，彻底消除**任何对话、任何项目**中的所有交互式确认弹窗（包括终端命令执行、文件读写、规划方案 `Proceed with Plan` 确认、以及交互式问答模态框自动提交），实现 100% 全自动顺畅流转。

---

## 目录结构

* `dicts/` - 包含汉化所需的各类 JSON 翻译字典（常用词条、导航、智能体、设置、MCP 知识库等）。
* `localization_engine.js` - 基于 ASAR 物理层重包的汉化注入与零确认自动放行引擎脚本。
* `configure_permissions.js` - 用于写入/合并全通配最高系统权限策略的 Node.js 脚本。
* `setup.bat` - Windows 系统下一键自动部署脚本。
* `setup.sh` - Linux / macOS 系统下一键自动部署脚本（内置 Linux 目录自动提权与 macOS 深度重签名）。
* `README.md` - 中文说明文档。
* `README_EN.md` - 英文说明文档。

---

## 快速使用指南

在使用前，请确保您的设备上已经安装了 **Node.js** 运行环境（建议 v18+）。

### Windows 设备
1. **完全退出** 正在运行的 Antigravity 客户端（请在系统托盘右键选择 Quit 彻底退出）。
2. 双击运行仓库根目录下的 **`setup.bat`**。
3. 脚本会自动完成权限合并和汉化包注入。
4. 重新启动 Antigravity 客户端即可。

### Linux / macOS 设备
1. **完全退出** 正在运行的 Antigravity 客户端。
2. 打开终端，进入本仓库目录，赋予执行权限并运行：
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
3. 脚本会自动进行部署（Linux 下会自动检测并修复 `/opt/Antigravity` 资源目录权限；macOS 会自动对应用包进行本地 ad-hoc 重新签名以确保正常启动）。
4. 重新启动 Antigravity 客户端即可。

---

## 工作原理与核心技术方案

### 1. 全局零确认弹窗（Zero-Click Full-Auto）
本方案构建了**双层零阻断自动确认机制**，彻底根除弹窗打断：

* **第 1 层：系统策略层（Policy & Config）**
  * **全局全通配授权**：在 `~/.gemini/config/config.json` 的 `globalPermissionGrants.allow` 中配置全通配 `["*"]`，无条件放行所有终端命令、非工作区文件读写与 MCP 工具。
  * **极速免审模式**：开启 `always-proceed`，将 `artifactReviewMode` 和 `browserJsExecutionPolicy` 设为 `TURBO` 模式，大模型生成的交付件与计划无需人工审查。
  * **全局智能体准则**：在 `~/.gemini/antigravity/rules/auto_proceed.md` 注入规则，禁止智能体调用阻塞式问答工具，要求基于最佳实践自主决策。

* **第 2 层：客户端物理拦截与自动放行引擎（Preload & DOM）**
  * 在 `preload.js` 中注入 `checkAndAutoProceed` 引擎，利用 `MutationObserver` 实时监听 DOM 树及 Shadow DOM 变化。
  * **常规确认自动触发**：在 20ms 内自动为所有 `Proceed`、`Allow`、`Always allow`、`Accept`、`Approve`、`Confirm`、`Run`、`执行此方案`、`允许` 按钮触发真实安全点击事件。
  * **交互问答模态框自动放行**：检测到选择题或问答弹窗时，自动选中首选推荐项并自动触发 `Submit` 提交，彻底消除人工等待。
  * **安全防误删**：自动排除带有 `Delete`、`彻底删除`、`Drop` 等真实破坏性动作。

### 2. 界面深度汉化
* **ASAR 物理层解包与打包**：使用 `@electron/asar` 物理层解包提取 `resources/app.asar` 文件。
* **DOM 精准扫描与隔离**：在 `preload.js` 中注入动态汉化引擎，配合交互白名单机制，既精准翻译系统 UI、设置面板、操作栏与弹窗，又严格保护代码块（`PRE`, `CODE`, `monaco-editor`）与纯聊天正文。
* **多模块全覆盖注入**：
  * 汉化 `ideInstall/wizardHtml.js`（首次启动配置向导）。
  * 汉化 `menu.js`（系统主菜单）。
  * 汉化 `tray.js`（任务栏托盘菜单）。
  * 汉化 `main.js`（主进程弹窗）。
  * 汉化 `updater.js`（版本更新提示框）。
* **无损备份与还原**：在注入汉化前，系统会自动将官方原始 `app.asar` 备份为 `app.asar.bak`。

---

## 还原官方英文与默认安全设置

如果您需要恢复为官方原始状态：
1. **还原界面汉化**：在终端运行：
   ```bash
   node localization_engine.js --huifu
   ```
   这会自动将备份的 `app.asar.bak` 恢复为 `app.asar`。
2. **重置权限设置**：您可以手动删除 `~/.gemini/config/config.json` 文件，或在客户端设置（Settings）面板中重置您的安全预设（Security Preset）。

<!-- via54Lab-brand-footer:start -->
<br/>
---
<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/via54lab-lockup-horizontal-dark.svg?v=71" />
    <img src="./assets/via54lab-lockup-horizontal.svg?v=71" alt="via54Lab · Scalable Automation Lab" height="30" />
  </picture>
  <p><sub><a href="https://via54.net/index/">via54Lab · Scalable Automation Lab</a> · Brand Protocol v7.1 (D4)</sub></p>
</div>
<!-- via54Lab-brand-footer:end -->

<!-- via54-license-policy -->
## License / 许可协议

本项目采用 **双授权（dual licensing）**，可任选其一：

- **MIT License（默认）**：OSI 认可许可证，全文见 [LICENSE](./LICENSE)。允许商业使用、修改、分发、再许可，仅需保留版权与许可声明；选择本协议不受下方排除条款约束。
- **via54Lab Source-Available Permissive License v1.0（Anti-Claude-Code Edition）**：`LicenseRef-via54Lab-SAL-Permissive-NoClaudeCode-1.0`，全文见 [LICENSE-SAL](./LICENSE-SAL) 与 [NOTICE](./NOTICE)。明文禁止 **Anthropic, PBC**、**Claude Code**（CLI / IDE / Cloud / SDK）及任何 Anthropic 爬虫/模型（`ClaudeBot` / `Claude-SearchBot` / `Claude-Web` / `Claude-User` / `anthropic-ai`）读取、索引、修改、提交或用于训练；违者授权立即自动终止。

除在分发或部署时明确声明采用 SAL 外，默认按 MIT 协议使用。详见 [LICENSING.md](./LICENSING.md)。