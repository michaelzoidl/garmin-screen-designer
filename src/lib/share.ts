import { compressToEncodedURIComponent, decompressFromEncodedURIComponent } from 'lz-string';
import type { ScreenConfig, ScreenKind, StudioSnapshot } from '../types';
import { sanitizeScreen } from './sanitize';
import { makeId } from './ids';

export { makeId };

/** Compact tuple form: [name, kind, layoutId, assignments[]] per screen. */
type ScreenTuple = [string, ScreenKind, string, (string | null)[]];

export function encodeSnapshot(snapshot: StudioSnapshot): string {
  const tuples: ScreenTuple[] = snapshot.screens.map((s) => [
    s.name,
    s.kind,
    s.layoutId,
    s.assignments,
  ]);
  return compressToEncodedURIComponent(JSON.stringify({ v: 2, s: tuples }));
}

/** Returns validated screens, or null when the payload is unusable. */
export function decodeSnapshot(encoded: string): ScreenConfig[] | null {
  try {
    const raw = decompressFromEncodedURIComponent(encoded);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { v: number; s: ScreenTuple[] };
    if (!parsed?.s || !Array.isArray(parsed.s)) return null;

    const screens: ScreenConfig[] = [];
    for (const [name, kind, layoutId, assignments] of parsed.s) {
      const screen = sanitizeScreen({ name, kind, layoutId, assignments });
      if (screen) screens.push(screen);
    }
    return screens.length ? screens : null;
  } catch {
    return null;
  }
}

const SHARE_PREFIX = '#s=';

export function readShareFromUrl(): ScreenConfig[] | null {
  const hash = window.location.hash;
  if (!hash.startsWith(SHARE_PREFIX)) return null;
  return decodeSnapshot(hash.slice(SHARE_PREFIX.length));
}

export function buildShareUrl(snapshot: StudioSnapshot): string {
  const base = window.location.origin + window.location.pathname;
  return `${base}${SHARE_PREFIX}${encodeSnapshot(snapshot)}`;
}

export function clearShareFromUrl(): void {
  history.replaceState(null, '', window.location.origin + window.location.pathname);
}
