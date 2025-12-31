# 地图显示问题排查指南

## 问题描述
点击"开始探索"后，只显示绿色页面，没有道路和其他元素。

## 可能的原因

### 1. 道路数据未加载 ✅ 已修复
**问题：** `drawRoadLayer` 使用动态导入，但异步加载导致 Canvas 渲染时数据还未准备好。

**解决方案：** 
- 使用 `useState` 存储 `roadmapData`
- 在数据加载完成后重新渲染 Canvas
- 添加加载状态显示道路数量

### 2. Canvas 尺寸问题
**检查：** 打开浏览器控制台（F12），查看是否有 Canvas 相关错误。

**验证：**
```javascript
// 在控制台执行
const canvas = document.querySelector('canvas');
console.log('Canvas size:', canvas?.width, canvas?.height);
// 应该显示: 6400 6400 (100 * 64)
```

### 3. 道路数据为空
**检查：** 查看左上角信息面板是否显示道路数量。

**预期：** `道路: XXX 块`（应该有几百块道路）

**如果显示 `道路: 0 块`：**
- 检查 `src/lib/map/initialRoadmap.ts` 是否正确导出
- 查看浏览器控制台是否有导入错误

---

## 快速修复步骤

### 步骤 1：清除缓存并重启
```bash
# 停止开发服务器 (Ctrl+C)

# 清除 Next.js 缓存
rm -rf .next

# 重新启动
npm run dev
```

### 步骤 2：检查浏览器控制台
1. 按 F12 打开开发者工具
2. 切换到 Console 标签
3. 查看是否有红色错误信息
4. 切换到 Network 标签
5. 刷新页面，查看是否有文件加载失败（404）

### 步骤 3：验证数据加载
在浏览器控制台执行：
```javascript
// 检查 Canvas
const canvas = document.querySelector('canvas');
console.log('Canvas:', canvas);
console.log('Size:', canvas?.width, 'x', canvas?.height);

// 应该显示：
// Canvas: <canvas width="6400" height="6400">
// Size: 6400 x 6400
```

---

## 预期的正常显示

### 加载完成后应该看到：
1. ✅ 绿色草地背景（主要颜色）
2. ✅ 灰色道路网络（十字形状）
3. ✅ 左上角信息面板
4. ✅ 右下角控制按钮
5. ✅ 底部提示（如果还没有对象）

### 信息面板应该显示：
```
Pixel Re-Life
对象: 0 | 地图: 100x100
道路: 215 块
```

---

## 当前修复内容

### GameMap.tsx 更新
- ✅ 添加 `roadmapData` 状态
- ✅ 使用 `useEffect` 异步加载道路数据
- ✅ 道路加载完成后自动重新渲染
- ✅ 添加道路数量显示

### 关键代码变更
```typescript
// 新增状态
const [roadmapData, setRoadmapData] = useState<any[]>([]);

// 异步加载
useEffect(() => {
  import('@/lib/map/initialRoadmap').then((module) => {
    setRoadmapData(module.INITIAL_ROADMAP);
  });
}, []);

// 条件渲染
if (roadmapData.length > 0) {
  drawRoadLayer(ctx, roadmapData);
}
```

---

## 仍然有问题？

### 收集诊断信息
1. 截图浏览器控制台（Console 和 Network 标签）
2. 复制任何红色错误信息
3. 检查 Node.js 版本：`node -v`
4. 检查 npm 版本：`npm -v`

### 调试模式
在浏览器控制台执行：
```javascript
// 查看所有加载的模块
performance.getEntriesByType('resource')
  .filter(r => r.name.includes('initialRoadmap'))
  .forEach(r => console.log(r.name, r));

// 查看 Zustand store 状态
import('@/lib/store').then(({ useStore }) => {
  const state = useStore.getState();
  console.log('Store state:', state);
});
```

---

## 重新应用修复

如果文件没有自动更新，手动检查 `src/components/map/GameMap.tsx`：

1. 确认第 18 行有：
   ```typescript
   const [roadmapData, setRoadmapData] = useState<any[]>([]);
   ```

2. 确认第 25-30 行有：
   ```typescript
   useEffect(() => {
     import('@/lib/map/initialRoadmap').then((module) => {
       setRoadmapData(module.INITIAL_ROADMAP);
     });
   }, []);
   ```

3. 确认第 93-95 行有：
   ```typescript
   if (roadmapData.length > 0) {
     drawRoadLayer(ctx, roadmapData);
   }
   ```

---

**最后更新：** 2025-12-31
**修复状态：** ✅ 已完成
