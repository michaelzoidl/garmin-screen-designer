export type FieldCategory =
  | 'speed'
  | 'cadence'
  | 'distance'
  | 'elevation'
  | 'heartRate'
  | 'power'
  | 'navigation'
  | 'time'
  | 'temperature'
  | 'ebike'
  | 'lights'
  | 'system';

export type SensorKind = 'hr' | 'cadence' | 'power' | 'ebike' | 'lights' | 'temp';

export interface DataField {
  id: string;
  category: FieldCategory;
  /** Full descriptive name (German) */
  label: string;
  /** Compact label as shown on the device cell */
  short: string;
  /** Unit string, empty for time/text fields */
  unit: string;
  /** Sample value rendered in the preview */
  sample: string;
  /** Requires an external sensor / accessory to be paired */
  needsSensor?: SensorKind;
  /** Field renders as a mini line graph on the device */
  graph?: boolean;
  /** Value is free text (place name, mode…) rather than a number — render smaller */
  text?: boolean;
}

/** A cell placed on the device grid (1-based grid lines). */
export interface LayoutCell {
  x: number;
  y: number;
  w: number;
  h: number;
  /** Larger / primary field — rendered with a bigger value. */
  emphasis?: boolean;
}

export interface Layout {
  id: string;
  label: string;
  /** Number of data fields (= number of cells). */
  fields: number;
  cols: number;
  rows: number;
  cells: LayoutCell[];
}

/** A screen is either a configurable data-field grid or one of the device's
 *  dedicated built-in pages (map, elevation profile, ClimbPro, eBike). */
export type ScreenKind = 'data' | 'map' | 'elevation' | 'climbpro' | 'ebike';

export interface ScreenConfig {
  id: string;
  name: string;
  kind: ScreenKind;
  /** Only meaningful for kind === 'data' */
  layoutId: string;
  /** field id per cell index, or null when empty (kind === 'data') */
  assignments: (string | null)[];
}

export interface StudioSnapshot {
  version: 2;
  screens: ScreenConfig[];
}
