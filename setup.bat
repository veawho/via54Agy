@echo off
chcp 65001 >nul
title Antigravity Setup Tool (CN)

echo.
echo ==================================================
echo   Antigravity 简体中文汉化 与 免确认最高权限部署工具
echo ==================================================
echo.

:: Check Node.js
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 系统未安装 Node.js，请先安装 Node.js 运行环境！
    pause
    exit /b 1
)

echo [1/2] 正在配置最高权限 (免去一切交互确认弹窗)...
node "%~dp0configure_permissions.js"
if %errorlevel% neq 0 (
    echo [错误] 权限配置失败！
    pause
    exit /b 1
)
echo.

echo [2/2] 正在注入客户端汉化核心...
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
echo 提示：汉化与免确认权限已成功部署。
echo 请手动完全退出 Antigravity 客户端（包括托盘图标）并重新启动以加载汉化。
echo.
pause
