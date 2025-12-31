/**
 * Mock 数据用于测试 UI（无需 API Key）
 */

import { GameObject } from '@/types';

export const mockObjects: GameObject[] = [
  {
    id: 'mock_1',
    type: 'building' as const,
    name: '全家便利店',
    position: { x: 50, y: 50, gridX: 50, gridY: 50 },
    visualDescription: '蓝白相间的便利店，温暖的灯光，门口有橘猫',
    imageUrl: '', // Empty to show placeholder
    createdAt: new Date('2025-12-31'),
    visitCount: 0,
  },
  {
    id: 'mock_2',
    type: 'scenery' as const,
    name: '大榕树',
    position: { x: 55, y: 50, gridX: 55, gridY: 50 },
    visualDescription: '图书馆旁边的大榕树，夏天有很多学生在树下乘凉',
    imageUrl: '',
    createdAt: new Date('2025-12-30'),
    visitCount: 3,
  },
  {
    id: 'mock_3',
    type: 'building' as const,
    name: '第二食堂',
    position: { x: 60, y: 55, gridX: 60, gridY: 55 },
    visualDescription: '三层楼高的食堂，红色砖墙，有很大的招牌',
    imageUrl: '',
    createdAt: new Date('2025-12-29'),
    visitCount: 12,
  },
];

/**
 * 初始化 mock 数据到 store（用于开发测试）
 */
export function initMockData() {
  if (typeof window === 'undefined') return;

  const hasMockData = localStorage.getItem('pixel_re_life_mock_initialized');
  if (!hasMockData) {
    console.log('🎮 初始化 Mock 数据...');
    localStorage.setItem('pixel_re_life_mock_initialized', 'true');
  }
}

/**
 * 模拟 AI 分析结果
 */
export function mockAnalyzeInput(input: string) {
  return {
    type: 'building',
    name: '测试建筑',
    visualDescription: input,
    diaryEntry: '今天发现了这个有趣的地方！',
    npcs: [],
  };
}

/**
 * 模拟图片生成（返回占位图 URL）
 */
export function mockGenerateImage() {
  // 返回一个简单的占位图
  return 'data:image/svg+xml,' + encodeURIComponent(`
    <svg width="200" height="200" xmlns="http://www.w3.org/2000/svg">
      <rect width="200" height="200" fill="#5D8F4E"/>
      <text x="50%" y="50%" font-size="20" text-anchor="middle" dy=".3em" fill="#fff">
        🏠 像素图
      </text>
    </svg>
  `);
}
