# 🚀 快速开始测试（智谱 GLM 版本）

## 📝 测试前准备（3 步）

### 1️⃣ 创建 `.env.local` 文件

**Windows PowerShell:**
```powershell
New-Item -Path .env.local -ItemType File
notepad .env.local
```

**Mac/Linux:**
```bash
touch .env.local
nano .env.local
```

### 2️⃣ 填入智谱 API Key

在 `.env.local` 文件中填入：

```env
ZHIPU_API_KEY=你的智谱API-Key
```

> 💡 获取智谱 API Key: https://open.bigmodel.cn/
> 1. 注册/登录
> 2. 进入控制台
> 3. 创建 API Key

### 3️⃣ 启动项目

```bash
# 安装依赖（首次运行）
npm install

# 启动开发服务器
npm run dev
```

---

## 🎮 开始测试

### 打开测试页面

在浏览器中访问：
```
http://localhost:3000/test/builder
```

### 测试 AI 建造

1. 点击 **"🏗️ 开始建造"**
2. 选择 **"🤖 AI 直觉模式"**
3. 输入：`北门的全家便利店，门口有只橘猫`
4. 点击 **"✨ 开始建造"**
5. 等待 10-15 秒观察生成过程

---

## 💡 为什么选择智谱 AI？

✅ **性价比高** - 比 OpenAI 便宜约 85%
✅ **中文优化** - 原生支持中文，理解更准确
✅ **国内服务** - 访问稳定，速度快
✅ **合规安全** - 符合国内数据合规要求

---

## 📚 更多文档

- **[README.md](README.md)** - 完整使用说明
- **[TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)** - 详细测试清单
- **[MIGRATION_TO_ZHIPU.md](MIGRATION_TO_ZHIPU.md)** - 从 OpenAI 迁移说明
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - 详细设置指南
- **[PROGRESS.md](PROGRESS.md)** - 开发进度

---

**准备好开始了吗？** 🎨✨

现在使用的是 **智谱 GLM** - 国产大模型，更快更省钱！🇨🇳
