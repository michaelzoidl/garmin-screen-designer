import type { ScreenKind } from '../types';

/**
 * Renders one of the Edge Explore 2 built-in pages (not a configurable data grid).
 * Fills its parent; `scale` (1 = full 264px device) tunes font sizes for thumbnails.
 */
export function SpecialPage({ kind, scale = 1 }: { kind: ScreenKind; scale?: number }) {
  switch (kind) {
    case 'map':
      return <MapPage scale={scale} />;
    case 'elevation':
      return <ElevationPage scale={scale} />;
    case 'climbpro':
      return <ClimbProPage scale={scale} />;
    case 'ebike':
      return <EbikePage scale={scale} />;
    default:
      return null;
  }
}

function MapPage({ scale }: { scale: number }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#eceae3]">
      <svg viewBox="0 0 100 160" preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        <g stroke="#d6d3c8" strokeWidth="2.5" fill="none">
          <path d="M-5 40 L105 28" />
          <path d="M-5 110 L105 124" />
          <path d="M22 -5 L14 165" />
          <path d="M78 -5 L88 165" />
        </g>
        <g stroke="#cfccc0" strokeWidth="1.2" fill="none">
          <path d="M-5 78 L105 72" />
          <path d="M52 -5 L56 165" />
        </g>
        {/* magenta planned route */}
        <path
          d="M12 150 C 34 120, 26 96, 50 84 S 80 60, 86 22"
          fill="none"
          stroke="#d6249f"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* position arrow */}
        <g transform="translate(50 84) rotate(26)">
          <path d="M0 -10 L8 9 L0 4 L-8 9 Z" fill="#1769ff" stroke="#fff" strokeWidth="1.4" />
        </g>
      </svg>

      {/* turn instruction chip */}
      <div
        className="absolute left-2 top-2 flex items-center gap-1.5 rounded bg-[#23272e]/92 px-2 py-1 text-white"
        style={{ fontSize: 11 * scale }}
      >
        <span style={{ fontSize: 14 * scale }}>↱</span>
        <span className="font-semibold">2.1 km</span>
      </div>

      {/* bottom data strip */}
      <div
        className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-white/85 px-2 py-1 backdrop-blur-sm"
        style={{ fontSize: 11 * scale }}
      >
        <span className="device-num font-bold text-neutral-900">
          18.3 <span className="text-neutral-500">km</span>
        </span>
        <span className="text-neutral-400">·</span>
        <span className="device-num font-bold text-neutral-900">ETA 15:10</span>
      </div>
    </div>
  );
}

function ElevationPage({ scale }: { scale: number }) {
  const profile = [40, 38, 44, 52, 60, 58, 70, 84, 78, 66, 72, 88, 96, 90];
  const w = 100;
  const h = 64;
  const max = 100;
  const path = profile
    .map((p, i) => `${(i / (profile.length - 1)) * w},${h - (p / max) * (h - 6) - 2}`)
    .join(' ');
  const here = 0.52;

  return (
    <div className="flex h-full w-full flex-col bg-white">
      <div className="flex items-center justify-between px-2 pt-1.5" style={{ fontSize: 10 * scale }}>
        <span className="font-semibold uppercase tracking-wider text-neutral-500">HÖHENPROFIL</span>
        <span className="device-num font-bold text-neutral-800">612 m</span>
      </div>
      <div className="relative min-h-0 flex-1 px-1 pb-1">
        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full">
          <polygon points={`0,${h} ${path} ${w},${h}`} fill="#fb923c" opacity={0.22} />
          <polyline points={path} fill="none" stroke="#ea7317" strokeWidth={2} strokeLinejoin="round" />
          <line x1={here * w} y1={0} x2={here * w} y2={h} stroke="#1769ff" strokeWidth={1.4} strokeDasharray="3 2" />
        </svg>
      </div>
      <div
        className="flex items-center justify-between border-t border-neutral-200 px-2 py-1"
        style={{ fontSize: 10 * scale }}
      >
        <span className="text-neutral-500">
          Anstieg <span className="device-num font-bold text-neutral-800">↑ 845 m</span>
        </span>
        <span className="text-neutral-500">
          Steigung <span className="device-num font-bold text-neutral-800">4.5 %</span>
        </span>
      </div>
    </div>
  );
}

function ClimbProPage({ scale }: { scale: number }) {
  // climb cross-section: bars rising left→right, coloured by gradient bucket
  const segs = [
    { h: 0.3, c: '#16a34a' }, // green  <4%
    { h: 0.42, c: '#16a34a' },
    { h: 0.55, c: '#eab308' }, // yellow 4-7%
    { h: 0.6, c: '#eab308' },
    { h: 0.72, c: '#f97316' }, // orange 7-10%
    { h: 0.8, c: '#f97316' },
    { h: 0.95, c: '#dc2626' }, // red    >10%
    { h: 0.86, c: '#f97316' },
  ];
  const hereIdx = 3;

  return (
    <div className="flex h-full w-full flex-col bg-[#1b1f25] text-white">
      <div className="flex items-center justify-between px-2 pt-1.5" style={{ fontSize: 10 * scale }}>
        <span className="font-semibold uppercase tracking-wider text-neutral-300">CLIMBPRO · 1/3</span>
        <span className="device-num font-bold">3.2 km · ↑ 240 m</span>
      </div>

      <div className="flex min-h-0 flex-1 items-end gap-[2px] px-2 pb-1 pt-2">
        {segs.map((s, i) => (
          <div key={i} className="relative flex-1" style={{ height: '100%' }}>
            <div
              className="absolute bottom-0 w-full rounded-t-[1px]"
              style={{ height: `${s.h * 100}%`, background: s.c, opacity: i < hereIdx ? 0.4 : 1 }}
            />
            {i === hereIdx && (
              <div className="absolute -top-1 left-1/2 -translate-x-1/2" style={{ fontSize: 9 * scale }}>
                ▼
              </div>
            )}
          </div>
        ))}
      </div>

      <div
        className="flex items-center justify-between border-t border-white/10 px-2 py-1"
        style={{ fontSize: 11 * scale }}
      >
        <span className="device-num font-bold text-orange-400">7.4 %</span>
        <span className="text-neutral-400">jetzt</span>
        <span className="device-num font-bold">VAM 720</span>
      </div>
    </div>
  );
}

function EbikePage({ scale }: { scale: number }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-white px-3">
      <div className="text-center">
        <div
          className="font-semibold uppercase tracking-wider text-neutral-500"
          style={{ fontSize: 10 * scale }}
        >
          ASSIST-MODUS
        </div>
        <div className="device-num font-bold text-lime-600" style={{ fontSize: 24 * scale }}>
          TOUR
        </div>
      </div>

      <div className="w-full">
        <div className="mb-1 flex items-center justify-between" style={{ fontSize: 10 * scale }}>
          <span className="font-semibold uppercase tracking-wider text-neutral-500">eBIKE-AKKU</span>
          <span className="device-num font-bold text-neutral-800">64 %</span>
        </div>
        <div className="h-3 w-full overflow-hidden rounded-full bg-neutral-200">
          <div className="h-full rounded-full bg-lime-500" style={{ width: '64%' }} />
        </div>
      </div>

      <div className="flex w-full items-center justify-between border-t border-neutral-200 pt-2" style={{ fontSize: 10 * scale }}>
        <span className="text-neutral-500">
          Reichweite <span className="device-num font-bold text-neutral-800">52 km</span>
        </span>
        <span className="text-neutral-500">
          Schalt <span className="device-num font-bold text-neutral-800">▲</span>
        </span>
      </div>
    </div>
  );
}
