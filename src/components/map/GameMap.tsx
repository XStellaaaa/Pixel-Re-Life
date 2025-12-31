'use client';

import { useEffect, useRef, useState } from 'react';
import { useStore } from '@/lib/store';
import { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT, MIN_ZOOM, MAX_ZOOM } from '@/lib/constants';
import MapControls from './MapControls';

/**
 * GameMap 组件 - 基础地图渲染
 * 使用视口相机系统：Canvas尺寸 = 窗口尺寸，通过平移查看大地图
 * 支持鼠标拖拽和滚轮缩放
 */

interface CameraPosition {
  x: number;
  y: number;
}

export default function GameMap() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [roadmapData, setRoadmapData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [camera, setCamera] = useState<CameraPosition>({ x: 0, y: 0 });
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  // 交互状态
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [cameraStart, setCameraStart] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1.0);

  // 从 store 获取数据
  const objects = useStore((state) => state.objects);
  const updateMapState = useStore((state) => state.updateMapState);

  console.log('🎮 GameMap Component Rendered');

  // 加载道路数据
  useEffect(() => {
    console.log('📂 Starting to load roadmap data...');

    import('@/lib/map/initialRoadmap')
      .then((module) => {
        console.log('✅ Roadmap module loaded');
        console.log('📊 Roadmap length:', module.INITIAL_ROADMAP.length);

        setRoadmapData(module.INITIAL_ROADMAP);
        console.log('✅ Roadmap state updated');
      })
      .catch((err) => {
        console.error('❌ Failed to load roadmap:', err);
        setError('地图数据加载失败: ' + err.message);
      });
  }, []);

  // 初始化 Canvas（视口尺寸）
  useEffect(() => {
    console.log('🖼️ Canvas initialization effect triggered');

    const canvas = canvasRef.current;

    if (!canvas) {
      console.warn('⚠️ Canvas ref missing, skipping initialization');
      return;
    }

    console.log('✅ Canvas element found');

    try {
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('❌ Failed to get 2D context');
        setError('Canvas 初始化失败：无法获取2D上下文');
        return;
      }

      console.log('✅ 2D context acquired');

      // 计算世界尺寸
      const worldWidth = GRID_WIDTH * TILE_SIZE;
      const worldHeight = GRID_HEIGHT * TILE_SIZE;

      console.log(`🌍 World size: ${worldWidth}px x ${worldHeight}px`);

      // 设置 Canvas 尺寸为视口尺寸（窗口大小）
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      canvas.width = viewportWidth;
      canvas.height = viewportHeight;

      setViewportSize({ width: viewportWidth, height: viewportHeight });

      console.log(`✅ Canvas (viewport) size set: ${viewportWidth}px x ${viewportHeight}px`);

      // 计算初始相机位置（居中到世界中心）
      const initialCameraX = (worldWidth - viewportWidth) / 2;
      const initialCameraY = (worldHeight - viewportHeight) / 2;

      const newCamera = {
        x: Math.max(0, initialCameraX),
        y: Math.max(0, initialCameraY),
      };

      setCamera(newCamera);
      console.log('📷 Initial camera position:', newCamera);

      // 标记为已加载
      setIsLoaded(true);
      console.log('✅ isLoaded set to true');

      // 更新 store
      try {
        updateMapState({
          camera: {
            x: newCamera.x,
            y: newCamera.y,
            zoom: 1.0,
          },
        });
        console.log('✅ Camera state updated in store');
      } catch (err) {
        console.warn('⚠️ Camera update failed (non-critical):', err);
      }
    } catch (err: any) {
      console.error('❌ Canvas initialization error:', err);
      setError('Canvas 初始化错误: ' + (err?.message || '未知错误'));
    }
  }, [updateMapState]);

  // 绘制地图
  useEffect(() => {
    console.log('🎨 Map rendering effect triggered');
    console.log('📊 Current state:', {
      isLoaded,
      hasError: !!error,
      roadmapLength: roadmapData.length,
      objectsCount: objects.length,
      camera,
      viewportSize,
      scale,
    });

    if (!canvasRef.current) {
      console.warn('⚠️ Canvas ref missing, skipping draw cycle');
      return;
    }

    if (!isLoaded) {
      console.log('⏸️ Waiting for isLoaded...');
      return;
    }

    if (error) {
      console.log('⚠️ Error detected, skipping render');
      return;
    }

    console.log('✅ Starting map render...');

    setTimeout(() => {
      const canvas = canvasRef.current;
      if (!canvas) {
        console.warn('⚠️ Canvas ref lost during render');
        return;
      }

      try {
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          console.error('❌ Failed to get 2D context in render');
          return;
        }

        console.log('✅ Context acquired, starting draw operations');

        // 清空画布（视口尺寸）
        ctx.fillStyle = '#FDF6E3';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        console.log('✅ Viewport cleared');

        // 绘制调试十字线（屏幕中心）
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        ctx.strokeStyle = '#FF0000';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - 50, centerY);
        ctx.lineTo(centerX + 50, centerY);
        ctx.moveTo(centerX, centerY - 50);
        ctx.lineTo(centerX, centerY + 50);
        ctx.stroke();
        console.log('✅ Debug crosshair drawn at screen center');

        // 应用变换：缩放 + 相机平移
        ctx.save();

        // 1. 将原点移到屏幕中心
        ctx.translate(viewportSize.width / 2, viewportSize.height / 2);

        // 2. 应用缩放
        ctx.scale(scale, scale);

        // 3. 将原点移回左上角
        ctx.translate(-viewportSize.width / 2, -viewportSize.height / 2);

        // 4. 应用相机平移
        ctx.translate(-camera.x, -camera.y);

        console.log('📷 Transforms applied:', {
          scale,
          translate: { x: -camera.x, y: -camera.y },
        });

        // 绘制草地
        console.log('🌱 Drawing grass layer...');
        drawGrassLayer(ctx);
        console.log('✅ Grass layer drawn');

        // 绘制道路
        if (roadmapData.length > 0) {
          console.log(`🛣️ Drawing road layer (${roadmapData.length} tiles)...`);
          drawRoadLayer(ctx, roadmapData);
          console.log('✅ Road layer drawn');
        }

        // 绘制对象
        if (objects.length > 0) {
          console.log(`🏠 Drawing objects (${objects.length} items)...`);
          objects.forEach((obj) => {
            drawObject(ctx, obj);
          });
          console.log('✅ Objects drawn');
        }

        // 绘制网格
        console.log('📏 Drawing grid...');
        drawGrid(ctx);
        console.log('✅ Grid drawn');

        // 恢复坐标系
        ctx.restore();
        console.log('✅ Transforms restored');

        console.log('🎉 Map render complete!');
      } catch (err: any) {
        console.error('❌ Map rendering error:', err);
        setError('地图渲染错误: ' + (err?.message || '未知错误'));
      }
    }, 100);
  }, [isLoaded, objects, roadmapData, error, camera, viewportSize, scale]);

  // ========== 鼠标交互事件处理 ==========

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    setCameraStart({ x: camera.x, y: camera.y });
    console.log('🖱️ Mouse down, starting drag');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) {
      return;
    }

    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;

    setCamera({
      x: Math.max(0, cameraStart.x - deltaX / scale),
      y: Math.max(0, cameraStart.y - deltaY / scale),
    });

    console.log('🖱️ Dragging:', { deltaX, deltaY, scale });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    console.log('🖱️ Mouse up, drag ended');
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    console.log('🖱️ Mouse left canvas');
  };

  const handleWheel = (e: React.WheelEvent<HTMLCanvasElement>) => {
    e.preventDefault();

    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newScale = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, scale + delta));

    setScale(newScale);
    console.log('🔍 Zoom:', newScale);
  };

  // 缩放按钮处理
  const handleZoomIn = () => {
    const newScale = Math.min(MAX_ZOOM, scale + 0.2);
    setScale(newScale);
    console.log('🔍 Zoom in:', newScale);
  };

  const handleZoomOut = () => {
    const newScale = Math.max(MIN_ZOOM, scale - 0.2);
    setScale(newScale);
    console.log('🔍 Zoom out:', newScale);
  };

  // ========== 绘制函数 ==========

  /**
   * 绘制草地层
   */
  function drawGrassLayer(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = '#5D8F4E';

    // 计算可见区域（考虑缩放）
    const visibleWidth = viewportSize.width / scale;
    const visibleHeight = viewportSize.height / scale;

    const startX = Math.floor(camera.x / TILE_SIZE);
    const startY = Math.floor(camera.y / TILE_SIZE);
    const endX = Math.ceil((camera.x + visibleWidth) / TILE_SIZE);
    const endY = Math.ceil((camera.y + visibleHeight) / TILE_SIZE);

    for (let x = startX; x < endX && x < GRID_WIDTH; x++) {
      for (let y = startY; y < endY && y < GRID_HEIGHT; y++) {
        if (x >= 0 && y >= 0) {
          ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
      }
    }
  }

  /**
   * 绘制道路层
   */
  function drawRoadLayer(ctx: CanvasRenderingContext2D, roadmap: any[]) {
    ctx.fillStyle = '#696969';

    const visibleWidth = viewportSize.width / scale;
    const visibleHeight = viewportSize.height / scale;

    roadmap.forEach((tile) => {
      const x = tile.x * TILE_SIZE;
      const y = tile.y * TILE_SIZE;

      // 视口剔除
      if (
        x + TILE_SIZE < camera.x ||
        x > camera.x + visibleWidth ||
        y + TILE_SIZE < camera.y ||
        y > camera.y + visibleHeight
      ) {
        return;
      }

      ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = '#555';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, TILE_SIZE, TILE_SIZE);
      ctx.strokeStyle = '#777';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(x + TILE_SIZE / 2, y);
      ctx.lineTo(x + TILE_SIZE / 2, y + TILE_SIZE);
      ctx.stroke();
      ctx.setLineDash([]);
    });
  }

  /**
   * 绘制游戏对象
   */
  function drawObject(ctx: CanvasRenderingContext2D, obj: any) {
    const x = obj.position.gridX * TILE_SIZE;
    const y = obj.position.gridY * TILE_SIZE;

    if (obj.imageUrl) {
      const img = new Image();
      img.src = obj.imageUrl;
      img.onload = () => {
        const canvas = canvasRef.current;
        if (canvas) {
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.save();
            ctx.translate(viewportSize.width / 2, viewportSize.height / 2);
            ctx.scale(scale, scale);
            ctx.translate(-viewportSize.width / 2, -viewportSize.height / 2);
            ctx.translate(-camera.x, -camera.y);
            ctx.drawImage(img, x, y, TILE_SIZE, TILE_SIZE);
            ctx.restore();
          }
        }
      };
    } else {
      ctx.fillStyle = '#8B4513';
      const padding = 8;
      ctx.fillRect(x + padding, y + padding, TILE_SIZE - padding * 2, TILE_SIZE - padding * 2);
      ctx.strokeStyle = '#5D8F4E';
      ctx.lineWidth = 3;
      ctx.strokeRect(x + padding, y + padding, TILE_SIZE - padding * 2, TILE_SIZE - padding * 2);
      ctx.fillStyle = '#fff';
      ctx.font = '20px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let icon = '🏠';
      if (obj.type === 'npc') icon = '👤';
      if (obj.type === 'scenery') icon = '🌳';
      if (obj.type === 'facility') icon = '🚩';
      ctx.fillText(icon, x + TILE_SIZE / 2, y + TILE_SIZE / 2);
    }
  }

  /**
   * 绘制网格
   */
  function drawGrid(ctx: CanvasRenderingContext2D) {
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.lineWidth = 1;

    const visibleWidth = viewportSize.width / scale;
    const visibleHeight = viewportSize.height / scale;

    const startX = Math.floor(camera.x / TILE_SIZE);
    const startY = Math.floor(camera.y / TILE_SIZE);
    const endX = Math.ceil((camera.x + visibleWidth) / TILE_SIZE);
    const endY = Math.ceil((camera.y + visibleHeight) / TILE_SIZE);

    for (let x = startX; x <= endX && x <= GRID_WIDTH; x++) {
      if (x >= 0) {
        ctx.beginPath();
        ctx.moveTo(x * TILE_SIZE, camera.y);
        ctx.lineTo(x * TILE_SIZE, camera.y + visibleHeight);
        ctx.stroke();
      }
    }

    for (let y = startY; y <= endY && y <= GRID_HEIGHT; y++) {
      if (y >= 0) {
        ctx.beginPath();
        ctx.moveTo(camera.x, y * TILE_SIZE);
        ctx.lineTo(camera.x + visibleWidth, y * TILE_SIZE);
        ctx.stroke();
      }
    }
  }

  // ========== 渲染 ==========

  return (
    <div className="relative w-full h-screen bg-[#FDF6E3] overflow-hidden font-['DotGothic16']">
      {/* Layer 0: Canvas - 视口尺寸，支持交互 */}
      <canvas
        ref={canvasRef}
        width={viewportSize.width || window.innerWidth}
        height={viewportSize.height || window.innerHeight}
        className="absolute top-0 left-0 z-0 cursor-grab active:cursor-grabbing"
        style={{ imageRendering: 'pixelated' }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        onWheel={handleWheel}
      />

      {/* Layer 1: Loading Overlay */}
      {!isLoaded && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#FDF6E3]/95">
          <div className="text-center">
            <div className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-8 rounded-lg shadow-xl text-white">
              <h2 className="font-['Press_Start_2P'] text-yellow-400 text-2xl mb-6 tracking-widest animate-pulse">
                LOADING WORLD...
              </h2>
              <p className="text-xl leading-relaxed mb-4">正在初始化像素世界</p>
              <p className="text-lg text-gray-300">
                已加载 {roadmapData.length} 个道路瓦片
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Layer 2: Error Overlay */}
      {error && (
        <div className="absolute inset-0 z-[60] flex items-center justify-center bg-[#FDF6E3]">
          <div className="text-center">
            <div className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-8 rounded-lg shadow-xl text-white max-w-lg mx-4">
              <h2 className="font-['Press_Start_2P'] text-red-400 text-2xl mb-6">
                错误
              </h2>
              <p className="text-xl leading-relaxed mb-4">{error}</p>
              <p className="text-lg text-gray-300 mb-4">请查看控制台了解详细错误信息</p>
              <button
                onClick={() => window.location.reload()}
                className="bg-[#E67E22] hover:bg-[#D35400] text-white font-bold py-3 px-6 border-b-4 border-[#A04000] active:border-b-0 active:translate-y-1 transition-all rounded-lg"
              >
                重新加载
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Layer 3: Game UI */}
      {isLoaded && !error && (
        <div className="absolute inset-0 z-50 pointer-events-none">
          {/* 左上角：信息面板 */}
          <div className="absolute top-4 left-4 pointer-events-auto">
            <div className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-4 rounded-lg shadow-xl text-white">
              <h3 className="font-['Press_Start_2P'] text-yellow-400 text-lg mb-3 tracking-widest">
                Pixel Re-Life
              </h3>
              <p className="text-xl leading-relaxed mb-2">
                对象: {objects.length}
              </p>
              <p className="text-xl leading-relaxed mb-2">
                世界: {GRID_WIDTH}x{GRID_HEIGHT}
              </p>
              <p className="text-lg text-gray-300">
                道路: {roadmapData.length} 块
              </p>
              <div className="mt-3 pt-3 border-t border-gray-600">
                <p className="text-sm text-gray-400">
                  相机: ({Math.round(camera.x)}, {Math.round(camera.y)})
                </p>
                <p className="text-sm text-gray-400">
                  视口: {viewportSize.width}px × {viewportSize.height}px
                </p>
                <p className="text-sm text-gray-400">
                  缩放: {scale.toFixed(1)}x
                </p>
              </div>
            </div>
          </div>

          {/* 右侧：缩放控制按钮 */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-auto flex flex-col gap-2">
            <button
              onClick={handleZoomIn}
              className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-3 rounded-lg shadow-xl text-white hover:bg-[#34495E]/90 transition-colors"
              title="放大 (+)"
            >
              <span className="text-2xl font-bold">+</span>
            </button>
            <button
              onClick={handleZoomOut}
              className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-3 rounded-lg shadow-xl text-white hover:bg-[#34495E]/90 transition-colors"
              title="缩小 (-)"
            >
              <span className="text-2xl font-bold">−</span>
            </button>
          </div>

          {/* 右下角：控制按钮 */}
          <div className="absolute bottom-4 right-4 pointer-events-auto">
            <MapControls />
          </div>

          {/* 底部中央：提示 */}
          {objects.length === 0 && (
            <div className="absolute bottom-4 left-4 right-20 pointer-events-auto">
              <div className="bg-[#2C3E50]/90 border-4 border-[#8B4513] p-6 rounded-lg shadow-xl text-white text-center">
                <p className="font-['Press_Start_2P'] text-yellow-400 text-base mb-3">
                  🗺️ 地图已加载完成！
                </p>
                <p className="text-xl leading-relaxed mb-3">
                  拖动地图探索，滚动滚轮缩放
                </p>
                <p className="text-xl leading-relaxed">
                  点击右下角按钮开始建造你的第一个像素建筑
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
