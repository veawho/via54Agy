@echo off
chcp 65001 >nul
title Antigravity Setup Tool (CN)

echo.
echo ==================================================
echo   Antigravity 简体中文纯汉化部署工具（已移除权限绕过）
echo ==================================================
echo.

:: Check Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 系统未安装 Node.js，请先安装 Node.js 运行环境！
    pause
    exit /b 1
)

echo [1/1] 正在注入客户端汉化核心...
node "%~dp0localization_engine.js" --no-kill
if %errorlevel% neq 0 (
    echo [错误] 客户端汉化注入失败！
    pause
    exit /b 1
)
echo.

echo ==================================================
echo [√] 部署完成！
echo ==================================================
echo.
echo 提示：纯中文汉化已成功部署（权限策略保持客户端默认安全设置）。
echo 请手动完全退出 Antigravity 客户端（包括托盘图标）并重新启动以加载汉化。
echo.
pause
