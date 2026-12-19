export type ThemeName = 'crimson' | 'gold' | 'teal' | 'cobalt' | 'plum';

export const themes: Record<ThemeName, { accent: string; accent2: string; soft: string; glow: string }> = {
  crimson: { accent: '#E11D48', accent2: '#FF3366', soft: '#FFF1F4', glow: '#FFB3C6' },
  gold: { accent: '#B45309', accent2: '#F59E0B', soft: '#FFF8EC', glow: '#FFD79A' },
  teal: { accent: '#0D9488', accent2: '#10B981', soft: '#EFFCF9', glow: '#A7F3D0' },
  cobalt: { accent: '#2563EB', accent2: '#4F46E5', soft: '#F1F5FF', glow: '#BFD3FF' },
  plum: { accent: '#9D174D', accent2: '#DB2777', soft: '#FFF0F6', glow: '#FBCFE8' },
};

export type SlideMeta = {
  id: string;
  /** 01 … 08 — the badge that morphs across slides */
  section: string;
  sectionLabel: string;
  title: string;
  /** optional high-contrast sub-headline rendered under the title */
  subtitle?: string;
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
    title: 'Einleitung',
    subtitle: 'Mehr als Mode — Weibliches Unternehmertum im westdeutschen Wirtschaftswunder',
    theme: 'crimson',
  },
  {
    id: 'forschungsstand',
    section: '02',
    sectionLabel: 'Forschungsstand',
    title: 'Forschungsstand',
    subtitle: 'Im Forschungsstand werden vier Texte zum Film und zu seinem Thema gelesen und analysiert.',
    theme: 'crimson',
  },
  {
    id: 'forschungsluecke',
    section: '03',
    sectionLabel: 'Forschungslücke',
    title: 'Forschungslücke',
    theme: 'crimson',
  },
  {
    id: 'forschungsfragen',
    section: '04',
    sectionLabel: 'Forschungsfragen',
    title: 'Forschungsfragen',
    subtitle: 'Zwei zentrale Forschungsfragen',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-1a',
    section: '05',
    sectionLabel: 'Nachkriegszeit',
    title: 'Hauptteil 1 A',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-1b',
    section: '06',
    sectionLabel: 'Hauptteil 1 · A',
    title: 'Aenne Burda: Kampf, Freiheit & Filmszenen',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-2a',
    section: '07',
    sectionLabel: 'Konsumkultur',
    title: 'Hauptteil 2 B',
    theme: 'crimson',
  },
  {
    id: 'hauptteil-2b',
    section: '07',
    sectionLabel: 'Internationales Image',
    title: 'Hauptteil 2 B',
    theme: 'crimson',
  },
  {
    id: 'fazit',
    section: '08',
    sectionLabel: 'Zusammenfassung',
    title: 'Schluss',
    theme: 'crimson',
  },
  {
    id: 'literatur',
    section: '08',
    sectionLabel: 'Literaturverzeichnis',
    title: 'Literaturverzeichnis',
    theme: 'teal',
  },
  {
    id: 'danke',
    section: '09',
    sectionLabel: 'Vielen Dank',
    title: 'Vielen Dank',
    theme: 'crimson',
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
  /** journal / publisher / source details — kept dark enough for a projector */
  source: string;
  tag?: string;
};

/** The ten citations of the research paper, in the order used in the paper. */
export const references: Reference[] = [
  {
    authors: 'Akbulut-Yuksel, M., Khamis, M., & Yuksel, M.',
    year: '2011',
    title: 'The long-term effects of postwar reconstruction on female labor market outcomes',
    source: 'IZA Discussion Paper No. 6148, Forschungsinstitut zur Zukunft der Arbeit (IZA).',
  },
  {
    authors: 'Bundeszentrale für politische Bildung (bpb)',
    year: 'o. J.',
    title: 'Gleichberechtigung und Gesetz',
    source: 'Online-Dossier, bpb.',
  },
  {
    authors: 'Internationaler Währungsfonds (IWF)',
    year: '1948',
    title: 'Bericht zur wirtschaftlichen Lage Deutschlands nach dem Zweiten Weltkrieg',
    source: 'International Monetary Fund.',
  },
  {
    authors: 'Meletzky, F. (Regie) & Bielefeldt, R. (Drehbuch)',
    year: '2018',
    title: 'Aenne Burda – Die Wirtschaftswunderfrau (Teil 1)',
    source: 'ARD / Degeto Film / Polyphon Film- und Fernsehgesellschaft (ardmediathek.de).',
  },
  {
    authors: 'Meletzky, F. (Regie) & Bielefeldt, R. (Drehbuch)',
    year: '2018',
    title: 'Aenne Burda – Die Wirtschaftswunderfrau (Teil 2)',
    source: 'ARD / Degeto Film / Polyphon Film- und Fernsehgesellschaft (ardmediathek.de).',
  },
  {
    authors: 'Nye, J. S.',
    year: '1990',
    title: 'Bound to lead: The changing nature of American power',
    source: 'Basic Books.',
  },
  {
    authors: 'Schildt, A.',
    year: '1993',
    title: 'Freizeitverhalten und Massenkultur in den 1950er Jahren',
    source: 'Statistik S. 359.',
  },
  {
    authors: 'Törnvall, G.',
    year: '2025',
    title: "Reading patterns: Dressmaking sections in women's magazines in the 1960s and 1970s",
    source: 'Cultural Studies, 39(4), S. 574–599 (DOI: 10.1080/09502386.2024.2391315).',
  },
  {
    authors: 'Wildt, M.',
    year: '1998',
    title: 'Changes in consumption as social practice in West Germany during the 1950s',
    source: 'In: Getting and spending (S. 301–316), Cambridge University Press.',
  },
  {
    authors: 'Wilts-Heeg, M.',
    year: '2006',
    title: 'Schmale Körper, Schönheit und Diäten in Westdeutschland',
    source: 'Wissenschaftliche Studie.',
  },
];
