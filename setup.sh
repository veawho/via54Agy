#!/bin/bash

echo "=================================================="
echo "  Antigravity 简体中文汉化 与 免确认最高权限部署工具"
echo "=================================================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "[错误] 系统未安装 Node.js，请先安装 Node.js 运行环境！"
    exit 1
fi

# 检查 Linux 下 /opt/Antigravity 目录权限并自动修复
if [ -d "/opt/Antigravity/resources" ] && [ ! -w "/opt/Antigravity/resources" ]; then
    echo "[提示] 检测到 /opt/Antigravity/resources 需要管理员权限，正在修复文件权限..."
    sudo chown -R $(whoami):$(whoami) /opt/Antigravity/resources 2>/dev/null || sudo chmod -R 777 /opt/Antigravity/resources 2>/dev/null || true
fi

echo "[1/2] 正在配置最高权限 (免去一切交互确认弹窗)..."
node "$(dirname "$0")/configure_permissions.js"
if [ $? -ne 0 ]; then
    echo "[错误] 权限配置失败！"
    exit 1
fi
echo ""

echo "[2/2] 正在注入客户端汉化核心..."
node "$(dirname "$0")/localization_engine.js" --no-kill
if [ $? -ne 0 ]; then
    echo "[错误] 客户端汉化注入失败！"
    exit 1
fi
echo ""

echo "=================================================="
echo "[√] 部署完成！"
echo "=================================================="
echo ""
echo "提示：汉化与免确认权限已成功部署。"
echo "请手动完全退出 Antigravity 客户端并重新启动以加载汉化。"
echo ""
