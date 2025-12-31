// ==================== Core Types ====================

export interface Position {
  x: number;
  y: number;
}

export interface GridPosition extends Position {
  gridX: number;
  gridY: number;
}

// ==================== Map Types ====================

export enum TileType {
  GRASS = 'grass',
  ROAD = 'road',
  WATER = 'water',
  BUILDING = 'building',
}

export interface Tile {
  id: string;
  type: TileType;
  position: GridPosition;
  isExplored: boolean;
}

export interface MapState {
  tiles: Tile[];
  camera: {
    x: number;
    y: number;
    zoom: number;
  };
}

// ==================== Object Types ====================

export enum ObjectType {
  BUILDING = 'building',
  NPC = 'npc',
  SCENERY = 'scenery',
  FACILITY = 'facility',
}

export interface GameObject {
  id: string;
  type: ObjectType;
  name: string;
  position: GridPosition;
  visualDescription: string;
  imageUrl?: string;
  createdAt: Date;
  visitCount: number;
  associatedNPCs?: string[]; // NPC IDs
}

// ==================== Memory Types ====================

export interface Memory {
  id: string;
  objectId: string;
  content: string;
  createdAt: Date;
  type: 'diary' | 'stats' | 'interaction';
}

export interface VisitStats {
  objectId: string;
  visits: number;
  monthlyData: Array<{
    month: string;
    count: number;
  }>;
}

// ==================== NPC Types ====================

export interface NPC {
  id: string;
  name: string;
  description: string;
  avatarUrl?: string;
  locationId: string; // Associated building/object ID
  personalityPrompt: string; // For AI chat generation
}

// ==================== Route Types ====================

export interface RouteNode {
  position: GridPosition;
  note?: string;
}

export interface Route {
  id: string;
  name: string;
  type: 'walking' | 'cycling' | 'custom';
  nodes: RouteNode[];
  createdAt: Date;
  color?: string;
}

// ==================== Builder Types ====================

export enum BuilderMode {
  GUIDED = 'guided',
  AI_INTUITION = 'ai_intuition',
}

export interface GuidedBuilderInput {
  type: ObjectType;
  name: string;
  description: string;
}

export interface AIIntuitionInput {
  naturalLanguage: string;
}

export interface AIAnalysisResult {
  type: ObjectType;
  name: string;
  visualDescription: string;
  diaryEntry: string;
  npcs?: Array<{
    name: string;
    description: string;
  }>;
}

// ==================== UI State Types ====================

export interface ModalState {
  type: 'builder' | 'memory' | 'routes' | 'compendium' | null;
  data?: any;
  isOpen: boolean;
}

export interface UIState {
  modal: ModalState;
  selectedObject: GameObject | null;
  currentRoute: Route | null;
}
