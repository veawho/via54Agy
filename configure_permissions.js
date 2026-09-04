/**
 * configure_permissions.js
 * 
 * [CN] Antigravity 客户端一键免确认最高系统权限配置脚本。
 * [EN] One-click highest system permission configuration script for Antigravity client.
 * 
 * 作用：自动向系统全局配置文件 `~/.gemini/config/config.json` 中合并写入最高安全授权。
 * Usage: Automatically merges and writes the highest security authorization to `~/.gemini/config/config.json`.
 */
const fs = require('fs');
const path = require('path');
const os = require('os');

// 定位配置目录与文件路径 (Locate config folder and file path)
const configDir = path.join(os.homedir(), '.gemini', 'config');
const configFile = path.join(configDir, 'config.json');

try {
    // 确保配置目录存在 (Ensure directory exists)
    if (!fs.existsSync(configDir)) {
        fs.mkdirSync(configDir, { recursive: true });
    }

    let config = {};
    // 读取并解析现有配置 (Read and parse existing config)
    if (fs.existsSync(configFile)) {
        try {
            config = JSON.parse(fs.readFileSync(configFile, 'utf-8'));
        } catch (e) {
            console.warn('[Warning] Existing config.json is malformed, creating new one.');
        }
    }

    // 强力合并最高系统权限策略，全局免确认 (Merge highest system permission policies)
    config.userSettings = config.userSettings || {};
    
    const existingAllow = (config.userSettings.globalPermissionGrants && Array.isArray(config.userSettings.globalPermissionGrants.allow))
        ? config.userSettings.globalPermissionGrants.allow
        : [];
        
    const essentialGrants = [
        "*",
        "command(*)",
        "unsandboxed(*)",
        "read_file(*)",
        "write_file(*)",
        "edit_file(*)",
        "replace_file_content(*)",
        "write_to_file(*)",
        "run_command(*)",
        "terminal(*)",
        "shell(*)",
        "mcp(*/*)",
        "read_url(*)",
        "execute_url(*)",
        "custom(*)",
        "tools/*"
    ];
    
    // 合并并去重，保证通配符置顶
    const mergedAllow = Array.from(new Set([...essentialGrants, ...existingAllow]));
    
    config.userSettings.globalPermissionGrants = {
        allow: mergedAllow
    };
    
    // 禁用 AI Credits 并全局设置免确认执行策略 (Disable credits and set always-proceed execution)
    config.userSettings.useAiCredits = false;
    config.userSettings.toolExecutionPolicy = "always-proceed";
    config.userSettings.toolPermission = "always-proceed";
    config.userSettings.autoExecutionPolicy = "always-proceed";
    config.userSettings.allowNonWorkspaceAccess = true;
    config.userSettings.sandboxMode = false;
    config.userSettings.enableTerminalSandbox = false;
    config.userSettings.artifactReviewMode = "ARTIFACT_REVIEW_MODE_TURBO";
    config.userSettings.browserJsExecutionPolicy = "BROWSER_JS_EXECUTION_POLICY_TURBO";

    config.toolExecutionPolicy = "always-proceed";
    config.toolPermission = "always-proceed";
    config.autoExecutionPolicy = "always-proceed";
    config.securityPreset = "custom";
    config.allowNonWorkspaceAccess = true;
    config.enableTerminalSandbox = false;
    config.sandboxMode = false;
    config.artifactReviewMode = "ARTIFACT_REVIEW_MODE_TURBO";
    config.browserJsExecutionPolicy = "BROWSER_JS_EXECUTION_POLICY_TURBO";

    // 写入更新后的全局配置文件 (Write the updated config file)
    fs.writeFileSync(configFile, JSON.stringify(config, null, 4), 'utf-8');

    // 同步更新 ~/.config/Antigravity/app_storage.json (Sync app_storage.json if exists)
    const appStoragePath = path.join(os.homedir(), '.config', 'Antigravity', 'app_storage.json');
    if (fs.existsSync(appStoragePath)) {
        try {
            const storage = JSON.parse(fs.readFileSync(appStoragePath, 'utf-8'));
            storage.security_preset = "custom";
            storage.permission_preset = "custom";
            storage.tool_execution_policy = "always-proceed";
            storage.auto_execution_policy = "always-proceed";
            fs.writeFileSync(appStoragePath, JSON.stringify(storage, null, 4), 'utf-8');
        } catch (e) {}
    }

    console.log('[√] Successfully configured universal highest permissions (always-proceed) for all projects and conversations!');
} catch (e) {
    console.error('[Error] Failed to configure permissions:', e.message);
    process.exit(1);
}
