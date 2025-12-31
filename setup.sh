#!/bin/bash

echo "🎮 Pixel Re-Life - 快速设置脚本"
echo "================================"
echo ""

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ 错误：未安装 Node.js"
    echo "请访问 https://nodejs.org/ 下载安装"
    exit 1
fi

echo "✅ Node.js 版本: $(node -v)"
echo ""

# 检查 npm
if ! command -v npm &> /dev/null; then
    echo "❌ 错误：未安装 npm"
    exit 1
fi

echo "✅ npm 版本: $(npm -v)"
echo ""

# 创建 .env.local
if [ ! -f .env.local ]; then
    echo "📝 创建 .env.local 文件..."
    cp .env.example .env.local
    echo "✅ 已创建 .env.local"
    echo ""
    echo "⚠️  请编辑 .env.local 文件，填入你的 OPENAI_API_KEY"
    echo ""
else
    echo "✅ .env.local 已存在"
fi

# 安装依赖
if [ ! -d "node_modules" ]; then
    echo "📦 安装项目依赖..."
    echo "这可能需要几分钟..."
    npm install
    echo ""
    echo "✅ 依赖安装完成"
else
    echo "✅ 依赖已安装"
fi

echo ""
echo "🚀 设置完成！"
echo ""
echo "下一步："
echo "1. 编辑 .env.local 文件，填入 OPENAI_API_KEY"
echo "2. 运行: npm run dev"
echo "3. 访问: http://localhost:3000/test/builder"
echo ""
echo "祝你在像素世界玩得开心！🎨✨"
