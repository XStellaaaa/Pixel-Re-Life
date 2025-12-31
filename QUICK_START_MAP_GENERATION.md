# 🗺️ Map Generation Quick Start

## 快速生成真实道路地图

### 步骤 1: 安装 Python 依赖

```bash
pip install -r scripts/requirements.txt
```

或直接安装：
```bash
pip install requests
```

### 步骤 2: 运行脚本生成地图

```bash
python scripts/generate_map.py
```

### 步骤 3: 查看输出

脚本会自动生成两个文件：

1. **`src/lib/map/initial_roadmap.json`** - JSON 格式数据
2. **`src/lib/map/initialRoadmap.ts`** - TypeScript 常量（供前端使用）

### 步骤 4: 刷新浏览器

地图数据已更新！刷新浏览器即可看到新的道路网络。

---

## 📊 预期输出示例

```
============================================================
Pixel Re-Life - Map Generation Script
============================================================

Fetching OSM data around (22.799842, 113.968456) within 1000m radius...
Successfully fetched 1234 OSM elements
Extracted 856 nodes and 42 ways
Generating roadmap tiles...
Processed 42 ways, skipped 0 ways
Generated 261 unique road tiles
Saved roadmap to src/lib/map/initialRoadmap.ts
Generated TypeScript file: src/lib/map/initialRoadmap.ts

============================================================
Map generation completed successfully!
============================================================
Statistics:
   - Center: 22.799842, 113.968456
   - Radius: 1000m
   - Tile size: 10m
   - Map size: 100x100
   - Total road tiles: 261
   - Output: src/lib/map/initialRoadmap.json
```

---

## 🎯 自定义配置

编辑 `scripts/generate_map.py` 中的配置：

```python
# 修改中心坐标（其他位置）
CENTER_LAT = 22.800000  # 目标纬度
CENTER_LON = 113.970000  # 目标经度

# 修改地图范围
RADIUS = 1500  # 增大到 1500 米

# 修改瓦片大小
TILE_SIZE = 5  # 更精细的瓦片（5米）

# 修改地图尺寸
MAP_SIZE = 200  # 更大的地图（200x200）
```

---

## 🔄 工作流程

```
真实世界道路 (OSM)
    ↓
[运行脚本]
    ↓
initialRoadmap.ts
    ↓
前端 GameMap 组件
    ↓
像素地图显示
```

---

## ⚠️ 常见问题

### 1. 网络错误

**错误：** `Failed to fetch OSM data`

**解决：**
- 检查网络连接
- 确认可以访问 http://overpass-api.de
- 等待几分钟后重试（API 限流）

### 2. 没有生成道路

**可能原因：**
- 坐标位置没有道路数据
- 半径太小

**解决：**
```python
RADIUS = 2000  # 增大半径到 2000 米
```

### 3. 道路位置不对

**解决：**
验证坐标是否正确：
```python
# SUAT 深圳理工大学
CENTER_LAT = 22.799842
CENTER_LON = 113.968456
```

---

## 📝 技术细节

### 坐标转换流程

1. **经纬度 → 米**
   ```
   x_meters = (lon - center_lon) * 111000 * cos(lat)
   y_meters = (lat - center_lat) * 111000
   ```

2. **米 → 网格**
   ```
   grid_x = floor((x_meters + offset) / TILE_SIZE)
   grid_y = floor((y_meters + offset) / TILE_SIZE)
   ```

3. **Bresenham 填充**
   - 连接道路节点
   - 填补空隙
   - 生成连续路径

---

## 🚀 下一步

生成真实地图后：

1. **查看效果** - 刷新浏览器查看新地图
2. **调整配置** - 根据需要修改参数
3. **添加细节** - 手动添加建筑、NPC 等

---

**准备好生成你的第一张真实地图了吗？** 🗺️✨

运行：`python scripts/generate_map.py`
