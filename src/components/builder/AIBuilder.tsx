'use client';

import { useState } from 'react';
import { analyzeUserInput, generatePixelArt } from '@/lib/ai/zhipu';
import { useStore } from '@/lib/store';
import { GameObject, ObjectType } from '@/types';

interface AIBuilderProps {
  onClose: () => void;
  onGenerated: (object: GameObject) => void;
}

export default function AIBuilder({ onClose, onGenerated }: AIBuilderProps) {
  const [input, setInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');

  const addObject = useStore((state) => state.addObject);

  const handleSubmit = async () => {
    if (!input.trim()) return;

    setIsAnalyzing(true);
    setError('');
    setProgress('🤖 AI 正在理解你的描述...');

    try {
      // Step 1: Analyze user input with GPT-4o
      const analysis = await analyzeUserInput(input);

      setProgress('🎨 正在绘制像素艺术...');
      setIsAnalyzing(false);
      setIsGenerating(true);

      // Step 2: Generate pixel art with DALL-E 3
      const imageUrl = await generatePixelArt(analysis.visualDescription);

      // Step 3: Create game object
      const newObject: GameObject = {
        id: `obj_${Date.now()}`,
        type: analysis.type as ObjectType,
        name: analysis.name,
        position: {
          x: 50, // Default position (will be updated when placed on map)
          y: 50,
          gridX: 50,
          gridY: 50,
        },
        visualDescription: analysis.visualDescription,
        imageUrl,
        createdAt: new Date(),
        visitCount: 0,
      };

      // Add to store
      addObject(newObject);

      setProgress('✨ 建造完成！');

      // Notify parent component
      onGenerated(newObject);

      // Close after a short delay
      setTimeout(() => {
        onClose();
      }, 1500);

    } catch (err: any) {
      console.error('AI Builder error:', err);
      setError(err.message || 'AI 建造失败，请重试');
      setIsAnalyzing(false);
      setIsGenerating(false);
      setProgress('');
    }
  };

  const examples = [
    '北门的全家便利店，门口有只橘猫',
    '图书馆旁边的大榕树，适合午后乘凉',
    '第二食堂的三楼，有家很棒的奶茶店',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-pixel text-lg text-grass mb-2">AI 直觉模式</h2>
        <p className="font-dot text-sm text-dark/70">
          用自然语言描述你看到的地方，AI 会为你生成像素建筑
        </p>
      </div>

      {/* Input Area */}
      <div className="space-y-4">
        <div>
          <label className="font-dot text-sm font-bold text-dark mb-2 block">
            你发现了什么？
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="告诉我你看到了什么...&#10;&#10;例如：北门的全家便利店，门口有只橘猫，店员总是笑眯眯的。"
            className="pixel-input w-full h-32 resize-none text-sm"
            disabled={isAnalyzing || isGenerating}
          />
        </div>

        {/* Example Prompts */}
        <div className="space-y-2">
          <p className="font-dot text-xs text-dark/50">试试这些：</p>
          <div className="flex flex-wrap gap-2">
            {examples.map((example, idx) => (
              <button
                key={idx}
                onClick={() => setInput(example)}
                className="font-dot text-xs px-3 py-1 border-2 border-wood/30 rounded hover:border-grass hover:bg-grass/10 transition-colors"
                disabled={isAnalyzing || isGenerating}
              >
                {example}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Display */}
      {(isAnalyzing || isGenerating || progress) && (
        <div className="pixel-card p-4 bg-grass/10">
          <p className="font-dot text-sm text-center animate-pulse">
            {progress}
          </p>
          {(isAnalyzing || isGenerating) && (
            <div className="mt-3 h-2 bg-wood/20 rounded-full overflow-hidden">
              <div className="h-full bg-grass animate-[loading_1s_ease-in-out_infinite]" style={{ width: '60%' }} />
            </div>
          )}
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="pixel-card p-4 bg-alert/10 border-alert">
          <p className="font-dot text-sm text-alert">⚠️ {error}</p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={!input.trim() || isAnalyzing || isGenerating}
          className="pixel-btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isAnalyzing ? '分析中...' : isGenerating ? '生成中...' : '✨ 开始建造'}
        </button>
        <button
          onClick={onClose}
          disabled={isAnalyzing || isGenerating}
          className="pixel-btn-secondary flex-1 disabled:opacity-50"
        >
          取消
        </button>
      </div>

      {/* Info Box */}
      <div className="pixel-card p-3 bg-dark/5">
        <p className="font-dot text-xs text-dark/70 leading-relaxed">
          💡 <strong>提示：</strong>描述越详细，生成的效果越好。可以包括位置、外观、氛围、特别的NPC或物品。
        </p>
      </div>
    </div>
  );
}
