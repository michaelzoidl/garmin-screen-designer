import { useMemo, useState } from 'react';
import { Search, Lock, Check } from 'lucide-react';
import clsx from 'clsx';
import { CATEGORIES, DATA_FIELDS, CATEGORY_BY_ID, sensorLabel } from '../data/dataFields';
import type { DataField } from '../types';
import { useStudio } from '../store/useStudio';
import { CategoryIcon } from './CategoryIcon';
import { DT_FIELD } from './ScreenPreview';

export function FieldCatalog() {
  const [query, setQuery] = useState('');
  const assignToSelected = useStudio((s) => s.assignToSelected);
  const selectedCell = useStudio((s) => s.selectedCell);
  const activeScreen = useStudio((s) => s.activeScreen());

  const used = useMemo(
    () => new Set(activeScreen.assignments.filter(Boolean) as string[]),
    [activeScreen.assignments],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DATA_FIELDS;
    return DATA_FIELDS.filter(
      (f) =>
        f.label.toLowerCase().includes(q) ||
        f.short.toLowerCase().includes(q) ||
        CATEGORY_BY_ID[f.category].label.toLowerCase().includes(q),
    );
  }, [query]);

  const grouped = CATEGORIES.map((meta) => ({
    meta,
    fields: filtered.filter((f) => f.category === meta.id),
  })).filter((g) => g.fields.length > 0);

  const handlePick = (field: DataField) => assignToSelected(field.id);

  return (
    <div className="flex h-full flex-col">
      <div className="relative mb-3">
        <Search size={15} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Datenfeld suchen…"
          className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pl-8 pr-3 text-sm text-neutral-100 placeholder:text-neutral-500 focus:border-emerald-500/60 focus:outline-none"
        />
      </div>

      <div
        className={clsx(
          'mb-2 rounded-lg px-3 py-2 text-xs',
          selectedCell !== null
            ? 'bg-emerald-500/15 text-emerald-200'
            : 'bg-white/5 text-neutral-400',
        )}
      >
        {selectedCell !== null
          ? `Kachel ${selectedCell + 1} ausgewählt — Feld antippen zum Zuweisen`
          : 'Tipp: Kachel in der Vorschau wählen, dann Feld antippen — oder Feld direkt auf eine Kachel ziehen.'}
      </div>

      <div className="thin-scroll -mr-2 flex-1 overflow-y-auto pr-2">
        {grouped.map(({ meta, fields }) => (
          <div key={meta.id} className="mb-4">
            <div className="mb-1.5 flex items-center gap-2">
              <span
                className="flex h-5 w-5 items-center justify-center rounded-md"
                style={{ background: `${meta.hex}22`, color: meta.hex }}
              >
                <CategoryIcon name={meta.icon} size={12} />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                {meta.label}
              </span>
            </div>
            <div className="flex flex-col gap-1">
              {fields.map((field) => {
                const isUsed = used.has(field.id);
                return (
                  <button
                    key={field.id}
                    type="button"
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData(DT_FIELD, field.id);
                      e.dataTransfer.effectAllowed = 'copy';
                    }}
                    onClick={() => handlePick(field)}
                    className="group flex items-center gap-2 rounded-lg border border-transparent bg-white/[0.03] px-2.5 py-1.5 text-left transition-colors hover:border-emerald-500/40 hover:bg-emerald-500/10"
                  >
                    <span
                      className="h-6 w-1 rounded-full"
                      style={{ background: meta.hex }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm text-neutral-100">
                        {field.label}
                      </span>
                      <span className="block truncate text-[11px] text-neutral-500">
                        {field.short}
                        {field.unit ? ` · ${field.unit}` : ''}
                      </span>
                    </span>
                    {field.needsSensor && (
                      <span
                        title={`Benötigt: ${sensorLabel(field.needsSensor)}`}
                        className="text-amber-400/80"
                      >
                        <Lock size={12} />
                      </span>
                    )}
                    {isUsed && (
                      <span title="auf diesem Screen verwendet" className="text-emerald-400">
                        <Check size={14} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {grouped.length === 0 && (
          <p className="px-1 py-6 text-center text-sm text-neutral-500">
            Kein Feld gefunden für „{query}".
          </p>
        )}
      </div>
    </div>
  );
}
