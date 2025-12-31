import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
 * Analyze natural language input using GPT-4o
 * Extracts entities and classifies intent for building creation
 */
export async function analyzeUserInput(input: string): Promise<AnalysisResult> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are a game master for a pixel art life simulation game. Analyze user input and extract:
1. Object type (building, npc, scenery, facility)
2. Name of the place/object
3. Visual description for pixel art generation (isometric, Stardew Valley style)
4. A short diary entry capturing the emotion/mood
5. Any NPCs mentioned (name and brief description)

Return ONLY valid JSON in this format:
{
  "type": "building" | "npc" | "scenery" | "facility",
  "name": "string",
  "visualDescription": "string",
  "diaryEntry": "string",
  "npcs": [{"name": "string", "description": "string"}]
}`,
        },
        {
          role: 'user',
          content: input,
        },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
  });

  const content = response.choices[0]?.message?.content || '{}';
  return JSON.parse(content) as AnalysisResult;
}

/**
 * Generate pixel art asset using DALL-E 3
 */
export async function generatePixelArt(description: string): Promise<string> {
  const prompt = `Generate a single **pixel art game asset** in the style of Stardew Valley or 16-bit RPGs. Subject: **${description}**. View: **Isometric (2.5D)** or slightly top-down suitable for a tile map. Background: **Solid White (#FFFFFF)** (for easy removal). Lighting: Bright and sunny. Do not include text or UI elements. Keep the design simple and clean.`;

  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt,
    n: 1,
    size: '1024x1024',
    quality: 'standard',
  });

  return response.data[0]?.url || '';
}

/**
 * Generate NPC chat response
 */
export async function generateNPCChat(
  npcName: string,
  personality: string,
  context: string
): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: `You are ${npcName}, a NPC in a cozy pixel art life simulation game. Your personality: ${personality}. Generate a short, warm greeting or response (max 20 words) that matches your character.`,
      },
      {
        role: 'user',
        content: context,
      },
    ],
    max_tokens: 50,
    temperature: 0.8,
  });

  return response.choices[0]?.message?.content || 'Hello!';
}

/**
 * Generate initial diary entry for a location
 */
export async function generateDiaryEntry(
  locationName: string,
  userDescription: string
): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'You are writing a short, nostalgic diary entry (max 30 words) for a life simulation game. Capture the mood and emotion of visiting this place.',
      },
      {
        role: 'user',
        content: `Location: ${locationName}\nDescription: ${userDescription}`,
      },
    ],
    max_tokens: 80,
    temperature: 0.7,
  });

  return response.choices[0]?.message?.content || '';
}
