import type { DataField } from '../types';
import { CATEGORY_BY_ID } from '../data/dataFields';

type ValueSize = 'lg' | 'md' | 'sm';

// Container-relative sizing: fonts scale with the cell, so the same component
// renders crisply both in the full 264px device and in tiny filmstrip previews.
const VALUE_FS: Record<ValueSize, string> = {
  lg: 'min(30cqh, 17cqw)',
  md: 'min(26cqh, 21cqw)',
  sm: 'min(24cqh, 17cqw)',
};

const TEXT_FS: Record<ValueSize, string> = {
  lg: 'min(20cqh, 12cqw)',
  md: 'min(18cqh, 14cqw)',
  sm: 'min(16cqh, 12cqw)',
};

const LABEL_FS: Record<ValueSize, string> = {
  lg: 'min(11cqh, 7cqw)',
  md: 'min(12cqh, 8cqw)',
  sm: 'min(11cqh, 7cqw)',
};

const container = { containerType: 'size' as const };

/** Deterministic pseudo-random sample series so each graph looks distinct but stable. */
function seriesFor(seed: string, n = 14): number[] {
  let h = 0;
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const out: number[] = [];
  let v = 0.5;
  for (let i = 0; i < n; i++) {
    h = (h * 1103515245 + 12345) & 0x7fffffff;
    v = Math.min(1, Math.max(0, v + ((h % 1000) / 1000 - 0.5) * 0.6));
    out.push(v);
  }
  return out;
}

function GraphTile({ field, size }: { field: DataField; size: ValueSize }) {
  const color = CATEGORY_BY_ID[field.category].hex;
  const pts = seriesFor(field.id);
  const w = 100;
  const h = 38;
  const path = pts
    .map((p, i) => `${(i / (pts.length - 1)) * w},${h - p * (h - 4) - 2}`)
    .join(' ');
  const area = `0,${h} ${path} ${w},${h}`;

  return (
    <div className="flex h-full w-full flex-col bg-white px-2 py-1.5" style={container}>
      <div
        className="font-semibold uppercase leading-none tracking-wider text-neutral-500"
        style={{ fontSize: LABEL_FS[size] }}
      >
        {field.short}
      </div>
      <div className="min-h-0 flex-1 pt-1">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full">
          <polygon points={area} fill={color} opacity={0.18} />
          <polyline points={path} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

export function DataCell({
  field,
  size = 'md',
}: {
  field: DataField | null;
  size?: ValueSize;
}) {
  if (!field) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-white" style={container}>
        <span
          className="font-medium uppercase tracking-widest text-neutral-300"
          style={{ fontSize: LABEL_FS[size] }}
        >
          leer
        </span>
      </div>
    );
  }

  if (field.graph) {
    return <GraphTile field={field} size={size} />;
  }

  const isText = !!field.text;

  return (
    <div className="flex h-full w-full flex-col bg-white px-2 py-1.5" style={container}>
      <div
        className="font-semibold uppercase leading-none tracking-wider text-neutral-500"
        style={{ fontSize: LABEL_FS[size] }}
      >
        {field.short}
      </div>
      <div className="flex flex-1 items-center justify-center gap-1">
        <span
          className={
            'leading-none text-neutral-900 ' +
            (isText ? 'text-center font-semibold' : 'device-num font-bold')
          }
          style={{ fontSize: isText ? TEXT_FS[size] : VALUE_FS[size] }}
        >
          {field.sample || '—'}
        </span>
        {field.unit && (
          <span
            className="device-num self-end font-medium text-neutral-500"
            style={{ fontSize: LABEL_FS[size], paddingBottom: '0.15em' }}
          >
            {field.unit}
          </span>
        )}
      </div>
    </div>
  );
}
