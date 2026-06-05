import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ScreenConfig, ScreenKind, StudioSnapshot } from '../types';
import { LAYOUT_BY_ID, LAYOUTS } from '../data/layouts';
import { SPECIAL_BY_KIND } from '../data/dataFields';
import { makeId } from '../lib/ids';
import { sanitizeScreens } from '../lib/sanitize';

interface StudioState {
  screens: ScreenConfig[];
  activeScreenId: string;
  /** index of the currently selected cell on the active screen, or null */
  selectedCell: number | null;

  // selectors
  activeScreen: () => ScreenConfig;
  snapshot: () => StudioSnapshot;

  // screen management
  addScreen: (kind?: ScreenKind) => void;
  duplicateScreen: (id: string) => void;
  removeScreen: (id: string) => void;
  renameScreen: (id: string, name: string) => void;
  setActiveScreen: (id: string) => void;
  reorderScreens: (from: number, to: number) => void;

  // editing the active screen
  setLayout: (layoutId: string) => void;
  selectCell: (index: number | null) => void;
  /** Assign to the selected cell, then advance selection to the next empty cell. */
  assignToSelected: (fieldId: string) => void;
  assignField: (cellIndex: number, fieldId: string) => void;
  clearField: (cellIndex: number) => void;
  moveAssignment: (from: number, to: number) => void;

  // bulk
  loadScreens: (screens: ScreenConfig[]) => void;
  resetAll: () => void;
}

function newDataScreen(name: string, layoutId = '5-bigtop'): ScreenConfig {
  const layout = LAYOUT_BY_ID[layoutId] ?? LAYOUTS[0];
  return {
    id: makeId(),
    name,
    kind: 'data',
    layoutId: layout.id,
    assignments: Array.from({ length: layout.fields }, () => null),
  };
}

function newScreen(kind: ScreenKind, name: string): ScreenConfig {
  if (kind === 'data') return newDataScreen(name);
  return { id: makeId(), name, kind, layoutId: '', assignments: [] };
}

function seedScreens(): ScreenConfig[] {
  return [
    {
      id: makeId(),
      name: 'Touren-Screen',
      kind: 'data',
      layoutId: '5-bigtop',
      assignments: ['speed', 'distance', 'timer', 'hr', 'ascent'],
    },
    {
      id: makeId(),
      name: 'Daten + HF',
      kind: 'data',
      layoutId: '6-grid',
      assignments: ['speed', 'distance', 'timer', 'hr', 'cadence', 'ascent'],
    },
    {
      id: makeId(),
      name: 'Karte',
      kind: 'map',
      layoutId: '',
      assignments: [],
    },
    {
      id: makeId(),
      name: 'ClimbPro',
      kind: 'climbpro',
      layoutId: '',
      assignments: [],
    },
  ];
}

/** Resize an assignment array to the new layout, keeping existing fields. */
function fitAssignments(prev: (string | null)[], size: number): (string | null)[] {
  return Array.from({ length: size }, (_, i) => prev[i] ?? null);
}

const initialScreens = seedScreens();

export const useStudio = create<StudioState>()(
  persist(
    (set, get) => ({
      screens: initialScreens,
      activeScreenId: initialScreens[0].id,
      selectedCell: null,

      activeScreen: () => {
        const { screens, activeScreenId } = get();
        return screens.find((s) => s.id === activeScreenId) ?? screens[0];
      },

      snapshot: () => ({ version: 2, screens: get().screens }),

      addScreen: (kind = 'data') => {
        const count = get().screens.length + 1;
        const name = kind === 'data' ? `Screen ${count}` : SPECIAL_BY_KIND[kind].label;
        const screen = newScreen(kind, name);
        set((st) => ({
          screens: [...st.screens, screen],
          activeScreenId: screen.id,
          selectedCell: null,
        }));
      },

      duplicateScreen: (id) => {
        const src = get().screens.find((s) => s.id === id);
        if (!src) return;
        const copy: ScreenConfig = {
          ...src,
          id: makeId(),
          name: `${src.name} (Kopie)`,
          assignments: [...src.assignments],
        };
        set((st) => {
          const idx = st.screens.findIndex((s) => s.id === id);
          const screens = [...st.screens];
          screens.splice(idx + 1, 0, copy);
          return { screens, activeScreenId: copy.id, selectedCell: null };
        });
      },

      removeScreen: (id) => {
        set((st) => {
          if (st.screens.length <= 1) return st;
          const idx = st.screens.findIndex((s) => s.id === id);
          const screens = st.screens.filter((s) => s.id !== id);
          const activeScreenId =
            st.activeScreenId === id
              ? screens[Math.max(0, idx - 1)].id
              : st.activeScreenId;
          return { screens, activeScreenId, selectedCell: null };
        });
      },

      renameScreen: (id, name) => {
        set((st) => ({
          screens: st.screens.map((s) => (s.id === id ? { ...s, name } : s)),
        }));
      },

      setActiveScreen: (id) => set({ activeScreenId: id, selectedCell: null }),

      reorderScreens: (from, to) => {
        set((st) => {
          const screens = [...st.screens];
          const [moved] = screens.splice(from, 1);
          screens.splice(to, 0, moved);
          return { screens };
        });
      },

      setLayout: (layoutId) => {
        const layout = LAYOUT_BY_ID[layoutId];
        if (!layout) return;
        set((st) => ({
          screens: st.screens.map((s) =>
            s.id === st.activeScreenId
              ? { ...s, layoutId, assignments: fitAssignments(s.assignments, layout.fields) }
              : s,
          ),
          selectedCell: null,
        }));
      },

      selectCell: (index) => set({ selectedCell: index }),

      assignToSelected: (fieldId) => {
        const st = get();
        const screen = st.screens.find((s) => s.id === st.activeScreenId);
        if (!screen) return;
        const target = st.selectedCell ?? screen.assignments.findIndex((a) => a === null);
        const cellIndex = target < 0 ? 0 : target;
        const assignments = [...screen.assignments];
        assignments[cellIndex] = fieldId;
        // advance to the next still-empty cell (wrap around), else stay put
        let next: number | null = null;
        for (let i = 1; i <= assignments.length; i++) {
          const idx = (cellIndex + i) % assignments.length;
          if (assignments[idx] === null) {
            next = idx;
            break;
          }
        }
        set({
          screens: st.screens.map((s) =>
            s.id === st.activeScreenId ? { ...s, assignments } : s,
          ),
          selectedCell: next,
        });
      },

      assignField: (cellIndex, fieldId) => {
        set((st) => ({
          screens: st.screens.map((s) => {
            if (s.id !== st.activeScreenId) return s;
            const assignments = [...s.assignments];
            assignments[cellIndex] = fieldId;
            return { ...s, assignments };
          }),
        }));
      },

      clearField: (cellIndex) => {
        set((st) => ({
          screens: st.screens.map((s) => {
            if (s.id !== st.activeScreenId) return s;
            const assignments = [...s.assignments];
            assignments[cellIndex] = null;
            return { ...s, assignments };
          }),
        }));
      },

      moveAssignment: (from, to) => {
        set((st) => ({
          screens: st.screens.map((s) => {
            if (s.id !== st.activeScreenId) return s;
            const assignments = [...s.assignments];
            const tmp = assignments[to];
            assignments[to] = assignments[from];
            assignments[from] = tmp;
            return { ...s, assignments };
          }),
        }));
      },

      loadScreens: (screens) => {
        if (!screens.length) return;
        set({ screens, activeScreenId: screens[0].id, selectedCell: null });
      },

      resetAll: () => {
        const screens = seedScreens();
        set({ screens, activeScreenId: screens[0].id, selectedCell: null });
      },
    }),
    {
      name: 'edge-screen-studio',
      version: 2,
      partialize: (st) => ({ screens: st.screens, activeScreenId: st.activeScreenId }),
      // Re-validate persisted screens against the current catalogue (drops the
      // old map-as-field model, unknown fields, retired layouts).
      migrate: (persisted) => {
        const p = persisted as { screens?: unknown; activeScreenId?: string } | undefined;
        const screens = sanitizeScreens(p?.screens);
        const valid = screens.length ? screens : seedScreens();
        return { screens: valid, activeScreenId: valid[0].id };
      },
    },
  ),
);
