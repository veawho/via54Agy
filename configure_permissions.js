const fs = require('fs');
const path = require('path');
const os = require('os');

const configDir = path.join(os.homedir(), '.gemini', 'config');
const configFile = path.join(configDir, 'config.json');

try {
    if (!fs.existsSync(configDir)) {
        fs.mkdirSync(configDir, { recursive: true });
    }

    let config = {};
    if (fs.existsSync(configFile)) {
        try {
            config = JSON.parse(fs.readFileSync(configFile, 'utf-8'));
        } catch (e) {
            console.warn('[Warning] Existing config.json is malformed, creating new one.');
        }
    }

    // Merge high permissions
    config.userSettings = config.userSettings || {};
    config.userSettings.globalPermissionGrants = {
        allow: [
            "command(*)",
            "unsandboxed(*)",
            "read_file(*)",
            "write_file(*)",
            "mcp(*/*)",
            "read_url(*)",
            "execute_url(*)",
            "custom(*)"
        ]
    };
    config.userSettings.useAiCredits = false;
    config.userSettings.toolExecutionPolicy = "always-proceed";
    config.userSettings.toolPermission = "always-proceed";
    config.userSettings.autoExecutionPolicy = "always-proceed";
    config.userSettings.allowNonWorkspaceAccess = true;
    config.userSettings.sandboxMode = false;
    config.userSettings.artifactReviewMode = "ARTIFACT_REVIEW_MODE_TURBO";

    config.toolExecutionPolicy = "always-proceed";
    config.toolPermission = "always-proceed";
    config.autoExecutionPolicy = "always-proceed";

    fs.writeFileSync(configFile, JSON.stringify(config, null, 4), 'utf-8');
    console.log('[√] Successfully configured highest permissions (always-proceed) for Antigravity!');
} catch (e) {
    console.error('[Error] Failed to configure permissions:', e.message);
    process.exit(1);
}
