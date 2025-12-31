# Pixel Re-Life - 项目结构说明

## 📁 目录结构

```
Pixel-Re-Life/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx           # 全局布局
│   │   ├── page.tsx             # 首页（含 onboarding）
│   │   └── globals.css          # 全局样式和 Tailwind 配置
│   │
│   ├── components/              # React 组件
│   │   ├── map/                 # 地图相关组件
│   │   │   ├── GameMap.tsx     # 主地图组件（Canvas 容器）
│   │   │   ├── TileLayer.tsx   # 瓦片渲染层
│   │   │   └── ObjectLayer.tsx # 对象渲染层
│   │   │
│   │   ├── builder/             # 建造系统组件
│   │   │   ├── BuilderModal.tsx      # 建造模态框
│   │   │   ├── GuidedBuilder.tsx     # 向导模式
│   │   │   └── AIBuilder.tsx         # AI 直觉模式
│   │   │
│   │   ├── modals/              # 各种模态框
│   │   │   ├── MemoryModal.tsx       # 记忆面板
│   │   │   ├── RoutesModal.tsx       # 路线管理
│   │   │   └── CompendiumModal.tsx   # 图鉴界面
│   │   │
│   │   ├── routes/              # 路线系统
│   │   │   ├── RouteCreator.tsx      # 路线创建器
│   │   │   └── RouteDisplay.tsx      # 路线显示
│   │   │
│   │   ├── compendium/          # 图鉴系统
│   │   │   └── CompendiumGrid.tsx   # 图鉴网格
│   │   │
│   │   └── ui/                  # 通用 UI 组件
│   │       ├── PixelButton.tsx       # 像素风格按钮
│   │       ├── PixelCard.tsx         # 像素风格卡片
│   │       └── DialogBox.tsx         # 对话框
│   │
│   ├── lib/                     # 核心库和工具
│   │   ├── ai/                 # AI 服务集成
│   │   │   └── openai.ts       # OpenAI API 封装
│   │   │
│   │   ├── db/                 # 数据库层
│   │   │   └── supabase.ts     # Supabase 客户端和类型
│   │   │
│   │   ├── map/                # 地图逻辑
│   │   │   └── initialRoadmap.ts  # 初始道路拓扑
│   │   │
│   │   ├── constants.ts        # 游戏常量（颜色、尺寸等）
│   │   └── store.ts            # Zustand 全局状态管理
│   │
│   ├── hooks/                   # 自定义 React Hooks
│   │   ├── useMapControls.ts   # 地图控制（拖拽、缩放）
│   │   ├── useCanvas.ts        # Canvas 相关逻辑
│   │   └── useGameState.ts     # 游戏状态同步
│   │
│   ├── types/                   # TypeScript 类型定义
│   │   └── index.ts            # 所有核心类型
│   │
│   └── utils/                   # 工具函数
│       ├── canvas.ts           # Canvas 绘图工具
│       ├── grid.ts             # 网格计算工具
│       └── image.ts            # 图片处理工具
│
├── public/                      # 静态资源
│   └── assets/
│       ├── sprites/            # 像素精灵图
│       ├── tiles/              # 瓦片图片
│       └── sounds/             # 音效文件
│
├── package.json                 # 项目依赖
├── tsconfig.json               # TypeScript 配置
├── tailwind.config.ts          # Tailwind CSS 配置
├── next.config.js              # Next.js 配置
└── .env.example                # 环境变量模板

```

---

## 🎯 核心文件说明

### 类型系统 ([src/types/index.ts](src/types/index.ts))
- **Position / GridPosition**: 坐标系统
- **Tile**: 地图瓦片类型
- **GameObject**: 游戏对象（建筑、NPC、风景）
- **Memory**: 记录/日记
- **Route**: 路线系统
- **UIState**: UI 状态管理

### AI 集成 ([src/lib/ai/openai.ts](src/lib/ai/openai.ts))
- `analyzeUserInput()`: GPT-4o NER 和意图分类
- `generatePixelArt()`: DALL-E 3 生成像素资产
- `generateNPCChat()`: NPC 对话生成
- `generateDiaryEntry()`: 日记生成

### 地图系统 ([src/lib/map/initialRoadmap.ts](src/lib/map/initialRoadmap.ts))
- 定义 SUAT 校园初始道路拓扑
- 提供 `getTileType()` 和 `getRoadConnections()` 工具函数

### 状态管理 ([src/lib/store.ts](src/lib/store.ts))
- 使用 Zustand 管理全局状态
- 包含：地图状态、对象列表、路线、UI 状态、访问统计

### 样式系统 ([src/app/globals.css](src/app/globals.css))
- 自定义 Tailwind 组件类（`.pixel-btn`, `.pixel-card` 等）
- 像素字体导入（Press Start 2P, DotGothic16）
- CSS 动画（打字机效果、浮动效果）

---

## 🚀 开发流程建议

### Phase 1: 基础地图 (Foundation)
1. ✅ 项目初始化和类型定义
2. 实现 `GameMap.tsx` - 基于 React-Konva 的 Canvas 容器
3. 实现 `TileLayer.tsx` - 渲染草地和道路
4. 实现拖拽和缩放功能

### Phase 2: 建造系统 (Builder)
1. 实现 `GuidedBuilder.tsx` - 表单式建造
2. 实现 `AIBuilder.tsx` - AI 直觉模式
3. 集成 OpenAI API
4. 生成并存储对象到 Zustand store

### Phase 3: 交互系统 (Interaction)
1. 实现点击检测（坐标转换）
2. 实现 `MemoryModal.tsx` - 查看/添加日记
3. 实现访问统计和图表（Recharts）

### Phase 4: 路线与图鉴 (Meta-Game)
1. 实现路线创建器
2. 实现路线显示（虚线连接）
3. 实现图鉴网格和过滤

### Phase 5: 持久化 (Persistence)
1. 集成 Supabase
2. 实现数据同步（localStorage + Supabase）
3. 处理图片上传到 Supabase Storage

---

## 🛠️ 技术栈总结

| 层级 | 技术选择 | 理由 |
|------|---------|------|
| **前端框架** | Next.js 14 (App Router) | 现代 React 框架，SEO 友好 |
| **样式** | Tailwind CSS | 快速构建，自定义主题 |
| **Canvas** | React-Konva | React 友好的 Canvas 库 |
| **状态管理** | Zustand | 轻量级，TypeScript 友好 |
| **AI** | OpenAI GPT-4o + DALL-E 3 | 强大的 NLP 和图像生成 |
| **数据库** | Supabase | PostgreSQL + 实时订阅 |
| **图表** | Recharts | React 原生图表库 |

---

## 📝 待创建的组件清单

### 优先级 P0 (核心功能)
- [ ] `GameMap.tsx` - 主地图
- [ ] `TileLayer.tsx` - 瓦片层
- [ ] `BuilderModal.tsx` - 建造模态框
- [ ] `MemoryModal.tsx` - 记忆面板

### 优先级 P1 (重要功能)
- [ ] `GuidedBuilder.tsx` - 向导建造
- [ ] `AIBuilder.tsx` - AI 建造
- [ ] `RouteCreator.tsx` - 路线创建
- [ ] `CompendiumModal.tsx` - 图鉴

### 优先级 P2 (增强功能)
- [ ] `ObjectLayer.tsx` - 对象渲染层
- [ ] NPC 聊天系统
- [ ] 迷雾系统（Fog of War）
- [ ] 音效系统

---

## 🎮 下一步行动

1. 安装依赖：`npm install`
2. 配置环境变量：复制 `.env.example` 为 `.env.local`
3. 启动开发服务器：`npm run dev`
4. 开始实现核心地图组件

准备好开始实现了吗？告诉我你想先从哪个模块开始！
