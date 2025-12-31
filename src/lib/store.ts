import { create } from 'zustand';
import { GameObject, MapState, Route, UIState, VisitStats } from '@/types';

interface AppState {
  // Map state
  mapState: MapState;
  updateMapState: (updates: Partial<MapState>) => void;

  // Game objects
  objects: GameObject[];
  addObject: (object: GameObject) => void;
  removeObject: (id: string) => void;
  incrementVisitCount: (id: string) => void;

  // Routes
  routes: Route[];
  addRoute: (route: Route) => void;
  deleteRoute: (id: string) => void;

  // UI state
  uiState: UIState;
  openModal: (type: UIState['modal']['type'], data?: any) => void;
  closeModal: () => void;
  selectObject: (object: GameObject | null) => void;

  // Visit stats
  visitStats: Record<string, VisitStats>;
  recordVisit: (objectId: string) => void;
}

export const useStore = create<AppState>((set, get) => ({
  // Initial map state
  mapState: {
    tiles: [],
    camera: {
      x: (100 * 64) / 2, // Center of map
      y: (100 * 64) / 2,
      zoom: 1.0,
    },
  },
  updateMapState: (updates) =>
    set((state) => ({
      mapState: { ...state.mapState, ...updates },
    })),

  // Objects
  objects: [],
  addObject: (object) =>
    set((state) => ({
      objects: [...state.objects, object],
    })),
  removeObject: (id) =>
    set((state) => ({
      objects: state.objects.filter((obj) => obj.id !== id),
    })),
  incrementVisitCount: (id) =>
    set((state) => ({
      objects: state.objects.map((obj) =>
        obj.id === id
          ? { ...obj, visitCount: obj.visitCount + 1 }
          : obj
      ),
    })),

  // Routes
  routes: [],
  addRoute: (route) =>
    set((state) => ({
      routes: [...state.routes, route],
    })),
  deleteRoute: (id) =>
    set((state) => ({
      routes: state.routes.filter((r) => r.id !== id),
    })),

  // UI state
  uiState: {
    modal: {
      type: null,
      isOpen: false,
    },
    selectedObject: null,
    currentRoute: null,
  },
  openModal: (type, data) =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        modal: { type, data, isOpen: true },
      },
    })),
  closeModal: () =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        modal: { type: null, isOpen: false },
      },
    })),
  selectObject: (object) =>
    set((state) => ({
      uiState: {
        ...state.uiState,
        selectedObject: object,
      },
    })),

  // Visit stats
  visitStats: {},
  recordVisit: (objectId) => {
    const { visitStats } = get();
    const currentMonth = new Date().toLocaleString('en-US', {
      month: 'short',
      year: 'numeric',
    });

    set((state) => ({
      visitStats: {
        ...state.visitStats,
        [objectId]: {
          objectId,
          visits: (state.visitStats[objectId]?.visits || 0) + 1,
          monthlyData: [
            ...(state.visitStats[objectId]?.monthlyData || []),
            { month: currentMonth, count: 1 },
          ],
        },
      },
    }));
  },
}));
