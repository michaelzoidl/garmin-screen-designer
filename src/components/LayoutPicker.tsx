import clsx from 'clsx';
import type { Layout } from '../types';
import { layoutGroups } from '../data/layouts';
import { useStudio } from '../store/useStudio';

function LayoutThumb({ layout, active }: { layout: Layout; active: boolean }) {
  return (
    <div
      className={clsx(
        'grid overflow-hidden rounded-[3px] ring-1',
        active ? 'ring-emerald-400' : 'ring-white/15',
      )}
      style={{
        width: 40,
        height: 67,
        gridTemplateColumns: `repeat(${layout.cols}, 1fr)`,
        gridTemplateRows: `repeat(${layout.rows}, 1fr)`,
        gap: 1.5,
        background: active ? '#34d39955' : 'rgba(255,255,255,0.06)',
      }}
    >
      {layout.cells.map((c, i) => (
        <div
          key={i}
          className={clsx(c.emphasis ? 'bg-emerald-400/70' : 'bg-white/25')}
          style={{
            gridColumn: `${c.x} / span ${c.w}`,
            gridRow: `${c.y} / span ${c.h}`,
          }}
        />
      ))}
    </div>
  );
}

export function LayoutPicker() {
  const activeScreen = useStudio((s) => s.activeScreen());
  const setLayout = useStudio((s) => s.setLayout);
  const groups = layoutGroups();

  return (
    <div className="flex flex-col gap-4">
      {groups.map((group) => (
        <div key={group.fields}>
          <div className="mb-1.5 flex items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              {group.fields} {group.fields === 1 ? 'Feld' : 'Felder'}
            </span>
            <span className="h-px flex-1 bg-white/10" />
          </div>
          <div className="flex flex-wrap gap-2">
            {group.layouts.map((layout) => {
              const active = layout.id === activeScreen.layoutId;
              return (
                <button
                  key={layout.id}
                  type="button"
                  onClick={() => setLayout(layout.id)}
                  title={layout.label}
                  className={clsx(
                    'rounded-md p-1 transition-colors',
                    active ? 'bg-emerald-500/15' : 'hover:bg-white/5',
                  )}
                >
                  <LayoutThumb layout={layout} active={active} />
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
