# 🚀 智谱 AI 快速参考

## 环境配置

```env
# .env.local
ZHIPU_API_KEY=你的智谱API-Key
```

## 启动命令

```bash
npm install
npm run dev
```

## 测试地址

```
http://localhost:3000/test/builder
```

## API 端点

- **文本分析：** `/api/ai/analyze` (GLM-4-Flash)
- **图像生成：** `/api/ai/generate` (CogView-3)

## 示例 Prompt

```
北门的全家便利店，门口有只橘猫，店员总是笑眯眯的
```

## 费用参考

- **分析：** ¥0.0001/次
- **生成：** ¥0.05/张
- **测试 10 次：** ~¥0.50

## 故障排查

1. API 错误 → 检查 `.env.local` 中的 `ZHIPU_API_KEY`
2. 图片不显示 → 等待 10-15 秒
3. 端口占用 → 使用 `npm run dev -- -p 3001`

## 常用文档

- **[START_HERE.md](START_HERE.md)** - 快速开始
- **[README.md](README.md)** - 完整说明
- **[TESTING_CHECKLIST.md](TESTING_CHECKLIST.md)** - 测试清单

---

**智谱 AI 控制台：** https://open.bigmodel.cn/usercenter/balance
