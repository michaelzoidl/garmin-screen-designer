import type { Layout } from '../types';

/**
 * Layout catalogue modelled after the Garmin Edge data-screen arrangements.
 * Cells use 1-based CSS-grid line coordinates: x/y = start line, w/h = span.
 * The device screen is portrait, so most layouts stack into rows.
 */
export const LAYOUTS: Layout[] = [
  // 1 field
  {
    id: '1-full',
    label: '1 Feld',
    fields: 1,
    cols: 1,
    rows: 1,
    cells: [{ x: 1, y: 1, w: 1, h: 1, emphasis: true }],
  },

  // 2 fields
  {
    id: '2-stack',
    label: '2 Felder',
    fields: 2,
    cols: 1,
    rows: 2,
    cells: [
      { x: 1, y: 1, w: 1, h: 1, emphasis: true },
      { x: 1, y: 2, w: 1, h: 1 },
    ],
  },

  // 3 fields — big top
  {
    id: '3-bigtop',
    label: '3 — großes Feld oben',
    fields: 3,
    cols: 2,
    rows: 2,
    cells: [
      { x: 1, y: 1, w: 2, h: 1, emphasis: true },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
    ],
  },
  // 3 fields — stacked
  {
    id: '3-stack',
    label: '3 — gestapelt',
    fields: 3,
    cols: 1,
    rows: 3,
    cells: [
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 1, y: 3, w: 1, h: 1 },
    ],
  },
  // 4 fields — 2×2
  {
    id: '4-grid',
    label: '4 — Raster 2×2',
    fields: 4,
    cols: 2,
    rows: 2,
    cells: [
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
    ],
  },
  // 4 fields — big top + 3
  {
    id: '4-bigtop',
    label: '4 — großes Feld + 3',
    fields: 4,
    cols: 3,
    rows: 2,
    cells: [
      { x: 1, y: 1, w: 3, h: 1, emphasis: true },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
      { x: 3, y: 2, w: 1, h: 1 },
    ],
  },

  // 5 fields — big top + 2×2
  {
    id: '5-bigtop',
    label: '5 — großes Feld + 2×2',
    fields: 5,
    cols: 2,
    rows: 3,
    cells: [
      { x: 1, y: 1, w: 2, h: 1, emphasis: true },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
      { x: 1, y: 3, w: 1, h: 1 },
      { x: 2, y: 3, w: 1, h: 1 },
    ],
  },

  // 6 fields — 2×3
  {
    id: '6-grid',
    label: '6 — Raster 2×3',
    fields: 6,
    cols: 2,
    rows: 3,
    cells: [
      { x: 1, y: 1, w: 1, h: 1 },
      { x: 2, y: 1, w: 1, h: 1 },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
      { x: 1, y: 3, w: 1, h: 1 },
      { x: 2, y: 3, w: 1, h: 1 },
    ],
  },

  // 7 fields — big top + 2×3
  {
    id: '7-bigtop',
    label: '7 — großes Feld + 2×3',
    fields: 7,
    cols: 2,
    rows: 4,
    cells: [
      { x: 1, y: 1, w: 2, h: 1, emphasis: true },
      { x: 1, y: 2, w: 1, h: 1 },
      { x: 2, y: 2, w: 1, h: 1 },
      { x: 1, y: 3, w: 1, h: 1 },
      { x: 2, y: 3, w: 1, h: 1 },
      { x: 1, y: 4, w: 1, h: 1 },
      { x: 2, y: 4, w: 1, h: 1 },
    ],
  },

  // 8 fields — 2×4
  {
    id: '8-grid',
    label: '8 — Raster 2×4',
    fields: 8,
    cols: 2,
    rows: 4,
    cells: Array.from({ length: 8 }, (_, i) => ({
      x: (i % 2) + 1,
      y: Math.floor(i / 2) + 1,
      w: 1,
      h: 1,
    })),
  },

  // 9 fields — 3×3
  {
    id: '9-grid',
    label: '9 — Raster 3×3',
    fields: 9,
    cols: 3,
    rows: 3,
    cells: Array.from({ length: 9 }, (_, i) => ({
      x: (i % 3) + 1,
      y: Math.floor(i / 3) + 1,
      w: 1,
      h: 1,
    })),
  },

  // 10 fields — 2×5
  {
    id: '10-grid',
    label: '10 — Raster 2×5',
    fields: 10,
    cols: 2,
    rows: 5,
    cells: Array.from({ length: 10 }, (_, i) => ({
      x: (i % 2) + 1,
      y: Math.floor(i / 2) + 1,
      w: 1,
      h: 1,
    })),
  },
];

export const LAYOUT_BY_ID: Record<string, Layout> = Object.fromEntries(
  LAYOUTS.map((l) => [l.id, l]),
);

/** Layouts grouped by field count for the picker. */
export function layoutGroups(): { fields: number; layouts: Layout[] }[] {
  const counts = [...new Set(LAYOUTS.map((l) => l.fields))].sort((a, b) => a - b);
  return counts.map((fields) => ({
    fields,
    layouts: LAYOUTS.filter((l) => l.fields === fields),
  }));
}
