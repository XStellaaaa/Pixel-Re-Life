# 从 OpenAI 迁移到智谱 GLM API

## 📋 迁移概述

项目已成功从 OpenAI API 迁移到智谱 GLM API，使用国产大模型替代国外服务。

## ✅ 已完成的更改

### 1. 环境变量

**旧配置 (OpenAI):**
```env
OPENAI_API_KEY=sk-xxxxx
```

**新配置 (智谱):**
```env
ZHIPU_API_KEY=你的智谱API-Key
```

### 2. API 路由

| 文件 | 旧模型 | 新模型 |
|------|--------|--------|
| `/api/ai/analyze` | GPT-4o | GLM-4-Flash |
| `/api/ai/generate` | DALL-E 3 | CogView-3 |

### 3. 客户端代码

**旧引用:**
```typescript
import { analyzeUserInput } from '@/lib/ai/client';
import { analyzeUserInput } from '@/lib/ai/openai';
```

**新引用:**
```typescript
import { analyzeUserInput } from '@/lib/ai/zhipu';
```

### 4. 依赖移除

从 `package.json` 中移除了：
- `openai`: ^4.28.0
- `langchain`: ^0.1.0

## 🎯 API 对比

### 文本分析

| 特性 | OpenAI GPT-4o | 智谱 GLM-4-Flash |
|------|---------------|------------------|
| 价格 | ~$0.005/1K tokens | ~¥0.0001/1K tokens |
| 速度 | 快 | 非常快 |
| 中文支持 | 优秀 | 原生支持 |
| JSON 模式 | 原生支持 | 支持 |

### 图像生成

| 特性 | OpenAI DALL-E 3 | 智谱 CogView-3 |
|------|-----------------|-----------------|
| 价格 | $0.04/张 | ¥0.05/张 |
| 分辨率 | 1024x1024 | 1024x1024 |
| 速度 | ~15秒 | ~10秒 |
| Prompt 语言 | 英文 | 中英文 |

## 💰 费用对比

测试 10 次（分析 + 生成）：

- **OpenAI:** ~$0.50 (约 ¥3.6)
- **智谱 AI:** ~¥0.50

**节省：约 85%！**

## 🔧 API 端点变更

### 智谱 GLM API 基础信息

**文本分析 API:**
```
URL: https://open.bigmodel.cn/api/paas/v4/chat/completions
Model: glm-4-flash
Auth: Bearer {ZHIPU_API_KEY}
```

**图像生成 API:**
```
URL: https://open.bigmodel.cn/api/paas/v4/images/generations
Model: cogview-3
Auth: Bearer {ZHIPU_API_KEY}
```

## 📝 代码差异

### OpenAI 版本
```typescript
import OpenAI from 'openai';

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const response = await openai.chat.completions.create({
  model: 'gpt-4o',
  messages: [...],
  response_format: { type: 'json_object' },
});
```

### 智谱版本
```typescript
const response = await fetch('https://open.bigmodel.cn/api/paas/v4/chat/completions', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${process.env.ZHIPU_API_KEY}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model: 'glm-4-flash',
    messages: [...],
  }),
});
```

## ⚠️ 注意事项

### 1. JSON 响应处理

智谱 GLM 可能会在 JSON 外包裹 markdown 代码块，需要额外清理：

```typescript
let cleanedContent = content.trim();
if (cleanedContent.startsWith('```json')) {
  cleanedContent = cleanedContent.slice(7);
}
if (cleanedContent.startsWith('```')) {
  cleanedContent = cleanedContent.slice(3);
}
if (cleanedContent.endsWith('```')) {
  cleanedContent = cleanedContent.slice(0, -3);
}
cleanedContent = cleanedContent.trim();
```

### 2. 错误处理

智谱 API 的错误格式可能与 OpenAI 不同，需要针对性处理。

### 3. 速率限制

智谱 API 有自己的速率限制策略，请参考官方文档。

## 🚀 测试建议

迁移完成后，请测试以下场景：

1. ✅ AI 直觉模式（自然语言输入）
2. ✅ 向导模式（表单输入）
3. ✅ 图片生成质量
4. ✅ 错误处理
5. ✅ 响应速度

## 📚 参考文档

- **智谱 AI 官网:** https://open.bigmodel.cn/
- **GLM-4 API 文档:** https://open.bigmodel.cn/dev/api
- **CogView API 文档:** https://open.bigmodel.cn/dev/api#cogview

---

**迁移完成时间:** 2025-12-31
**迁移原因:** 降低成本、提高中文支持、使用国产大模型
