// Map Configuration
export const TILE_SIZE = 64;
export const GRID_WIDTH = 300; // Total grid cells in X (3km ÷ 10m = 300 tiles)
export const GRID_HEIGHT = 300; // Total grid cells in Y (3km ÷ 10m = 300 tiles)

// Zoom limits
export const MIN_ZOOM = 0.5;
export const MAX_ZOOM = 2.0;
export const ZOOM_STEP = 0.1;

// Map rendering layers
export enum MapLayer {
  BASE = 0,      // Grass/base terrain
  TOPOLOGY = 1,  // Roads and static topology
  OBJECTS = 2,   // Buildings and dynamic objects
  FOG = 3,       // Fog of war overlay
  UI = 4,        // Route markers and UI elements
}

// Colors (matching Tailwind config)
export const COLORS = {
  PAPER: '#FDF6E3',
  GRASS: '#5D8F4E',
  WOOD: '#8B4513',
  DARK: '#2C3E50',
  ALERT: '#E74C3C',
  ROAD: '#696969',
  WATER: '#5DADE2',
};

// AI Prompt Templates
export const BUILDING_PROMPT_TEMPLATE = `
Generate a single **pixel art game asset** in the style of Stardew Valley or 16-bit RPGs.
Subject: **{SUBJECT}**
View: **Isometric (2.5D)** or slightly top-down suitable for a tile map.
Background: **Solid White (#FFFFFF)** (for easy removal).
Lighting: Bright and sunny.
Do not include text or UI elements.
Keep the design simple and clean.
`;

export const NPC_PROMPT_TEMPLATE = `
Generate a **pixel art character sprite** in the style of Stardew Valley.
Subject: **{SUBJECT}**
View: **Front facing** portrait (full body or bust).
Background: **Solid White**.
Style: Cute, 16-bit, expressive.
No text.
`;

// Default starting position (SUAT campus center)
export const DEFAULT_CAMERA = {
  x: (GRID_WIDTH * TILE_SIZE) / 2,
  y: (GRID_HEIGHT * TILE_SIZE) / 2,
  zoom: 1.0,
};

// Storage keys
export const STORAGE_KEYS = {
  MAP_STATE: 'pixel_re_life_map_state',
  USER_OBJECTS: 'pixel_re_life_objects',
  ROUTES: 'pixel_re_life_routes',
  VISIT_STATS: 'pixel_re_life_visits',
};
