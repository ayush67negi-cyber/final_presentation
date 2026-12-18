# Mehr als Mode — Weibliches Unternehmertum im westdeutschen Wirtschaftswunder

Präsentations-Website (12 Folien, 16:9) zur Filmanalyse von **Aenne Burda – Die Wirtschaftswunderfrau (2018)**.
Abteilung der Germanistik · Doon Universität, Dehradun · Gruppenforschungsprojekt I · B.A. (Hons.) German, 5. Semester · Betreuer: Rahul Pandey.

Gebaut mit **React + Vite + TypeScript**, **Tailwind CSS 4**, **Framer Motion** (Shared-Element-`layoutId`-Morphing),
**Lucide Icons** und **Supabase Storage** für die fünf Filmscreenshots.

---

## Schnellstart

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # Produktionsbuild nach dist/
npm run preview  # gebauten Build lokal testen
```

Die Präsentation läuft **komplett offline** — Schriften sind lokal gebündelt (`@fontsource-variable`),
die Screenshots liegen in `public/screenshots/`.

## Die 5 Filmscreenshots ersetzen

1. Dateien nach `public/screenshots/` legen und **exakt** so benennen:

   | Datei            | Szene                                     | Timecode    |
   | ---------------- | ----------------------------------------- | ----------- |
   | `bild-1.jpg`     | Trümmerfrauen beim Wiederaufbau           | `00:15:32`  |
   | `bild-2.jpg`     | Finanzielle Kontrolle („Du hast kein Konto …“) | `00:46:08`  |
   | `bild-3.jpg`     | Die Schulden des Verlags („… 200.000 Mark.“)   | `01:25:17`  |
   | `bild-4.jpg`     | Spott von Familie & Gesellschaft          | `00:48:36`  |
   | `bild-5.jpg`     | Aenne übernimmt den Verlag trotz Schulden | `01:26:15`  |

   (`.jpg`, `.jpeg`, `.png` und `.webp` funktionieren über den Upload-Button ebenfalls.)

2. **Oder ohne Code:** in der Präsentation unten links auf das Bild-Symbol klicken
   → *Screenshot-Verwaltung* → bei jeder Szene **„Ersetzen“**. Die Datei wird in den
   öffentlichen Supabase-Bucket `film-screenshots` hochgeladen und sofort angezeigt.
   Mit dem Zurücksetzen-Pfeil gilt wieder die lokale Datei.

## Supabase

- Projekt: `qmsuxzcajcndlausvdei.supabase.co`
- Bucket: **`film-screenshots`** (öffentlich lesbar, Upload per anon/publishable Key,
  max. 10 MB pro Bild, nur `image/jpeg|png|webp`)
- Der Client lädt zuerst die Cloud-Version und fällt bei jedem Fehler automatisch auf
  `/public/screenshots/` zurück (onError-Fallback + Offline-Betrieb).
- Zugangsdaten überschreibbar über `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`
  (siehe `.env.example`). Die eingetragenen Standardwerte sind öffentliche Client-Keys.

## Steuerung

| Taste | Funktion |
| --- | --- |
| `→` / `Space` / `PageDown` | nächste Folie |
| `←` / `PageUp` | vorherige Folie |
| `F` | Vollbild (Chrome-Leiste blendet sich automatisch aus) |
| `G` | Folienübersicht |
| `Home` / `End` | erste / letzte Folie |
| `Esc` | Lightbox, Übersicht oder Panel schließen |

In der vergrößerten Filmszene wechseln `←` / `→` zwischen den fünf Screenshots.

## Struktur

```
src/
  App.tsx              16:9-Bühne, Navigation, Tastatur, Lightbox-State
  data/content.ts      Folien-Metadaten, Filmszenen, Literatur (Texte hier anpassen!)
  components/          Morphing-Hintergrund, Bühnenrahmen, Morph-Karten, Filmszenen, Chrome, Admin-Panel
  slides/              Slide01 … Slide11
  lib/                 Supabase-Client, Screenshot-Auflösung, Theme-Variablen
public/screenshots/    bild-1.jpg … bild-5.jpg
```

> Bibliografie: Titel/Quellen liegen gebündelt in `src/data/content.ts` (`references`) —
> dort lassen sich die Angaben in Sekunden an die endgültige Seminararbeit anpassen.

## Deployment

`vercel.json` ist vorbereitet (Framework `vite`, Output `dist`). Ein Push auf den Branch
löst das Deployment aus; alternativ `vercel --prod` im Projektordner.
