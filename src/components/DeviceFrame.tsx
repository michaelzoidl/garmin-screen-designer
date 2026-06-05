import type { ReactNode } from 'react';

/**
 * Garmin Edge Explorer 2 inspired bezel. Wraps the live screen preview.
 * Buttons: power (left), Lap + Start/Stop (right).
 */
export function DeviceFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative select-none">
      {/* side buttons */}
      <div className="absolute left-[-6px] top-[88px] h-12 w-2 rounded-l-md bg-neutral-700 shadow-md" />
      <div className="absolute right-[-6px] top-[120px] h-10 w-2 rounded-r-md bg-neutral-700 shadow-md" />
      <div className="absolute right-[-6px] top-[200px] h-10 w-2 rounded-r-md bg-neutral-700 shadow-md" />

      <div className="rounded-[28px] bg-gradient-to-b from-neutral-800 to-neutral-900 p-3 shadow-2xl ring-1 ring-white/10">
        <div className="rounded-[20px] bg-black p-2 shadow-inner">
          <div className="overflow-hidden rounded-[12px] ring-1 ring-black/40">
            {children}
          </div>
          <div className="flex items-center justify-center pt-2">
            <span className="text-[10px] font-semibold tracking-[0.25em] text-neutral-400">
              GARMIN
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
