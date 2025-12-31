# Pixel Re-Life - AI Builder 测试指南（智谱 GLM 版本）

## 🎮 快速开始测试 AI 建造功能

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

创建 `.env.local` 文件：

```bash
cp .env.example .env.local
# 编辑 .env.local 填入你的智谱 API Key
```

编辑 `.env.local`，填入你的智谱 API Key：

```env
ZHIPU_API_KEY=你的智谱API-Key
```

> 💡 **获取智谱 API Key：** 访问 [https://open.bigmodel.cn/](https://open.bigmodel.cn/)
> 1. 注册/登录账号
> 2. 进入控制台
> 3. 创建 API Key

### 3. 启动开发服务器

```bash
npm run dev
```

### 4. 打开测试页面

在浏览器中访问：

```
http://localhost:3000/test/builder
```

---

## 🤖 测试 AI 建造流程

### 方式 1: AI 直觉模式（推荐）

1. 点击 **"🏗️ 开始建造"** 按钮
2. 选择 **"🤖 AI 直觉模式"**
3. 在文本框中输入自然语言描述，例如：
   ```
   北门的全家便利店，门口有只橘猫，店员总是笑眯眯的
   ```
4. 点击 **"✨ 开始建造"**
5. 观察 AI 分析和生成过程：
   - 🤖 AI 正在理解你的描述...
   - 🎨 正在绘制像素艺术...
   - ✨ 建造完成！

### 方式 2: 向导模式

1. 点击 **"🏗️ 开始建造"** 按钮
2. 选择 **"📝 向导模式"**
3. 选择类型（建筑/NPC/风景/设施）
4. 输入名称和详细描述
5. 点击 **"✨ 生成建筑"**

---

## 🎨 使用的智谱 AI 模型

### 文本分析：GLM-4-Flash
- **用途：** 分析自然语言输入，提取建筑信息
- **特点：** 快速、经济、支持中文
- **API：** `https://open.bigmodel.cn/api/paas/v4/chat/completions`

### 图像生成：CogView-3
- **用途：** 生成像素风格的建筑图片
- **特点：** 支持中英文 Prompt，生成速度快
- **API：** `https://open.bigmodel.cn/api/paas/v4/images/generations`

---

## 💰 费用说明（智谱 AI）

使用智谱 GLM-4 和 CogView-3 的费用：

- **GLM-4-Flash 分析：** 约 ¥0.0001/千 tokens（几乎免费）
- **CogView-3 生成：** 约 ¥0.05/张

**测试 10 次预计花费：** 约 ¥0.50（比 OpenAI 便宜约 70%）

---

## ⚠️ 故障排除

### API 调用失败

**错误：** `Failed to analyze input` 或 `Failed to generate image`

**解决方案：**
1. 检查 `.env.local` 中的 `ZHIPU_API_KEY` 是否正确
2. 确认 API Key 格式（通常以特定前缀开头）
3. 检查网络连接（是否能访问 open.bigmodel.cn）
4. 查看浏览器控制台（F12）的错误信息

### API Key 格式错误

**智谱 API Key 格式：**
```
id.secretkey
```

示例：
```
1234567890.abcdef1234567890abcdef1234567890abcdef12
```

### 图片加载失败

**错误：** 卡片显示占位图标而非图片

**解决方案：**
1. 图片生成可能需要 5-10 秒，请耐心等待
2. 检查智谱账户余额
3. 查看终端日志中的具体错误信息

---

## 📝 API 端点

项目包含两个 API 路由（使用智谱 AI）：

1. **`/api/ai/analyze`** - GLM-4-Flash 分析自然语言
2. **`/api/ai/generate`** - CogView-3 生成像素艺术

---

## 🎨 示例 Prompt

试试这些有趣的描述：

```
北门的全家便利店，门口有只橘猫，店员总是笑眯眯的

图书馆旁边的大榕树，夏天有很多学生在树下乘凉

第二食堂的三楼，有家很棒的奶茶店

操场看台的最高处，可以看见整个校园的日落

宿舍楼下的自动贩卖机，深夜总是会发出奇怪的声音
```

---

## 🚀 技术栈

- **前端：** Next.js 14, React, Tailwind CSS
- **AI：** 智谱 GLM-4-Flash, CogView-3
- **状态管理：** Zustand
- **类型系统：** TypeScript

---

## 📚 更多文档

- **[TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)** - 详细测试清单
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - 设置指南
- **[PROGRESS.md](PROGRESS.md)** - 开发进度
- **[PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md)** - 项目结构

---

**准备好开始你的像素世界建造之旅了吗？** 🎮✨

现在使用的是 **智谱 AI** - 国产大模型，性价比更高！🇨🇳

# Pixel-Re-Life