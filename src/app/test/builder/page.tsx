'use client';

import { useState } from 'react';
import BuilderModal from '@/components/builder/BuilderModal';
import { useStore } from '@/lib/store';
import { GameObject } from '@/types';

export default function BuilderTestPage() {
  const [showBuilder, setShowBuilder] = useState(false);
  const objects = useStore((state) => state.objects);

  return (
    <div className="min-h-screen bg-paper p-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="font-pixel text-3xl text-grass mb-2">
              Pixel Re-Life
            </h1>
            <p className="font-dot text-dark/70">
              AI 建造测试页面
            </p>
          </div>
          <a
            href="/"
            className="pixel-btn-secondary px-4 py-2 text-sm"
          >
            ← 返回地图
          </a>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto">
        {/* Control Panel */}
        <div className="pixel-card p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-pixel text-lg text-dark mb-2">建造控制台</h2>
              <p className="font-dot text-sm text-dark/60">
                已创建对象: {objects.length}
              </p>
            </div>
            <button
              onClick={() => setShowBuilder(true)}
              className="pixel-btn-primary px-6 py-4"
            >
              🏗️ 开始建造
            </button>
          </div>
        </div>

        {/* Objects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {objects.length === 0 ? (
            <div className="col-span-full pixel-card p-12 text-center">
              <p className="font-pixel text-sm text-dark/50 mb-2">
                暂无对象
              </p>
              <p className="font-dot text-xs text-dark/40">
                点击"开始建造"创建你的第一个像素建筑
              </p>
            </div>
          ) : (
            objects.map((obj) => (
              <ObjectCard key={obj.id} object={obj} />
            ))
          )}
        </div>
      </div>

      {/* Builder Modal */}
      {showBuilder && (
        <BuilderModal
          onClose={() => setShowBuilder(false)}
        />
      )}
    </div>
  );
}

function ObjectCard({ object }: { object: GameObject }) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="pixel-card p-4 hover:border-grass transition-colors">
      {/* Image */}
      <div className="aspect-square bg-grass/10 mb-3 flex items-center justify-center overflow-hidden">
        {object.imageUrl && !imageError ? (
          <img
            src={object.imageUrl}
            alt={object.name}
            className="w-full h-full object-cover"
            style={{ imageRendering: 'pixelated' }}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="text-6xl">
            {object.type === 'building' && '🏠'}
            {object.type === 'npc' && '👤'}
            {object.type === 'scenery' && '🌳'}
            {object.type === 'facility' && '🚩'}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="font-pixel text-xs text-dark leading-tight">
            {object.name}
          </h3>
          <span className="text-xs">
            {object.type === 'building' && '🏠'}
            {object.type === 'npc' && '👤'}
            {object.type === 'scenery' && '🌳'}
            {object.type === 'facility' && '🚩'}
          </span>
        </div>

        <p className="font-dot text-xs text-dark/60 line-clamp-2">
          {object.visualDescription}
        </p>

        <div className="flex items-center justify-between pt-2 border-t-2 border-wood/20">
          <span className="font-dot text-xs text-dark/50">
            光顾 {object.visitCount} 次
          </span>
          <span className="font-dot text-xs text-dark/40">
            {new Date(object.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </div>
  );
}
