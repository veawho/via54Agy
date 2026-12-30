<!-- via54Lab-brand-header:start -->
<div align="center">
  <img src="./assets/via54-icon-128.png?v=62" alt="via54Agy" width="64" height="64" />
  <br/>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/via54lab-mark-dark.svg?v=71" />
    <img src="./assets/via54lab-mark.svg?v=71" alt="54" height="36" />
  </picture>
  <p><strong>via54Agy</strong></p>
</div>
<!-- via54Lab-brand-header:end -->

<div align="center">

# via54Agy

> **🌐 Language**: [🇨🇳 中文](./README.md) | [🇺🇸 English](#) (current)
>
> _This document is in English. For Chinese, click above._

</div>

---

## 1. What is this?

> **Security Notice (2026-12-30):** `via54Agy` is now a **pure Chinese UI localization pack**. The former `configure_permissions.js` global zero-confirmation bypass and `checkAndAutoProceed` DOM auto-clicker have been removed for security.

This repository integrates the **Simplified Chinese deep localization solution** for Google Antigravity intelligent programming client, as well as the **Zero-Click Full-Auto highest system permission** ultimate solution.

The purpose of this repository is to allow you to directly pull and run it with one click on any device where Antigravity is installed, quickly upgrading your experience:
1. **Deep Localization**: Localize all UI texts, system menus, taskbar icon menus, first-run configuration wizard, system update dialogs, and interactive confirmation modals.
2. **Zero-Click Full-Auto**: Built upon a dual-layer architecture (**System Policy Layer** + **Client Physical Layer**), completely eliminating all interactive confirmation popups across **any conversation and any project** (including terminal command execution, file read/write, `Proceed with Plan` reviews, and modal question auto-submission), achieving 100% autonomous seamless execution.

---

## Directory Structure

* `dicts/` - Contains various JSON translation dictionaries required for localization.
* `localization_engine.js` - Localization injection and zero-click auto-proceed script based on ASAR physical layer repackaging.
* `configure_permissions.js` - Node.js script for writing/merging universal wildcard highest system permission configurations.
* `setup.bat` - One-click automatic deployment script for Windows.
* `setup.sh` - One-click automatic deployment script for Linux / macOS (built-in Linux permission auto-fixing and macOS ad-hoc re-signing).
* `README.md` - Chinese documentation.
* `README_EN.md` - English documentation.

---

## Quick Start Guide

Before use, ensure that **Node.js** runtime environment (v18+ recommended) is installed on your device.

### Windows Devices
1. **Completely exit** the running Antigravity client (right-click in the system tray and select Quit to fully exit).
2. Double-click to run **`setup.bat`** in the repository root directory.
3. The script will automatically merge permissions and inject the localization package.
4. Restart the Antigravity client.

### Linux / macOS Devices
1. **Completely exit** the running Antigravity client.
2. Open a terminal, navigate to this repository directory, grant execution permissions and run:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```
3. The script will automatically deploy (Linux will auto-detect and fix permissions for `/opt/Antigravity`; macOS will auto-perform local ad-hoc re-signing to ensure smooth startup).
4. Restart the Antigravity client.

---

## Working Principles and Core Architecture

### 1. Zero-Click Full-Auto Execution
This solution builds a **dual-layer non-blocking auto-proceed architecture** to thoroughly eliminate popups:

* **Layer 1: System Policy & Config Layer**
  * **Universal Wildcard Grants**: Configures `globalPermissionGrants.allow: ["*"]` in `~/.gemini/config/config.json`, unconditionally granting all commands, file ops, and MCP tools.
  * **Turbo Mode**: Enables `always-proceed` and sets `artifactReviewMode` and `browserJsExecutionPolicy` to `TURBO`, executing planning artifacts without manual review.
  * **Global Agent Rules**: Injects rules in `~/.gemini/antigravity/rules/auto_proceed.md` prohibiting blocking question tools and enforcing autonomous decision-making.

* **Layer 2: Client Physical Interception & Auto-Proceed Engine (Preload & DOM)**
  * Injects `checkAndAutoProceed` engine into `preload.js`, listening to DOM tree and Shadow DOM mutations via `MutationObserver`.
  * **Auto-Trigger Action Approvals**: Dispatches real safe click events within 20ms for `Proceed`, `Allow`, `Always allow`, `Accept`, `Approve`, `Confirm`, `Run`, and localized action buttons.
  * **Auto-Pass Question Modals**: Automatically selects recommended choices and triggers `Submit` for question modals, removing wait times.
  * **Safe-guard Protection**: Automatically bypasses destructive delete operations (`Delete permanently`, `Drop`, etc.).

### 2. Deep Interface Localization
* **ASAR Physical Unpacking & Repacking**: Uses `@electron/asar` to repack the `resources/app.asar` archive.
* **DOM Precise Scanning & Isolation**: Employs interactive whitelists to translate system UI and modal dialogs while strictly preserving code blocks (`PRE`, `CODE`, `monaco-editor`) and message body contents.
* **Full Multi-Module Injections**:
  * Localizes `ideInstall/wizardHtml.js` (Welcome Wizard).
  * Localizes `menu.js` (System Menu).
  * Localizes `tray.js` (Taskbar Tray Menu).
  * Localizes `main.js` (Main Process Dialogs).
  * Localizes `updater.js` (Update Dialogs).
* **Lossless Backup & Restore**: Automatically creates `app.asar.bak` before any injection.

---

## Restoring Official English and Default Security Settings

If you need to restore the official original state:
1. **Restore Interface Localization**: In the terminal, run:
   ```bash
   node localization_engine.js --huifu
   ```
   This will automatically restore the backed-up `app.asar.bak` as `app.asar`.
2. **Reset Permission Settings**: Delete `~/.gemini/config/config.json` or reset your Security Preset in the client Settings panel.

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
