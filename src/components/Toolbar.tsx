import { useRef, useState } from 'react';
import { Share2, Download, Upload, Printer, ImageDown, RotateCcw } from 'lucide-react';
import { toPng } from 'html-to-image';
import { useStudio } from '../store/useStudio';
import { buildShareUrl } from '../lib/share';
import { sanitizeScreens } from '../lib/sanitize';

function ToolButton({
  icon: Icon,
  label,
  onClick,
  primary,
}: {
  icon: typeof Share2;
  label: string;
  onClick: () => void;
  primary?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        'flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ' +
        (primary
          ? 'bg-emerald-500 text-black hover:bg-emerald-400'
          : 'border border-white/10 bg-white/5 text-neutral-200 hover:bg-white/10')
      }
    >
      <Icon size={15} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

export function Toolbar({ captureId }: { captureId: string }) {
  const snapshot = useStudio((s) => s.snapshot);
  const loadScreens = useStudio((s) => s.loadScreens);
  const resetAll = useStudio((s) => s.resetAll);
  const fileRef = useRef<HTMLInputElement>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  };

  const handleShare = async () => {
    const url = buildShareUrl(snapshot());
    try {
      await navigator.clipboard.writeText(url);
      notify('🔗 Teilbarer Link in die Zwischenablage kopiert');
    } catch {
      window.prompt('Link kopieren:', url);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(snapshot(), null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'edge-screens.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('💾 edge-screens.json gespeichert');
  };

  const handleImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const rawScreens = Array.isArray(parsed) ? parsed : parsed.screens;
        const screens = sanitizeScreens(rawScreens);
        if (!screens.length) throw new Error('empty');
        loadScreens(screens);
        notify('📂 Konfiguration geladen');
      } catch {
        notify('⚠️ Datei konnte nicht gelesen werden');
      }
    };
    reader.readAsText(file);
  };

  const handlePng = async () => {
    const node = document.getElementById(captureId);
    if (!node) return;
    try {
      const dataUrl = await toPng(node, { pixelRatio: 3, backgroundColor: '#0a0c10' });
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'edge-screen.png';
      a.click();
      notify('🖼️ PNG exportiert');
    } catch {
      notify('⚠️ PNG-Export fehlgeschlagen');
    }
  };

  return (
    <div className="relative flex flex-wrap items-center gap-2">
      <ToolButton icon={Share2} label="Link teilen" onClick={handleShare} primary />
      <ToolButton icon={Printer} label="Spickzettel" onClick={() => window.print()} />
      <ToolButton icon={ImageDown} label="PNG" onClick={handlePng} />
      <ToolButton icon={Download} label="Speichern" onClick={handleExportJson} />
      <ToolButton icon={Upload} label="Laden" onClick={() => fileRef.current?.click()} />
      <ToolButton
        icon={RotateCcw}
        label="Reset"
        onClick={() => {
          if (window.confirm('Alle Screens auf das Beispiel zurücksetzen?')) resetAll();
        }}
      />

      <input
        ref={fileRef}
        type="file"
        accept="application/json,.json"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleImport(file);
          e.target.value = '';
        }}
      />

      {toast && (
        <div className="absolute right-0 top-full z-50 mt-2 rounded-lg bg-neutral-800 px-3 py-2 text-sm text-white shadow-lg ring-1 ring-white/10">
          {toast}
        </div>
      )}
    </div>
  );
}
