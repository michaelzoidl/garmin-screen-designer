import type { ScreenConfig, ScreenKind } from '../types';
import { LAYOUT_BY_ID } from '../data/layouts';
import { FIELD_BY_ID, SPECIAL_BY_KIND } from '../data/dataFields';
import { makeId } from './ids';

interface RawScreen {
  name?: unknown;
  kind?: unknown;
  layoutId?: unknown;
  assignments?: unknown;
}

/**
 * Validates an untrusted screen (from a shared link, imported JSON, or old
 * persisted state) against the current catalogue. Returns a fresh-id screen or
 * null if it can't be salvaged. Unknown fields/layouts are dropped, not kept.
 */
export function sanitizeScreen(raw: RawScreen | null | undefined): ScreenConfig | null {
  if (!raw || typeof raw !== 'object') return null;

  const name =
    typeof raw.name === 'string' && raw.name.trim() ? (raw.name as string) : 'Screen';
  const kind = (typeof raw.kind === 'string' ? raw.kind : 'data') as ScreenKind;

  if (kind !== 'data') {
    if (!SPECIAL_BY_KIND[kind]) return null;
    return { id: makeId(), name, kind, layoutId: '', assignments: [] };
  }

  const layoutId = typeof raw.layoutId === 'string' ? raw.layoutId : '';
  const layout = LAYOUT_BY_ID[layoutId];
  if (!layout) return null;

  const src = Array.isArray(raw.assignments) ? (raw.assignments as unknown[]) : [];
  const assignments = Array.from({ length: layout.fields }, (_, i) => {
    const id = src[i];
    return typeof id === 'string' && FIELD_BY_ID[id] ? id : null;
  });

  return { id: makeId(), name, kind: 'data', layoutId, assignments };
}

export function sanitizeScreens(raw: unknown): ScreenConfig[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((s) => sanitizeScreen(s as RawScreen)).filter((s): s is ScreenConfig => !!s);
}
