# Edge Screen Studio 🚴‍♂️

Ein Datenscreen-Designer für den **Garmin Edge Explore 2**. Layouts und Datenfelder
bequem am großen Bildschirm zusammenstellen, in einer originalgetreuen Geräte-Vorschau
sehen — und das Ergebnis als Spickzettel ausdrucken, um es am Gerät nachzubauen.

> Inoffizielles Hilfstool, nicht mit Garmin verbunden.

Die Datenfelder und Seitentypen stammen aus dem offiziellen
[Edge Explore 2 Benutzerhandbuch](https://www8.garmin.com/manuals/webhelp/GUID-E67DE53E-5B08-4903-9767-F58973BC1829/EN-US/GUID-B021F1CE-A8E7-4985-8D8F-C55358077A06.html)
(Datenfelder) sowie der Geräte-Doku zum Bearbeiten von Datenscreens. 1–10 Datenfelder
pro Screen sind ebenfalls so dokumentiert.

## Features

- **Layout-Picker** — Edge-Anordnungen von 1 bis 10 Datenfeldern, inkl.
  „großes Feld oben" und Raster-Varianten.
- **Datenfeld-Katalog** — die vollständige offizielle Feldliste (~65 Felder) in 12
  Kategorien: Geschwindigkeit, Trittfrequenz, Distanz, Höhe, Herzfrequenz, Leistung,
  Navigation, Zeit/Runden, Temperatur, eBike, Beleuchtung, Allgemein. Durchsuchbar,
  gruppiert, mit Markierung sensor-/zubehörpflichtiger Felder. **Graph-Felder**
  (Höhenprofil, Tempo, HF, Leistung, Trittfrequenz) werden als Mini-Diagramm gerendert.
- **Seitentypen** — ein Screen ist entweder eine konfigurierbare Datenfeld-Seite ODER
  eine feste Geräteseite: **Karte**, **Höhenprofil**, **ClimbPro** oder **eBike-Seite** —
  jeweils mit eigener, gerätenaher Darstellung (die Karte ist bewusst KEIN Datenfeld,
  weil sie das auf dem Gerät auch nicht ist).
- **Geräte-Vorschau** in echter Auflösung (240×400) mit Garmin-Statusleiste und Bezel.
- **Workflow** — Kachel anklicken → Feld antippen (springt automatisch zur nächsten
  leeren Kachel), oder Felder per Drag & Drop platzieren; Kacheln tauschen per Drag.
- **Mehrere Datenscreens** verwalten, umbenennen, duplizieren, löschen.
- **Export**
  - **Spickzettel** (Drucken → PDF): pro Screen Layout-Thumbnail + nummerierte
    Feldliste in Lesereihenfolge zum Nachbauen am Gerät.
  - **PNG** der Geräte-Vorschau.
  - **JSON** speichern/laden.
  - **Teilbarer Link** — komplette Konfiguration in der URL kodiert.
- Automatisches Speichern im Browser (localStorage).

## Entwicklung

```bash
npm install
npm run dev      # Dev-Server (http://localhost:5180 via launch.json, sonst 5173)
npm run build    # Typecheck + Production-Build
npm run preview  # Build lokal ansehen
```

## Stack

React + TypeScript · Vite · Tailwind CSS v4 · Zustand (State + Persistenz) ·
lz-string (Link-Sharing) · html-to-image (PNG) · lucide-react (Icons).

## Struktur

```
src/
  data/dataFields.ts   Feld-Katalog + Kategorien
  data/layouts.ts      Layout-Definitionen (Grid-Zellen)
  store/useStudio.ts   Zustand-Store (Screens, Auswahl, Aktionen)
  lib/share.ts         Link-Encoding / -Decoding
  components/          DeviceFrame, ScreenPreview, DataCell, LayoutPicker,
                       FieldCatalog, ScreenTabs, Toolbar, CheatSheet
```
