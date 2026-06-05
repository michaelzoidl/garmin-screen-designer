import { useStudio } from '../store/useStudio';
import { LAYOUT_BY_ID } from '../data/layouts';
import { FIELD_BY_ID, CATEGORY_BY_ID, SPECIAL_BY_KIND } from '../data/dataFields';
import { ScreenPreview } from './ScreenPreview';

/**
 * Print-only "cheat sheet": one block per screen with a device thumbnail and a
 * numbered field list, ready to lay next to the Edge while configuring it.
 */
export function CheatSheet() {
  const screens = useStudio((s) => s.screens);

  return (
    <div
      className="print-only"
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact', color: '#111' }}
    >
      <div style={{ marginBottom: 16 }}>
        <h1 style={{ fontSize: 22, fontWeight: 800, margin: 0 }}>
          Edge Screen Studio — Datenscreen-Spickzettel
        </h1>
        <p style={{ fontSize: 12, color: '#555', margin: '4px 0 0' }}>
          Garmin Edge Explorer 2 · {screens.length} Datenscreen
          {screens.length === 1 ? '' : 's'} · Felder in Lesereihenfolge (oben → unten, links →
          rechts)
        </p>
      </div>

      {screens.map((screen, idx) => {
        const isData = screen.kind === 'data';
        const layout = isData ? LAYOUT_BY_ID[screen.layoutId] : undefined;
        const special = isData ? undefined : SPECIAL_BY_KIND[screen.kind];
        return (
          <div
            key={screen.id}
            style={{
              display: 'flex',
              gap: 20,
              padding: '14px 0',
              borderTop: '1px solid #ddd',
              breakInside: 'avoid',
            }}
          >
            <div style={{ flexShrink: 0 }}>
              <ScreenPreview screen={screen} layout={layout} width={150} interactive={false} />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 16, fontWeight: 700 }}>
                {idx + 1}. {screen.name}
              </div>
              <div style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>
                {isData && layout ? `Layout: ${layout.label}` : `Sonderseite: ${special?.label}`}
              </div>

              {!isData && (
                <div style={{ fontSize: 13, color: '#444' }}>
                  {special?.description}. Feste Geräteseite — keine konfigurierbaren Datenfelder.
                  <br />
                  Am Gerät über <em>Datenscreens → Hinzufügen</em> aktivieren.
                </div>
              )}

              {isData && layout && (
              <ol style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {layout.cells.map((_, i) => {
                  const fieldId = screen.assignments[i];
                  const field = fieldId ? FIELD_BY_ID[fieldId] : null;
                  const cat = field ? CATEGORY_BY_ID[field.category] : null;
                  return (
                    <li
                      key={i}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 8,
                        padding: '3px 0',
                        fontSize: 13,
                      }}
                    >
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: 18,
                          height: 18,
                          borderRadius: 4,
                          background: '#111',
                          color: '#fff',
                          fontSize: 11,
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {i + 1}
                      </span>
                      {cat && (
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: cat.hex,
                            flexShrink: 0,
                          }}
                        />
                      )}
                      <span style={{ fontWeight: 600 }}>
                        {field ? field.label : '— leer —'}
                      </span>
                      {field?.unit && (
                        <span style={{ color: '#888' }}>({field.unit})</span>
                      )}
                      {field?.needsSensor && (
                        <span style={{ color: '#b45309', fontSize: 11 }}>· Sensor nötig</span>
                      )}
                    </li>
                  );
                })}
              </ol>
              )}
            </div>
          </div>
        );
      })}

      <p style={{ fontSize: 10, color: '#999', marginTop: 16 }}>
        Erstellt mit Edge Screen Studio · inoffizielles Hilfstool, nicht mit Garmin verbunden.
      </p>
    </div>
  );
}
