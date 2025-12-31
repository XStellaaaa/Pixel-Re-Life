/**
 * Client-side AI functions using API routes
 * These call the Next.js API routes to keep API keys secure on the server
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
 * Analyze natural language input using GPT-4o
 * Calls the API route to extract entities and classify intent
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
 * Generate pixel art asset using DALL-E 3
 * Calls the API route to generate the image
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
