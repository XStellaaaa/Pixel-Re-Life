import { NextRequest, NextResponse } from 'next/server';

const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY;
const ZHIPU_API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();

    if (!input || typeof input !== 'string') {
      return NextResponse.json(
        { error: 'Invalid input' },
        { status: 400 }
      );
    }

    if (!ZHIPU_API_KEY) {
      return NextResponse.json(
        { error: 'ZHIPU_API_KEY is not configured' },
        { status: 500 }
      );
    }

    // 调用智谱 GLM-4 模型
    const response = await fetch(ZHIPU_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${ZHIPU_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'glm-4-flash',
        messages: [
          {
            role: 'system',
            content: `你是一个像素艺术生活模拟游戏的游戏管理员。分析用户输入并提取以下信息：
1. 对象类型 (building 建筑 / npc 人物 / scenery 风景 / facility 设施)
2. 地点/对象的名称
3. 用于生成像素艺术的视觉描述（等距视角，Stardew Valley 风格）
4. 一条简短的日记条目，捕捉情感/氛围
5. 提到的任何 NPC（姓名和简要描述）

请只返回有效的 JSON 格式，不要有其他内容：
{
  "type": "building" | "npc" | "scenery" | "facility",
  "name": "字符串",
  "visualDescription": "字符串",
  "diaryEntry": "字符串",
  "npcs": [{"name": "字符串", "description": "字符串"}]
}`,
          },
          {
            role: 'user',
            content: input,
          },
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Zhipu API error:', errorText);
      throw new Error(`Zhipu API error: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0]?.message?.content || '{}';

    // 清理可能的 markdown 代码块标记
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

    const result = JSON.parse(cleanedContent);

    return NextResponse.json(result);

  } catch (error: any) {
    console.error('AI Analysis error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to analyze input' },
      { status: 500 }
    );
  }
}
