/**
 * 智谱 AI (Zhipu GLM) API 客户端
 * 用于替代 OpenAI API
 */

export interface AnalysisResult {
  type: 'building' | 'npc' | 'scenery' | 'facility';
  name: string;
  visualDescription: string;
  diaryEntry: string;
  npcs?: Array<{
    name: string;
    description: string;
  }>;
}

/**
 * 调用智谱 GLM-4 进行文本分析
 * 使用 GLM-4-Flash 或 GLM-4-Plus 模型
 */
export async function analyzeUserInput(input: string): Promise<AnalysisResult> {
  const response = await fetch('/api/ai/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to analyze input');
  }

  return await response.json();
}

/**
 * 调用智谱绘画 API (CogView) 生成像素艺术
 */
export async function generatePixelArt(description: string): Promise<string> {
  const response = await fetch('/api/ai/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ description }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate image');
  }

  const data = await response.json();
  return data.imageUrl;
}

/**
 * 生成 NPC 对话（可选功能）
 */
export async function generateNPCChat(
  npcName: string,
  personality: string,
  context: string
): Promise<string> {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ npcName, personality, context }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Failed to generate chat');
  }

  const data = await response.json();
  return data.message;
}
