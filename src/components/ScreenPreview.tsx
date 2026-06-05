import { X } from 'lucide-react';
import clsx from 'clsx';
import type { Layout, ScreenConfig } from '../types';
import { FIELD_BY_ID } from '../data/dataFields';
import { DataCell } from './DataCell';
import { SpecialPage } from './SpecialPages';

export const DT_FIELD = 'application/x-edge-field';
export const DT_CELL = 'application/x-edge-cell';

function cellSize(layout: Layout, emphasis?: boolean): 'lg' | 'md' | 'sm' {
  if (emphasis) return 'lg';
  if (layout.cols >= 3 || layout.rows >= 4) return 'sm';
  return 'md';
}

/** Garmin-style dark status strip at the top of a data screen. */
function StatusBar({ scale = 1 }: { scale?: number }) {
  return (
    <div
      className="flex items-center justify-between bg-[#23272e] px-2 text-white"
      style={{ height: 26 * scale }}
    >
      <div className="flex items-center" style={{ gap: 3 * scale }}>
        <span
          className="inline-block rounded-full bg-red-500"
          style={{ width: 6 * scale, height: 6 * scale }}
        />
        {/* GPS signal bars */}
        <span className="flex items-end" style={{ gap: 1 * scale, height: 11 * scale }}>
          {[5, 8, 11, 11].map((h, i) => (
            <span
              key={i}
              className="bg-white"
              style={{ width: 2.5 * scale, height: h * scale, opacity: i === 3 ? 0.4 : 1 }}
            />
          ))}
        </span>
      </div>
      <div className="flex items-center" style={{ gap: 5 * scale }}>
        <span className="device-num font-medium" style={{ fontSize: 11 * scale }}>
          14:32
        </span>
        {/* battery */}
        <span
          className="relative inline-flex items-center rounded-[2px] border border-white"
          style={{ width: 16 * scale, height: 9 * scale, padding: 1 * scale }}
        >
          <span className="h-full bg-emerald-400" style={{ width: '78%' }} />
          <span
            className="absolute rounded-r bg-white"
            style={{ right: -3 * scale, width: 2 * scale, height: 4 * scale }}
          />
        </span>
      </div>
    </div>
  );
}

interface Props {
  screen: ScreenConfig;
  layout?: Layout;
  width?: number;
  interactive?: boolean;
  selectedCell?: number | null;
  onSelectCell?: (index: number) => void;
  onClearCell?: (index: number) => void;
  onDropField?: (index: number, fieldId: string) => void;
  onSwapCells?: (from: number, to: number) => void;
}

export function ScreenPreview({
  screen,
  layout,
  width = 264,
  interactive = false,
  selectedCell = null,
  onSelectCell,
  onClearCell,
  onDropField,
  onSwapCells,
}: Props) {
  const height = Math.round((width * 400) / 240);
  const scale = width / 264;
  const statusH = 26 * scale;

  if (screen.kind !== 'data' || !layout) {
    return (
      <div className="overflow-hidden bg-[#c7c7c2] shadow-inner" style={{ width, height }}>
        <StatusBar scale={scale} />
        <div style={{ height: height - statusH }}>
          <SpecialPage kind={screen.kind} scale={scale} />
        </div>
      </div>
    );
  }

  return (
    <div
      className="overflow-hidden bg-[#c7c7c2] shadow-inner"
      style={{ width, height }}
    >
      <StatusBar scale={scale} />
      <div
        className="grid"
        style={{
          height: height - statusH,
          gridTemplateColumns: `repeat(${layout.cols}, 1fr)`,
          gridTemplateRows: `repeat(${layout.rows}, 1fr)`,
          gap: 1.5 * scale,
          background: '#b9b9b3',
          padding: 0,
        }}
      >
        {layout.cells.map((cell, i) => {
          const fieldId = screen.assignments[i] ?? null;
          const field = fieldId ? FIELD_BY_ID[fieldId] : null;
          const selected = interactive && selectedCell === i;

          return (
            <div
              key={i}
              className={clsx(
                'group relative',
                interactive && 'cursor-pointer transition-[box-shadow]',
              )}
              style={{
                gridColumn: `${cell.x} / span ${cell.w}`,
                gridRow: `${cell.y} / span ${cell.h}`,
              }}
              draggable={interactive && !!field}
              onDragStart={(e) => {
                if (!field) return;
                e.dataTransfer.setData(DT_CELL, String(i));
                e.dataTransfer.effectAllowed = 'move';
              }}
              onDragOver={(e) => {
                if (!interactive) return;
                if (
                  e.dataTransfer.types.includes(DT_FIELD) ||
                  e.dataTransfer.types.includes(DT_CELL)
                ) {
                  e.preventDefault();
                }
              }}
              onDrop={(e) => {
                if (!interactive) return;
                e.preventDefault();
                const fieldDrop = e.dataTransfer.getData(DT_FIELD);
                if (fieldDrop) {
                  onDropField?.(i, fieldDrop);
                  return;
                }
                const cellDrop = e.dataTransfer.getData(DT_CELL);
                if (cellDrop) onSwapCells?.(Number(cellDrop), i);
              }}
              onClick={() => interactive && onSelectCell?.(i)}
            >
              <DataCell field={field} size={cellSize(layout, cell.emphasis)} />

              {selected && (
                <span className="pointer-events-none absolute inset-0 z-10 ring-2 ring-inset ring-emerald-500" />
              )}

              {interactive && field && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClearCell?.(i);
                  }}
                  className="absolute right-0.5 top-0.5 z-20 hidden rounded bg-black/60 p-0.5 text-white hover:bg-red-600 group-hover:block"
                  title="Feld leeren"
                >
                  <X size={11} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
