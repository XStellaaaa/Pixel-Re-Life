# Pixel Re-Life - Windows 快速设置脚本

Write-Host "🎮 Pixel Re-Life - 快速设置" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host ""

# 检查 Node.js
$nodeVersion = node -v 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 错误：未安装 Node.js" -ForegroundColor Red
    Write-Host "请访问 https://nodejs.org/ 下载安装" -ForegroundColor Yellow
    exit 1
}
Write-Host "✅ Node.js 版本: $nodeVersion" -ForegroundColor Green
Write-Host ""

# 检查 npm
$npmVersion = npm -v 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ 错误：未安装 npm" -ForegroundColor Red
    exit 1
}
Write-Host "✅ npm 版本: $npmVersion" -ForegroundColor Green
Write-Host ""

# 检查 .env.local
if (Test-Path .env.local) {
    Write-Host "✅ .env.local 已存在" -ForegroundColor Green
} else {
    Write-Host "📝 创建 .env.local 文件..." -ForegroundColor Yellow
    Copy-Item .env.example .env.local
    Write-Host "✅ 已创建 .env.local" -ForegroundColor Green
    Write-Host ""
    Write-Host "⚠️  重要：请编辑 .env.local 文件，填入你的 OPENAI_API_KEY" -ForegroundColor Yellow
    Write-Host ""

    # 询问是否现在打开编辑
    $response = Read-Host "是否现在打开 .env.local 进行编辑？(Y/N)"
    if ($response -eq 'Y' -or $response -eq 'y') {
        notepad .env.local
    }
}

# 检查 node_modules
if (Test-Path node_modules) {
    Write-Host "✅ 依赖已安装" -ForegroundColor Green
} else {
    Write-Host "📦 安装项目依赖..." -ForegroundColor Yellow
    Write-Host "这可能需要几分钟..." -ForegroundColor Cyan
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ 依赖安装完成" -ForegroundColor Green
    } else {
        Write-Host ""
        Write-Host "❌ 依赖安装失败" -ForegroundColor Red
        exit 1
    }
}

Write-Host ""
Write-Host "🚀 设置完成！" -ForegroundColor Green
Write-Host ""
Write-Host "下一步：" -ForegroundColor Cyan
Write-Host "1. 确认 .env.local 中已填入 OPENAI_API_KEY" -ForegroundColor White
Write-Host "2. 运行: npm run dev" -ForegroundColor White
Write-Host "3. 访问: http://localhost:3000/test/builder" -ForegroundColor White
Write-Host ""
Write-Host "祝你在像素世界玩得开心！🎨✨" -ForegroundColor Green
Write-Host ""

# 询问是否立即启动
$start = Read-Host "是否现在启动开发服务器？(Y/N)"
if ($start -eq 'Y' -or $start -eq 'y') {
    Write-Host ""
    Write-Host "🚀 启动开发服务器..." -ForegroundColor Green
    Write-Host "按 Ctrl+C 可停止服务器" -ForegroundColor Yellow
    Write-Host ""
    npm run dev
}
