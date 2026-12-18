export type ThemeName = 'crimson' | 'gold' | 'teal' | 'cobalt' | 'plum';

export const themes: Record<ThemeName, { accent: string; accent2: string; soft: string; glow: string }> = {
  crimson: { accent: '#E11D48', accent2: '#FF3366', soft: '#FFF1F4', glow: '#FFB3C6' },
  gold: { accent: '#D97706', accent2: '#F59E0B', soft: '#FFF8EC', glow: '#FFD79A' },
  teal: { accent: '#0D9488', accent2: '#10B981', soft: '#EFFCF9', glow: '#A7F3D0' },
  cobalt: { accent: '#2563EB', accent2: '#4F46E5', soft: '#F1F5FF', glow: '#BFD3FF' },
  plum: { accent: '#9D174D', accent2: '#DB2777', soft: '#FFF0F6', glow: '#FBCFE8' },
};

export type SlideMeta = {
  id: string;
  /** 01 … 07 — the badge that morphs across slides */
  section: string;
  sectionLabel: string;
  title: string;
  theme: ThemeName;
};

export const slides: SlideMeta[] = [
  {
    id: 'titel',
    section: '00',
    sectionLabel: 'Titelfolie',
    title: 'Mehr als Mode',
    theme: 'crimson',
  },
  {
    id: 'einleitung',
    section: '01',
    sectionLabel: 'Einleitung',
    title: 'Mehr als Mode — Weibliches Unternehmertum im westdeutschen Wirtschaftswunder',
    theme: 'cobalt',
  },
  {
    id: 'forschungsstand',
    section: '02',
    sectionLabel: 'Forschungsstand',
    title: 'Vier Themen der Forschung',
    theme: 'gold',
  },
  {
    id: 'forschungsluecke',
    section: '03',
    sectionLabel: 'Forschungslücke',
    title: 'Bisherige Forschung und die Forschungslücke',
    theme: 'teal',
  },
  {
    id: 'forschungsfragen',
    section: '04',
    sectionLabel: 'Forschungsfragen',
    title: 'Zwei zentrale Forschungsfragen',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-1a',
    section: '05',
    sectionLabel: 'Hauptteil 1 · a',
    title: 'Frauen im Nachkriegswestdeutschland',
    theme: 'teal',
  },
  {
    id: 'hauptteil-1b',
    section: '05',
    sectionLabel: 'Hauptteil 1 · b',
    title: 'Aenne Burda: Kampf, Freiheit & Filmszenen',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-2a',
    section: '06',
    sectionLabel: 'Hauptteil 2 · a',
    title: 'Wie trug Aenne Burda zur Entwicklung der Konsumkultur bei?',
    theme: 'gold',
  },
  {
    id: 'hauptteil-2b',
    section: '06',
    sectionLabel: 'Hauptteil 2 · b',
    title: 'Burda, Schnittmuster und das sich wandelnde internationale Image der BRD',
    theme: 'cobalt',
  },
  {
    id: 'fazit',
    section: '07',
    sectionLabel: 'Fazit / Schluss',
    title: 'Fazit: Mehr als nur eine Geschäftsfrau',
    theme: 'plum',
  },
  {
    id: 'literatur',
    section: '07',
    sectionLabel: 'Literaturverzeichnis',
    title: 'Literaturverzeichnis & Danke',
    theme: 'teal',
  },
];

export type FilmShot = {
  id: number;
  label: string;
  part: string;
  timecode: string;
  title: string;
  quote: string;
  note: string;
  file: string;
};

/** The exact five screenshots taken from the film (Part 1). */
export const filmShots: FilmShot[] = [
  {
    id: 1,
    label: 'Bild 1',
    part: 'Part 1',
    timecode: '00:15:32',
    title: 'Trümmerfrauen beim Wiederaufbau',
    quote: 'Melancholische Musik, Stimmengewirr, Babyschreie',
    note: 'Frauen räumen Schutt, während Männer fehlen – der Ausgangspunkt der Nachkriegsgesellschaft.',
    file: 'bild-1.jpg',
  },
  {
    id: 2,
    label: 'Bild 2',
    part: 'Part 1',
    timecode: '00:46:08',
    title: 'Finanzielle Kontrolle',
    quote: '„Du hast kein Konto, wie willst du da Geschäfte machen?“',
    note: 'Der Ehemann verfügt über das Geld – ohne Konto bleibt Aenne wirtschaftlich unmündig.',
    file: 'bild-2.jpg',
  },
  {
    id: 3,
    label: 'Bild 3',
    part: 'Part 1',
    timecode: '01:25:17',
    title: 'Die Schulden des Verlags',
    quote: '„Das sind 200.000 Mark.“',
    note: 'Der geerbte Verlag ist hoch verschuldet – die Übernahme ist ein riskanter Neuanfang.',
    file: 'bild-3.jpg',
  },
  {
    id: 4,
    label: 'Bild 4',
    part: 'Part 1',
    timecode: '00:48:36',
    title: 'Spott von Familie & Gesellschaft',
    quote: '„So ein Blödsinn! Nur wegen dem Betrug muss man nicht gleich arbeiten gehen.“',
    note: 'Berufstätigkeit einer Ehefrau gilt als unschicklich – Aenne arbeitet trotzdem.',
    file: 'bild-4.jpg',
  },
  {
    id: 5,
    label: 'Bild 5',
    part: 'Part 1',
    timecode: '01:26:15',
    title: 'Aenne übernimmt den Verlag trotz Schulden',
    quote: 'Trotz Schulden übernimmt Aenne die Verantwortung für den Verlag.',
    note: 'Der Moment, in dem aus einer Schneiderin eine Unternehmerin wird.',
    file: 'bild-5.jpg',
  },
];

export const groupMembers = [
  'Avnish Bhatt',
  'Shobhit Bailwal',
  'Ayush Negi',
  'Snehaa Semwal',
  'Anshika Buttola',
];

export type Reference = {
  authors: string;
  year: string;
  title: string;
  source: string;
  tag: string;
};

export const references: Reference[] = [
  {
    authors: 'Akbulut-Yuksel, Mevlude; Khamis, Melanie; Yuksel, Mutlu',
    year: '2011',
    title: 'Rubble Women: The Long-Term Effects of Postwar Reconstruction on Female Labor Market Outcomes',
    source: 'IZA Discussion Paper No. 6148. Bonn: IZA.',
    tag: 'Trümmerfrauen',
  },
  {
    authors: 'Bundeszentrale für politische Bildung (bpb)',
    year: 'o. J.',
    title: 'Die Frau in der Nachkriegszeit — Dossier Geschichte',
    source: 'Bonn: bpb. Online-Dossier (Zugriff 2025).',
    tag: 'Nachkriegszeit',
  },
  {
    authors: 'Internationaler Währungsfonds (IWF)',
    year: '1948',
    title: 'Annual Report of the Executive Directors 1948',
    source: 'Washington, D.C.: International Monetary Fund.',
    tag: 'Währungsreform',
  },
  {
    authors: 'Meletzky, Franziska; Bielefeldt',
    year: '2018',
    title: 'Aenne Burda – Die Wirtschaftswunderfrau, Teil 1',
    source: 'Fernsehfilm (2018), ARD/ZDF.',
    tag: 'Quelle Film',
  },
  {
    authors: 'Meletzky, Franziska; Bielefeldt',
    year: '2018',
    title: 'Aenne Burda – Die Wirtschaftswunderfrau, Teil 2',
    source: 'Fernsehfilm (2018), ARD/ZDF.',
    tag: 'Quelle Film',
  },
  {
    authors: 'Nye, Joseph S.',
    year: '1990',
    title: 'Soft Power',
    source: 'In: Foreign Policy, Nr. 80 (Herbst 1990), S. 153–171.',
    tag: 'Soft Power',
  },
  {
    authors: 'Schildt, Axel',
    year: '1993',
    title: 'Moderne Zeiten. Freizeit, Massenmedien und „Zeitgeist“ in der Bundesrepublik der 50er Jahre',
    source: 'Hamburg: Christians. (Statistik S. 359)',
    tag: 'Frauen & Erwerbsarbeit',
  },
  {
    authors: 'Törnvall, Gunilla',
    year: '2025',
    title: 'Reading Patterns: Dressmaking Sections in Women’s Magazines in the 1960s and 1970s',
    source: 'Wissenschaftlicher Aufsatz.',
    tag: 'Schnittmuster',
  },
  {
    authors: 'Wildt, Michael',
    year: '1998',
    title: 'Am Beginn der „Konsumgesellschaft“. Mangelerfahrung, Lebenshaltung, Wohlstandshoffnung in Westdeutschland in den fünfziger Jahren',
    source: 'Hamburg: Ergebnisse Verlag.',
    tag: 'Konsum & Wirtschaft',
  },
  {
    authors: 'Wilts-Heeg, Anja',
    year: '2006',
    title: 'Frauen, Mode und wirtschaftlicher Wandel in der Bundesrepublik',
    source: 'Beitrag zur Geschichte der Nachkriegsgesellschaft.',
    tag: 'Mode & Gesellschaft',
  },
];
