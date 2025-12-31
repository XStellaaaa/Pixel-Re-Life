import { NextRequest, NextResponse } from 'next/server';

const ZHIPU_API_KEY = process.env.ZHIPU_API_KEY;
const ZHIPU_IMAGE_API_URL = 'https://open.bigmodel.cn/api/paas/v4/images/generations';

export async function POST(req: NextRequest) {
  try {
    const { description } = await req.json();

    if (!description || typeof description !== 'string') {
      return NextResponse.json(
        { error: 'Invalid description' },
        { status: 400 }
      );
    }

    if (!ZHIPU_API_KEY) {
      return NextResponse.json(
        { error: 'ZHIPU_API_KEY is not configured' },
        { status: 500 }
      );
    }

    // 使用智谱 CogView-3 模型生成图片
    const prompt = `Generate a single pixel art game asset in the style of Stardew Valley or 16-bit RPGs. Subject: ${description}. View: Isometric (2.5D) or slightly top-down suitable for a tile map. Background: Solid White (#FFFFFF) for easy removal. Lighting: Bright and sunny. Do not include text or UI elements. Keep the design simple and clean.`;

    const response = await fetch(ZHIPU_IMAGE_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${ZHIPU_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'cogview-3',
        prompt: prompt,
        size: '1024x1024',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Zhipu Image API error:', errorText);
      throw new Error(`Zhipu Image API error: ${response.status}`);
    }

    const data = await response.json();
    const imageUrl = data.data?.[0]?.url || '';

    if (!imageUrl) {
      throw new Error('No image URL in response');
    }

    return NextResponse.json({ imageUrl });

  } catch (error: any) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    );
  }
}
