import { useState } from 'react';
import { Plus, Copy, Trash2, LayoutGrid } from 'lucide-react';
import clsx from 'clsx';
import { useStudio } from '../store/useStudio';
import { LAYOUT_BY_ID } from '../data/layouts';
import { SPECIAL_PAGES } from '../data/dataFields';
import { ScreenPreview } from './ScreenPreview';
import { CategoryIcon } from './CategoryIcon';

const THUMB_W = 62;

/**
 * Horizontal strip of live mini-previews above the main device — mirrors the
 * pages you swipe through on the Edge. Click to switch; hover for actions.
 */
export function ScreenFilmstrip() {
  const screens = useStudio((s) => s.screens);
  const activeId = useStudio((s) => s.activeScreenId);
  const setActive = useStudio((s) => s.setActiveScreen);
  const addScreen = useStudio((s) => s.addScreen);
  const duplicate = useStudio((s) => s.duplicateScreen);
  const remove = useStudio((s) => s.removeScreen);
  const rename = useStudio((s) => s.renameScreen);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="flex w-full items-start gap-3">
      <div className="thin-scroll flex min-w-0 flex-1 items-start justify-start gap-3 overflow-x-auto px-1 pb-2 sm:justify-center">
        {screens.map((screen, i) => {
        const active = screen.id === activeId;
        const layout = screen.kind === 'data' ? LAYOUT_BY_ID[screen.layoutId] : undefined;
        return (
          <div key={screen.id} className="flex shrink-0 flex-col items-center" style={{ width: THUMB_W }}>
            <button
              type="button"
              onClick={() => setActive(screen.id)}
              className={clsx(
                'group relative overflow-hidden rounded-md transition-all',
                active
                  ? 'ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#0a0c10]'
                  : 'opacity-70 ring-1 ring-white/15 hover:opacity-100 hover:ring-white/30',
              )}
            >
              <ScreenPreview screen={screen} layout={layout} width={THUMB_W} interactive={false} />

              <span
                className={clsx(
                  'absolute left-0.5 top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded text-[9px] font-bold',
                  active ? 'bg-emerald-500 text-black' : 'bg-black/55 text-white',
                )}
              >
                {i + 1}
              </span>

              {/* hover actions */}
              <span className="absolute right-0.5 top-0.5 hidden gap-0.5 group-hover:flex">
                <span
                  role="button"
                  title="Duplizieren"
                  onClick={(e) => {
                    e.stopPropagation();
                    duplicate(screen.id);
                  }}
                  className="rounded bg-black/60 p-0.5 text-white hover:bg-emerald-600"
                >
                  <Copy size={10} />
                </span>
                {screens.length > 1 && (
                  <span
                    role="button"
                    title="Löschen"
                    onClick={(e) => {
                      e.stopPropagation();
                      remove(screen.id);
                    }}
                    className="rounded bg-black/60 p-0.5 text-white hover:bg-red-600"
                  >
                    <Trash2 size={10} />
                  </span>
                )}
              </span>
            </button>

            {editingId === screen.id ? (
              <input
                autoFocus
                defaultValue={screen.name}
                onBlur={(e) => {
                  rename(screen.id, e.target.value.trim() || screen.name);
                  setEditingId(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
                  if (e.key === 'Escape') setEditingId(null);
                }}
                className="mt-1 w-full rounded bg-black/40 px-1 text-center text-[10px] text-white focus:outline-none"
              />
            ) : (
              <span
                onDoubleClick={() => setEditingId(screen.id)}
                title={`${screen.name} — Doppelklick zum Umbenennen`}
                className={clsx(
                  'mt-1 max-w-full truncate text-center text-[10px] leading-tight',
                  active ? 'font-semibold text-emerald-300' : 'text-neutral-400',
                )}
              >
                {screen.name}
              </span>
            )}
          </div>
          );
        })}
      </div>

      {/* add */}
      <div className="relative shrink-0">
        <button
          type="button"
          onClick={() => setShowAdd((v) => !v)}
          title="Screen oder Seite hinzufügen"
          className={clsx(
            'flex flex-col items-center justify-center gap-1 rounded-md border border-dashed text-neutral-400 transition-colors hover:border-emerald-500/60 hover:text-emerald-300',
            showAdd ? 'border-emerald-500/60 text-emerald-300' : 'border-white/20',
          )}
          style={{ width: THUMB_W, height: Math.round((THUMB_W * 400) / 240) }}
        >
          <Plus size={18} />
          <span className="text-[9px]">Neu</span>
        </button>

        {showAdd && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowAdd(false)} />
            <div className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-neutral-900 p-1 shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  addScreen('data');
                  setShowAdd(false);
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-white/10"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <LayoutGrid size={15} />
                </span>
                <span>
                  <span className="block text-sm text-neutral-100">Datenscreen</span>
                  <span className="block text-[11px] text-neutral-500">1–10 Datenfelder</span>
                </span>
              </button>

              <div className="my-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
                Sonderseiten
              </div>

              {SPECIAL_PAGES.map((page) => (
                <button
                  key={page.kind}
                  type="button"
                  onClick={() => {
                    addScreen(page.kind);
                    setShowAdd(false);
                  }}
                  className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left hover:bg-white/10"
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-lg"
                    style={{ background: `${page.hex}22`, color: page.hex }}
                  >
                    <CategoryIcon name={page.icon} size={15} />
                  </span>
                  <span>
                    <span className="block text-sm text-neutral-100">{page.label}</span>
                    <span className="block text-[11px] text-neutral-500">{page.description}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
