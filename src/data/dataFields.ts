import type { DataField, FieldCategory, ScreenKind } from '../types';

export interface CategoryMeta {
  id: FieldCategory;
  label: string;
  /** hex used inside the device render + catalog accent */
  hex: string;
  icon: string; // lucide icon name (see CategoryIcon)
}

export const CATEGORIES: CategoryMeta[] = [
  { id: 'speed', label: 'Geschwindigkeit', hex: '#34d399', icon: 'Gauge' },
  { id: 'cadence', label: 'Trittfrequenz', hex: '#a78bfa', icon: 'RotateCw' },
  { id: 'distance', label: 'Distanz', hex: '#38bdf8', icon: 'Route' },
  { id: 'elevation', label: 'Höhe & Anstieg', hex: '#fb923c', icon: 'Mountain' },
  { id: 'heartRate', label: 'Herzfrequenz', hex: '#fb7185', icon: 'Heart' },
  { id: 'power', label: 'Leistung', hex: '#facc15', icon: 'Zap' },
  { id: 'navigation', label: 'Navigation', hex: '#22d3ee', icon: 'Navigation' },
  { id: 'time', label: 'Zeit & Runden', hex: '#fbbf24', icon: 'Clock' },
  { id: 'temperature', label: 'Temperatur', hex: '#2dd4bf', icon: 'Thermometer' },
  { id: 'ebike', label: 'eBike', hex: '#a3e635', icon: 'Bike' },
  { id: 'lights', label: 'Beleuchtung', hex: '#fde047', icon: 'Lightbulb' },
  { id: 'system', label: 'Allgemein', hex: '#94a3b8', icon: 'BatteryFull' },
];

export const CATEGORY_BY_ID: Record<FieldCategory, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c]),
) as Record<FieldCategory, CategoryMeta>;

/**
 * The complete data-field catalogue for the Garmin Edge Explore 2, taken from
 * the official owner's manual. German labels match the device UI.
 * `needsSensor` marks fields that require an accessory (sensor/eBike/lights).
 */
export const DATA_FIELDS: DataField[] = [
  // ── Geschwindigkeit ───────────────────────────────
  { id: 'speed', category: 'speed', label: 'Geschwindigkeit', short: 'TEMPO', unit: 'km/h', sample: '24.5' },
  { id: 'avgSpeed', category: 'speed', label: 'Ø Geschwindigkeit', short: 'Ø TEMPO', unit: 'km/h', sample: '22.8' },
  { id: 'maxSpeed', category: 'speed', label: 'Max. Geschwindigkeit', short: 'MAX TEMPO', unit: 'km/h', sample: '51.3' },
  { id: 'lapSpeed', category: 'speed', label: 'Runde — Geschwindigkeit', short: 'RD TEMPO', unit: 'km/h', sample: '23.1' },
  { id: 'speedGraph', category: 'speed', label: 'Geschwindigkeitsgraph', short: 'TEMPO', unit: '', sample: '', graph: true },

  // ── Trittfrequenz (Sensor) ────────────────────────
  { id: 'cadence', category: 'cadence', label: 'Trittfrequenz', short: 'TRITTF.', unit: 'U/min', sample: '87', needsSensor: 'cadence' },
  { id: 'avgCadence', category: 'cadence', label: 'Ø Trittfrequenz', short: 'Ø TRITTF', unit: 'U/min', sample: '84', needsSensor: 'cadence' },
  { id: 'lapCadence', category: 'cadence', label: 'Runde — Trittfrequenz', short: 'RD TRITTF', unit: 'U/min', sample: '86', needsSensor: 'cadence' },
  { id: 'cadenceGraph', category: 'cadence', label: 'Trittfrequenzgraph', short: 'TRITTF.', unit: '', sample: '', graph: true, needsSensor: 'cadence' },

  // ── Distanz ───────────────────────────────────────
  { id: 'distance', category: 'distance', label: 'Distanz', short: 'DISTANZ', unit: 'km', sample: '42.7' },
  { id: 'lapDistance', category: 'distance', label: 'Runde — Distanz', short: 'RD DIST', unit: 'km', sample: '4.2' },
  { id: 'odometer', category: 'distance', label: 'Gesamtdistanz (Odometer)', short: 'ODO', unit: 'km', sample: '8421' },

  // ── Höhe & Anstieg ────────────────────────────────
  { id: 'elevation', category: 'elevation', label: 'Höhe', short: 'HÖHE', unit: 'm', sample: '612' },
  { id: 'ascent', category: 'elevation', label: 'Gesamtanstieg', short: 'ANSTIEG', unit: 'm', sample: '845' },
  { id: 'descent', category: 'elevation', label: 'Gesamtabstieg', short: 'ABSTIEG', unit: 'm', sample: '790' },
  { id: 'grade', category: 'elevation', label: 'Steigung', short: 'STEIGUNG', unit: '%', sample: '4.5' },
  { id: 'lapAscent', category: 'elevation', label: 'Runde — Anstieg', short: 'RD ANST', unit: 'm', sample: '120' },
  { id: 'lapDescent', category: 'elevation', label: 'Runde — Abstieg', short: 'RD ABST', unit: 'm', sample: '95' },
  { id: 'elevationGraph', category: 'elevation', label: 'Höhenprofil-Graph', short: 'HÖHE', unit: '', sample: '', graph: true },

  // ── Herzfrequenz (Sensor) ─────────────────────────
  { id: 'hr', category: 'heartRate', label: 'Herzfrequenz', short: 'HF', unit: 'bpm', sample: '146', needsSensor: 'hr' },
  { id: 'avgHr', category: 'heartRate', label: 'Ø Herzfrequenz', short: 'Ø HF', unit: 'bpm', sample: '138', needsSensor: 'hr' },
  { id: 'hrPercent', category: 'heartRate', label: '% Max. Herzfrequenz', short: '% HF MAX', unit: '%', sample: '82', needsSensor: 'hr' },
  { id: 'hrZone', category: 'heartRate', label: 'HF-Zone', short: 'HF ZONE', unit: '', sample: 'Z3', needsSensor: 'hr' },
  { id: 'lapHr', category: 'heartRate', label: 'Runde — Herzfrequenz', short: 'RD HF', unit: 'bpm', sample: '142', needsSensor: 'hr' },
  { id: 'hrGraph', category: 'heartRate', label: 'Herzfrequenz-Graph', short: 'HF', unit: '', sample: '', graph: true, needsSensor: 'hr' },

  // ── Leistung (Sensor) ─────────────────────────────
  { id: 'power', category: 'power', label: 'Leistung', short: 'LEISTUNG', unit: 'W', sample: '243', needsSensor: 'power' },
  { id: 'power3s', category: 'power', label: 'Leistung (3 s)', short: '3s WATT', unit: 'W', sample: '251', needsSensor: 'power' },
  { id: 'avgPower', category: 'power', label: 'Ø Leistung', short: 'Ø WATT', unit: 'W', sample: '218', needsSensor: 'power' },
  { id: 'maxPower', category: 'power', label: 'Max. Leistung', short: 'MAX WATT', unit: 'W', sample: '612', needsSensor: 'power' },
  { id: 'lapPower', category: 'power', label: 'Runde — Leistung', short: 'RD WATT', unit: 'W', sample: '230', needsSensor: 'power' },
  { id: 'powerZone', category: 'power', label: 'Leistungszone', short: 'L-ZONE', unit: '', sample: 'Z4', needsSensor: 'power' },
  { id: 'kilojoules', category: 'power', label: 'Kilojoule', short: 'KJ', unit: 'kJ', sample: '1850', needsSensor: 'power' },
  { id: 'powerGraph', category: 'power', label: 'Leistungsgraph', short: 'LEISTUNG', unit: '', sample: '', graph: true, needsSensor: 'power' },

  // ── Navigation ────────────────────────────────────
  { id: 'distToDest', category: 'navigation', label: 'Entfernung zum Ziel', short: 'ZIEL', unit: 'km', sample: '18.3' },
  { id: 'distToNext', category: 'navigation', label: 'Entf. zum nächsten Wegpunkt', short: 'NÄCHST.', unit: 'km', sample: '2.1' },
  { id: 'distToPoint', category: 'navigation', label: 'Entfernung zum Punkt', short: 'PUNKT', unit: 'km', sample: '0.6' },
  { id: 'coursePtDist', category: 'navigation', label: 'Kurspunkt-Distanz', short: 'KURSPKT', unit: 'km', sample: '1.4' },
  { id: 'ascToNextCoursePt', category: 'navigation', label: 'Anstieg z. nächst. Kurspunkt', short: 'ANST KP', unit: 'm', sample: '120' },
  { id: 'ascentRemaining', category: 'navigation', label: 'Restanstieg', short: 'REST ANST', unit: 'm', sample: '340' },
  { id: 'etaDest', category: 'navigation', label: 'Ankunft am Ziel (ETA)', short: 'ANKUNFT', unit: '', sample: '15:10' },
  { id: 'etaNext', category: 'navigation', label: 'Ankunft nächster Punkt', short: 'ANK NÄ', unit: '', sample: '14:38' },
  { id: 'timeToDest', category: 'navigation', label: 'Zeit zum Ziel', short: 'RESTZEIT', unit: '', sample: '0:48' },
  { id: 'timeToNext', category: 'navigation', label: 'Zeit zum nächsten Punkt', short: 'Z NÄCHST', unit: '', sample: '0:06' },
  { id: 'timeToPoint', category: 'navigation', label: 'Zeit zum Punkt', short: 'Z PUNKT', unit: '', sample: '0:02' },
  { id: 'nextWaypoint', category: 'navigation', label: 'Nächster Wegpunkt', short: 'NÄCHST.', unit: '', sample: 'Brücke', text: true },
  { id: 'destLocation', category: 'navigation', label: 'Zielposition', short: 'ZIELPOS', unit: '', sample: '47.07° N', text: true },
  { id: 'heading', category: 'navigation', label: 'Richtung', short: 'KURS', unit: '', sample: 'NO' },

  // ── Zeit & Runden ─────────────────────────────────
  { id: 'timer', category: 'time', label: 'Timer', short: 'ZEIT', unit: '', sample: '1:53:20' },
  { id: 'elapsed', category: 'time', label: 'Verstrichene Zeit', short: 'GES. ZEIT', unit: '', sample: '2:05:10' },
  { id: 'timeOfDay', category: 'time', label: 'Uhrzeit', short: 'UHRZEIT', unit: '', sample: '14:32' },
  { id: 'lapTime', category: 'time', label: 'Rundenzeit', short: 'RD ZEIT', unit: '', sample: '12:40' },
  { id: 'avgLapTime', category: 'time', label: 'Ø Rundenzeit', short: 'Ø RD ZEIT', unit: '', sample: '11:58' },
  { id: 'laps', category: 'time', label: 'Runden', short: 'RUNDEN', unit: '', sample: '4' },

  // ── Temperatur ────────────────────────────────────
  { id: 'temperature', category: 'temperature', label: 'Temperatur', short: 'TEMP', unit: '°C', sample: '19' },
  { id: 'temp24Max', category: 'temperature', label: '24h Höchsttemperatur', short: '24h MAX', unit: '°C', sample: '24', needsSensor: 'temp' },
  { id: 'temp24Min', category: 'temperature', label: '24h Tiefsttemperatur', short: '24h MIN', unit: '°C', sample: '11', needsSensor: 'temp' },

  // ── eBike (Sensor) ────────────────────────────────
  { id: 'assistMode', category: 'ebike', label: 'Assist-Modus', short: 'ASSIST', unit: '', sample: 'Tour', text: true, needsSensor: 'ebike' },
  { id: 'ebikeBattery', category: 'ebike', label: 'eBike-Akku', short: 'eBIKE', unit: '%', sample: '64', needsSensor: 'ebike' },
  { id: 'travelRange', category: 'ebike', label: 'Reichweite', short: 'REICHW.', unit: 'km', sample: '52', needsSensor: 'ebike' },
  { id: 'smartTravelRange', category: 'ebike', label: 'Smart-Reichweite', short: 'SMART', unit: 'km', sample: '48', needsSensor: 'ebike' },
  { id: 'shiftingAdvice', category: 'ebike', label: 'Schaltempfehlung', short: 'SCHALT', unit: '', sample: '▲', text: true, needsSensor: 'ebike' },

  // ── Beleuchtung (Sensor) ──────────────────────────
  { id: 'lightMode', category: 'lights', label: 'Lichtmodus', short: 'LICHT', unit: '', sample: 'Auto', text: true, needsSensor: 'lights' },
  { id: 'lightsConnected', category: 'lights', label: 'Verbundene Lampen', short: 'LAMPEN', unit: '', sample: '2', needsSensor: 'lights' },
  { id: 'lightBattery', category: 'lights', label: 'Licht-Akkustatus', short: 'L-AKKU', unit: '', sample: 'OK', text: true, needsSensor: 'lights' },
  { id: 'beamAngle', category: 'lights', label: 'Abstrahlwinkel', short: 'STRAHL', unit: '', sample: 'Hoch', text: true, needsSensor: 'lights' },

  // ── Allgemein ─────────────────────────────────────
  { id: 'calories', category: 'system', label: 'Kalorien', short: 'KCAL', unit: 'kcal', sample: '1240' },
  { id: 'battery', category: 'system', label: 'Akkustand', short: 'AKKU', unit: '%', sample: '78' },
  { id: 'gpsSignal', category: 'system', label: 'GPS-Signalstärke', short: 'GPS', unit: '', sample: 'Gut', text: true },
  { id: 'sunrise', category: 'system', label: 'Sonnenaufgang', short: 'SONNENAUF', unit: '', sample: '05:14' },
  { id: 'sunset', category: 'system', label: 'Sonnenuntergang', short: 'SONNENUNT', unit: '', sample: '21:38' },
];

export const FIELD_BY_ID: Record<string, DataField> = Object.fromEntries(
  DATA_FIELDS.map((f) => [f.id, f]),
);

const SENSOR_LABEL: Record<string, string> = {
  hr: 'Herzfrequenz-Sensor',
  cadence: 'Trittfrequenz-Sensor',
  power: 'Leistungsmesser',
  ebike: 'kompatibles eBike',
  lights: 'Varia / Smart-Beleuchtung',
  temp: 'tempe Temperatursensor',
};

export function sensorLabel(kind?: string): string | undefined {
  return kind ? SENSOR_LABEL[kind] : undefined;
}

/** Dedicated built-in pages that are not field grids. */
export interface SpecialPageMeta {
  kind: Exclude<ScreenKind, 'data'>;
  label: string;
  description: string;
  icon: string;
  hex: string;
}

export const SPECIAL_PAGES: SpecialPageMeta[] = [
  {
    kind: 'map',
    label: 'Karte',
    description: 'Kartenansicht mit Route & Position',
    icon: 'Map',
    hex: '#a3e635',
  },
  {
    kind: 'elevation',
    label: 'Höhenprofil',
    description: 'Höhenverlauf der Strecke',
    icon: 'Mountain',
    hex: '#fb923c',
  },
  {
    kind: 'climbpro',
    label: 'ClimbPro',
    description: 'Anstiegsübersicht mit Gradienten',
    icon: 'TrendingUp',
    hex: '#f97316',
  },
  {
    kind: 'ebike',
    label: 'eBike-Seite',
    description: 'Akku, Assist-Modus & Reichweite',
    icon: 'Bike',
    hex: '#a3e635',
  },
];

export const SPECIAL_BY_KIND: Record<string, SpecialPageMeta> = Object.fromEntries(
  SPECIAL_PAGES.map((p) => [p.kind, p]),
);
