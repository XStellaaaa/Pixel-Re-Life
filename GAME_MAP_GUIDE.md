# GameMap 组件使用指南

## 📋 组件概述

`GameMap` 是项目的核心地图组件，使用 HTML5 Canvas 绘制像素风格的游戏地图。

## 🎯 功能特性

### 当前已实现
- ✅ 基础地图渲染（100x100 网格）
- ✅ 草地层渲染
- ✅ 道路层渲染（基于 SUAT 拓扑）
- ✅ 用户对象渲染（建筑、NPC、风景、设施）
- ✅ 网格线（调试用）
- ✅ 加载状态显示
- ✅ 信息面板（显示对象数量）
- ✅ 快捷控制按钮

### 待实现
- ⏳ 相机控制（拖拽、缩放）
- ⏳ 点击交互（选择/放置建筑）
- ⏳ 迷雾系统
- ⏳ 动画效果
- ⏳ 性能优化（虚拟渲染）

---

## 📂 文件结构

```
src/components/map/
├── GameMap.tsx        # 主地图组件
├── MapControls.tsx    # 控制按钮组件
└── index.ts          # 导出索引
```

---

## 🎨 使用方式

### 基础使用

```tsx
import GameMap from '@/components/map/GameMap';

export default function Page() {
  return <GameMap />;
}
```

### 与 Zustand Store 集成

`GameMap` 自动从 Zustand store 读取数据：

```typescript
import { useStore } from '@/lib/store';

const objects = useStore((state) => state.objects);
const mapState = useStore((state) => state.mapState);
```

---

## 🔧 组件 API

### GameMap Props

当前版本无需 props，所有数据通过 Zustand store 共享。

### MapControls

提供快捷按钮：
- **🔨 建造模式** - 跳转到 `/test/builder`
- **ℹ️ 帮助** - 显示帮助信息（待实现）

---

## 🎮 渲染层次

地图按以下顺序渲染（从底到顶）：

1. **Layer 0: 草地层** - 全局绿色背景
2. **Layer 1: 道路层** - 从 `initialRoadmap.ts` 读取
3. **Layer 2: 对象层** - 用户创建的建筑和对象
4. **Layer 3: 网格层** - 调试用的网格线
5. **UI 层** - 信息面板和控制按钮

---

## 🚀 扩展指南

### 添加新的交互

1. **点击事件**
```typescript
const handleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
  const canvas = canvasRef.current;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  
  // 转换为网格坐标
  const gridX = Math.floor(x / TILE_SIZE);
  const gridY = Math.floor(y / TILE_SIZE);
  
  console.log(`Clicked: ${gridX}, ${gridY}`);
};
```

2. **拖拽地图**
```typescript
const [isDragging, setIsDragging] = useState(false);
const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

// 在 canvas 上添加 onMouseDown, onMouseMove, onMouseUp
```

3. **缩放地图**
```typescript
const handleWheel = (event: React.WheelEvent<HTMLCanvasElement>) => {
  event.preventDefault();
  const zoomDelta = event.deltaY > 0 ? -0.1 : 0.1;
  // 更新 zoom
};
```

### 自定义渲染层

创建新的渲染函数：

```typescript
function drawFogOfWar(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
  // 绘制迷雾
}

// 在主渲染函数中调用
drawFogOfWar(ctx);
```

---

## 🐛 调试技巧

### 启用/禁用网格

在 `GameMap.tsx` 中注释掉 `drawGrid(ctx)` 即可禁用网格。

### 查看对象数据

打开浏览器控制台：

```javascript
// 在控制台中
window.store = import('@/lib/store').then(m => m.useStore.getState())
```

### 检查 Canvas 性能

```javascript
const canvas = document.querySelector('canvas');
console.log('Canvas size:', canvas.width, canvas.height);
```

---

## 📊 性能优化建议

### 1. 使用 OffscreenCanvas

```typescript
const offscreen = new OffscreenCanvas(width, height);
const offscreenCtx = offscreen.getContext('2d');
// 在离屏 canvas 上渲染
```

### 2. 虚拟渲染（只渲染可见区域）

```typescript
const visibleTiles = calculateVisibleTiles(camera);
visibleTiles.forEach(tile => drawTile(ctx, tile));
```

### 3. 缓存静态层

```typescript
// 草地和道路层不会变化，可以缓存为图片
const cachedLayer = cacheLayer(grassLayer);
ctx.drawImage(cachedLayer, 0, 0);
```

---

## 🔗 相关文件

- **`src/lib/constants.ts`** - 地图常量（TILE_SIZE, GRID_WIDTH 等）
- **`src/lib/map/initialRoadmap.ts`** - 道路拓扑数据
- **`src/lib/store.ts`** - 全局状态管理
- **`src/types/index.ts`** - 类型定义

---

## 📝 开发计划

- [ ] 实现相机拖拽
- [ ] 实现地图缩放
- [ ] 添加点击交互
- [ ] 实现对象放置
- [ ] 添加迷雾系统
- [ ] 性能优化

---

**最后更新：** 2025-12-31
**组件状态：** ✅ 基础版本可用
