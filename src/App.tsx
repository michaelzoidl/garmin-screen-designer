import { useEffect } from 'react';
import { Layers, MousePointerClick, Info } from 'lucide-react';
import { useStudio } from './store/useStudio';
import { LAYOUT_BY_ID } from './data/layouts';
import { SPECIAL_BY_KIND } from './data/dataFields';
import { readShareFromUrl, clearShareFromUrl } from './lib/share';
import { DeviceFrame } from './components/DeviceFrame';
import { ScreenPreview } from './components/ScreenPreview';
import { LayoutPicker } from './components/LayoutPicker';
import { FieldCatalog } from './components/FieldCatalog';
import { ScreenFilmstrip } from './components/ScreenFilmstrip';
import { Toolbar } from './components/Toolbar';
import { CheatSheet } from './components/CheatSheet';
import { CategoryIcon } from './components/CategoryIcon';

const CAPTURE_ID = 'device-capture';

export default function App() {
  const activeScreen = useStudio((s) => s.activeScreen());
  const selectedCell = useStudio((s) => s.selectedCell);
  const selectCell = useStudio((s) => s.selectCell);
  const clearField = useStudio((s) => s.clearField);
  const assignField = useStudio((s) => s.assignField);
  const moveAssignment = useStudio((s) => s.moveAssignment);
  const loadScreens = useStudio((s) => s.loadScreens);
  const numScreens = useStudio((s) => s.screens.length);

  const screenCount = `${numScreens} ${numScreens === 1 ? 'Seite' : 'Seiten'}`;
  const isData = activeScreen.kind === 'data';
  const layout = isData ? LAYOUT_BY_ID[activeScreen.layoutId] : undefined;
  const special = isData ? undefined : SPECIAL_BY_KIND[activeScreen.kind];
  const filled = activeScreen.assignments.filter(Boolean).length;

  // Shared link wins over persisted localStorage — apply after rehydration.
  useEffect(() => {
    const shared = readShareFromUrl();
    if (!shared) return;
    const apply = () => {
      loadScreens(shared);
      clearShareFromUrl();
    };
    if (useStudio.persist.hasHydrated()) apply();
    else return useStudio.persist.onFinishHydration(apply);
  }, [loadScreens]);

  return (
    <div className="studio-bg min-h-full">
      {/* ── Header ─────────────────────────────── */}
      <header className="no-print sticky top-0 z-30 border-b border-white/10 bg-[#0a0c10]/85 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-5 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
              <Layers size={20} />
            </div>
            <div>
              <h1 className="text-base font-bold leading-tight text-white">Edge Screen Studio</h1>
              <p className="text-xs text-neutral-400">
                Datenscreen-Designer für Garmin Edge Explore 2
              </p>
            </div>
          </div>
          <Toolbar captureId={CAPTURE_ID} />
        </div>
      </header>

      {/* ── Workspace ──────────────────────────── */}
      <main className="no-print mx-auto grid max-w-[1400px] grid-cols-1 gap-5 px-5 py-6 lg:grid-cols-[230px_1fr_340px]">
        {/* Left — layouts */}
        <section className="order-2 lg:order-1">
          {isData && layout ? (
            <>
              <PanelHeader title="Layout" hint={`${layout.fields} Felder`} />
              <div className="thin-scroll max-h-[calc(100vh-180px)] overflow-y-auto pr-1 lg:sticky lg:top-[88px]">
                <LayoutPicker />
              </div>
            </>
          ) : (
            <>
              <PanelHeader title="Seite" />
              <SidePanelNote
                icon={special?.icon ?? 'Map'}
                hex={special?.hex ?? '#94a3b8'}
                title={special?.label ?? 'Sonderseite'}
                text="Eine fest definierte Geräteseite. Sie hat kein konfigurierbares Layout und keine einzelnen Datenfelder — sie wird vom Edge automatisch dargestellt."
              />
            </>
          )}
        </section>

        {/* Center — device */}
        <section className="order-1 flex flex-col items-center lg:order-2">
          {/* Screen filmstrip — the pages you swipe through on the device */}
          <div className="mb-4 w-full max-w-[560px]">
            <div className="mb-2 flex items-center gap-2 px-1">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Screens
              </span>
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] text-neutral-500">{screenCount}</span>
            </div>
            <ScreenFilmstrip />
          </div>

          <div className="mb-3 text-center">
            <div className="text-sm font-semibold text-white">{activeScreen.name}</div>
            <div className="text-xs text-neutral-400">
              {isData && layout
                ? `${layout.label} · ${filled}/${layout.fields} belegt`
                : `Sonderseite · ${special?.description ?? ''}`}
            </div>
          </div>

          <div id={CAPTURE_ID} className="rounded-3xl p-4">
            <DeviceFrame>
              <ScreenPreview
                screen={activeScreen}
                layout={layout}
                width={264}
                interactive
                selectedCell={selectedCell}
                onSelectCell={(i) => selectCell(selectedCell === i ? null : i)}
                onClearCell={clearField}
                onDropField={(i, fieldId) => {
                  assignField(i, fieldId);
                  selectCell(i);
                }}
                onSwapCells={moveAssignment}
              />
            </DeviceFrame>
          </div>

          {isData && (
            <div className="mt-3 flex items-center gap-1.5 text-center text-xs text-neutral-500">
              <MousePointerClick size={13} />
              Kachel wählen, dann rechts ein Feld antippen — oder Feld direkt herüberziehen
            </div>
          )}
        </section>

        {/* Right — field catalog */}
        <section className="order-3 flex min-h-[400px] flex-col lg:sticky lg:top-[88px] lg:h-[calc(100vh-128px)]">
          {isData ? (
            <>
              <PanelHeader title="Datenfelder" hint={`${filled} aktiv`} />
              <div className="flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-3">
                <FieldCatalog />
              </div>
            </>
          ) : (
            <>
              <PanelHeader title="Datenfelder" />
              <SidePanelNote
                icon="Info"
                hex="#94a3b8"
                title="Keine Felder auf dieser Seite"
                text="Sonderseiten wie Karte, Höhenprofil, ClimbPro oder die eBike-Seite zeigen feste Inhalte. Datenfelder lassen sich nur auf Datenscreens vergeben."
              />
            </>
          )}
        </section>
      </main>

      {/* Print-only output */}
      <CheatSheet />
    </div>
  );
}

function PanelHeader({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-bold uppercase tracking-wider text-neutral-300">{title}</h2>
      {hint && <span className="text-xs text-neutral-500">{hint}</span>}
    </div>
  );
}

function SidePanelNote({
  icon,
  hex,
  title,
  text,
}: {
  icon: string;
  hex: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
      <div className="mb-2 flex items-center gap-2">
        <span
          className="flex h-7 w-7 items-center justify-center rounded-lg"
          style={{ background: `${hex}22`, color: hex }}
        >
          {icon === 'Info' ? <Info size={15} /> : <CategoryIcon name={icon} size={15} />}
        </span>
        <span className="text-sm font-semibold text-neutral-100">{title}</span>
      </div>
      <p className="text-xs leading-relaxed text-neutral-400">{text}</p>
    </div>
  );
}
