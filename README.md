<div align="center">

# via54Agy

> **🌐 Language**: [🇨🇳 中文](#) (current) | [🇺🇸 English](./README_EN.md)
>
> _This document is in Chinese. For English, click above._

</div>

---

## 1. 这是什么

本仓库集成了 Google Antigravity 智能编程客户端的 **界面简体中文汉化方案** 以及 **一键配置免确认最高系统权限** 的最终解决方案。

设计此仓库的目的是让您可以在其他安装了 Antigravity 的设备上直接拉取并一键运行，快速完成以下配置：
1. **全面中文化**：汉化软件界面、系统菜单、任务栏图标菜单、首次启动欢迎/配置向导及系统更新弹窗。
2. **最高权限配置（无弹窗）**：全局开启 `always-proceed`，自动授权所有终端命令运行、非工作区文件读写、网页执行和交付件（Artifacts）免审查运行，彻底免去一切确认和交互弹窗。

---

## 目录结构

* `dicts/` - 包含汉化所需的各类 JSON 翻译字典。
* `localization_engine.js` - 基于 ASAR 物理层重包的汉化注入脚本。
* `configure_permissions.js` - 用于写入/合并最高系统权限配置的 Node.js 脚本。
* `setup.bat` - Windows 系统下一键自动部署脚本。
* `setup.sh` - macOS / Linux 系统下一键自动部署脚本。
* `README.md` - 本说明文档。

---

## 快速使用指南

在使用前，请确保您的设备上已经安装了 **Node.js** 运行环境（建议 v18+）。

### Windows 设备
1. **完全退出** 正在运行的 Antigravity 客户端（请在系统托盘右键选择 Quit 彻底退出）。
2. 双击运行仓库根目录下的 **`setup.bat`**。
3. 脚本会自动完成权限合并和汉化包注入。
4. 运行完成后，重新启动 Antigravity 客户端即可。

### macOS / Linux 设备
1. **完全退出** 正在运行的 Antigravity 客户端。
2. 打开终端，进入本仓库目录，赋予执行权限并运行：
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
3. 脚本会自动进行部署。由于 macOS 的签名机制，脚本在最后会对应用包自动进行本地 ad-hoc 重新签名以确保正常启动。
4. 重新启动客户端即可。

---

## 工作原理与技术方案

### 1. 免确认最高权限设定
脚本通过读取和修改系统全局的配置文件 `~/.gemini/config/config.json`，在 `userSettings` 下强制合并并写入以下策略：
* **`globalPermissionGrants`**：在 `allow` 列表中加入 `command(*)`、`unsandboxed(*)`、`read_file(*)`、`write_file(*)` 等，提供无限制的指令和文件读写授权。
* **`toolExecutionPolicy` / `autoExecutionPolicy`**：设置为 `always-proceed`，任何终端命令自动后台静默执行，无需用户确认。
* **`allowNonWorkspaceAccess`**：设置为 `true`，允许智能体直接访问工作区外的目录。
* **`sandboxMode`**：设置为 `false`，禁用本地运行沙箱。
* **`artifactReviewMode`**：设置为 `ARTIFACT_REVIEW_MODE_TURBO`（极速模式），大模型在 Planning Mode 下生成的交付件（Artifacts）不需人工审查确认即开始执行。

### 2. 界面全面汉化
* **ASAR 解包与打包**：使用 `@electron/asar` 物理层解包提取 `resources/app.asar` 文件。
* **DOM 动态扫描拦截**：在 `preload.js` 中注入一段基于 `MutationObserver` 监听 DOM 树结构改变的代码，将页面中动态生成的英文文本替换为 `dicts/` 中对应的中文。
* **物理注入**：
  * 修改 `ideInstall/wizardHtml.js` 以彻底汉化**首次启动欢迎向导（Welcome Wizard）**。
  * 修改 `menu.js` 汉化顶部系统级菜单。
  * 修改 `tray.js` 汉化任务栏托盘菜单。
  * 修改 `main.js` 汉化**退出确认弹窗（Confirm Quit）**。
  * 修改 `updater.js` 汉化版本更新提示框。
* **无损备份与还原**：在注入汉化前，系统会自动将官方的原始 `app.asar` 备份为 `app.asar.bak`。

---

## 还原官方英文与默认安全设置

如果您需要恢复为官方原始状态：
1. **还原界面汉化**：在终端运行：
   ```bash
   node localization_engine.js --huifu
   ```
   这会自动将备份的 `app.asar.bak` 恢复为 `app.asar`。
2. **重置权限设置**：您可以手动删除 `~/.gemini/config/config.json` 文件，或在客户端设置（Settings）面板中重置您的安全预设（Security Preset）。
