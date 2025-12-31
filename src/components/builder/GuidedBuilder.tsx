'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { GameObject, ObjectType, GuidedBuilderInput } from '@/types';
import { generatePixelArt } from '@/lib/ai/zhipu';

interface GuidedBuilderProps {
  onClose: () => void;
  onGenerated: (object: GameObject) => void;
}

export default function GuidedBuilder({ onClose, onGenerated }: GuidedBuilderProps) {
  const [formData, setFormData] = useState<GuidedBuilderInput>({
    type: ObjectType.BUILDING,
    name: '',
    description: '',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  const addObject = useStore((state) => state.addObject);

  const handleSubmit = async () => {
    if (!formData.name.trim() || !formData.description.trim()) {
      setError('请填写完整信息');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      // Generate pixel art based on name and description
      const prompt = `${formData.type} - ${formData.name}. ${formData.description}`;
      const imageUrl = await generatePixelArt(prompt);

      // Create game object
      const newObject: GameObject = {
        id: `obj_${Date.now()}`,
        type: formData.type,
        name: formData.name,
        position: {
          x: 50,
          y: 50,
          gridX: 50,
          gridY: 50,
        },
        visualDescription: formData.description,
        imageUrl,
        createdAt: new Date(),
        visitCount: 0,
      };

      addObject(newObject);
      onGenerated(newObject);

      // Close after success
      setTimeout(() => {
        onClose();
      }, 1000);

    } catch (err: any) {
      console.error('Guided Builder error:', err);
      setError(err.message || '生成失败，请重试');
    } finally {
      setIsGenerating(false);
    }
  };

  const objectTypes = [
    { value: ObjectType.BUILDING, label: '🏠 建筑', desc: '房屋、商店、食堂等' },
    { value: ObjectType.SCENERY, label: '🌳 风景', desc: '树木、花园、雕塑等' },
    { value: ObjectType.NPC, label: '👤 NPC', desc: '遇到的人物' },
    { value: ObjectType.FACILITY, label: '🚩 设施', desc: '公交站、垃圾桶等' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="font-pixel text-lg text-grass mb-2">向导模式</h2>
        <p className="font-dot text-sm text-dark/70">
          逐步填写信息，精确控制生成结果
        </p>
      </div>

      {/* Form */}
      <div className="space-y-4">
        {/* Object Type Selection */}
        <div>
          <label className="font-dot text-sm font-bold text-dark mb-2 block">
            选择类型
          </label>
          <div className="grid grid-cols-2 gap-2">
            {objectTypes.map((type) => (
              <button
                key={type.value}
                onClick={() => setFormData({ ...formData, type: type.value })}
                className={`pixel-card p-3 text-left transition-all ${
                  formData.type === type.value
                    ? 'border-grass bg-grass/10'
                    : 'hover:border-grass/50'
                }`}
                disabled={isGenerating}
              >
                <div className="font-dot text-sm font-bold">{type.label}</div>
                <div className="font-dot text-xs text-dark/60 mt-1">{type.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Name Input */}
        <div>
          <label className="font-dot text-sm font-bold text-dark mb-2 block">
            名称
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="例如：全家便利店"
            className="pixel-input w-full"
            disabled={isGenerating}
          />
        </div>

        {/* Description Input */}
        <div>
          <label className="font-dot text-sm font-bold text-dark mb-2 block">
            详细描述
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="描述外观、颜色、周围环境...&#10;&#10;例如：蓝色白色相间的便利店，门口有橘猫，晚上灯光温暖"
            className="pixel-input w-full h-32 resize-none text-sm"
            disabled={isGenerating}
          />
        </div>
      </div>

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
          disabled={isGenerating}
          className="pixel-btn-primary flex-1 disabled:opacity-50"
        >
          {isGenerating ? '生成中...' : '✨ 生成建筑'}
        </button>
        <button
          onClick={onClose}
          disabled={isGenerating}
          className="pixel-btn-secondary flex-1 disabled:opacity-50"
        >
          取消
        </button>
      </div>

      {/* Preview */}
      {formData.name && (
        <div className="pixel-card p-4 bg-dark/5">
          <p className="font-dot text-xs text-dark/50 mb-2">预览：</p>
          <p className="font-dot text-sm">
            <span className="font-bold">{objectTypes.find(t => t.value === formData.type)?.label}</span>
            <span className="mx-2">·</span>
            <span>{formData.name || '未命名'}</span>
          </p>
        </div>
      )}
    </div>
  );
}
