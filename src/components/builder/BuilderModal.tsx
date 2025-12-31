'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import AIBuilder from './AIBuilder';
import GuidedBuilder from './GuidedBuilder';
import { GameObject } from '@/types';

interface BuilderModalProps {
  onClose: () => void;
  onObjectCreated?: (object: GameObject) => void;
}

type BuilderMode = 'menu' | 'ai' | 'guided';

export default function BuilderModal({ onClose, onObjectCreated }: BuilderModalProps) {
  const [mode, setMode] = useState<BuilderMode>('menu');
  const closeModal = useStore((state) => state.closeModal);

  const handleObjectCreated = (object: GameObject) => {
    if (onObjectCreated) {
      onObjectCreated(object);
    }
  };

  const handleClose = () => {
    closeModal();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-dark/60 flex items-center justify-center z-50 p-4">
      <div className="pixel-modal max-w-lg w-full fade-in">
        {/* Menu - Select Builder Mode */}
        {mode === 'menu' && (
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
              <h2 className="font-pixel text-xl text-grass mb-3">建造模式</h2>
              <p className="font-dot text-sm text-dark/70">
                选择你的建造方式
              </p>
            </div>

            {/* Mode Selection */}
            <div className="space-y-4">
              {/* AI Intuition Mode */}
              <button
                onClick={() => setMode('ai')}
                className="w-full pixel-card p-6 text-left hover:border-grass hover:bg-grass/5 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">
                    🤖
                  </div>
                  <div className="flex-1">
                    <h3 className="font-pixel text-sm text-grass mb-2">AI 直觉模式</h3>
                    <p className="font-dot text-xs text-dark/70 leading-relaxed">
                      用自然语言描述，AI 自动识别建筑、NPC 和细节。最快最直观！
                    </p>
                  </div>
                </div>
              </button>

              {/* Guided Mode */}
              <button
                onClick={() => setMode('guided')}
                className="w-full pixel-card p-6 text-left hover:border-grass hover:bg-grass/5 transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl group-hover:scale-110 transition-transform">
                    📝
                  </div>
                  <div className="flex-1">
                    <h3 className="font-pixel text-sm text-grass mb-2">向导模式</h3>
                    <p className="font-dot text-xs text-dark/70 leading-relaxed">
                      逐步填写类型、名称和描述，精确控制生成结果。
                    </p>
                  </div>
                </div>
              </button>
            </div>

            {/* Cancel Button */}
            <button
              onClick={handleClose}
              className="pixel-btn-secondary w-full"
            >
              取消
            </button>
          </div>
        )}

        {/* AI Builder */}
        {mode === 'ai' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setMode('menu')}
                className="font-dot text-xs text-wood hover:text-grass transition-colors"
              >
                ← 返回
              </button>
              <h3 className="font-pixel text-sm text-grass">🤖 AI 直觉模式</h3>
              <div className="w-12" />
            </div>
            <AIBuilder onClose={handleClose} onGenerated={handleObjectCreated} />
          </div>
        )}

        {/* Guided Builder */}
        {mode === 'guided' && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={() => setMode('menu')}
                className="font-dot text-xs text-wood hover:text-grass transition-colors"
              >
                ← 返回
              </button>
              <h3 className="font-pixel text-sm text-grass">📝 向导模式</h3>
              <div className="w-12" />
            </div>
            <GuidedBuilder onClose={handleClose} onGenerated={handleObjectCreated} />
          </div>
        )}
      </div>
    </div>
  );
}
