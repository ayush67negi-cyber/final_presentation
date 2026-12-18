import { motion } from 'framer-motion';

/**
 * Persistent morphing background.
 *
 * Mounted once (it never unmounts while presenting), so slide changes only
 * *morph* the orbs instead of re-creating them. `fixed` inside the scaled
 * 1600 × 900 stage resolves to the stage box, so it always fills exactly 16:9.
 *
 * Opacity stays inside 0.18 – 0.28 to keep dark text and glass cards razor
 * sharp on a classroom projector.
 */

type OrbPreset = { c: string; x: number; y: number; s: number; r: number; br: string };

const MORPH_SHAPES = [
  '42% 58% 70% 30% / 45% 45% 55% 55%',
  '60% 40% 30% 70% / 60% 30% 70% 40%',
  '55% 45% 35% 65% / 50% 60% 40% 50%',
];

/** static canvas geometry of the three orbs */
const ORB_BOX = [
  { size: 700, top: -260, left: -200 },
  { size: 760, top: 400, left: 1000 },
  { size: 580, top: 500, left: -160 },
];

/** vibrant palette per narrative block */
const COLOR_GROUPS: [string, string, string][] = [
  ['#E11D48', '#F59E0B', '#FB7185'], // Titelfolie & Einleitung — crimson / gold / coral
  ['#2563EB', '#0D9488', '#38BDF8'], // Forschungsstand & -lücke — cobalt / teal / cyan
  ['#4F46E5', '#F59E0B', '#F43F5E'], // Forschungsfragen — indigo / amber / rose
  ['#E11D48', '#FF3366', '#FBBF24'], // Hauptteil 1 — deep crimson / sunset / gold
  ['#F59E0B', '#0D9488', '#2563EB'], // Hauptteil 2 — amber / emerald-teal / cobalt
  ['#10B981', '#F59E0B', '#E11D48'], // Fazit, Literatur & Dank — emerald / gold / crimson
];

/** per-group drift so the composition travels as the talk progresses */
const GROUP_POS: [number, number][][] = [
  [
    [0, 0],
    [0, 0],
    [0, 0],
  ],
  [
    [-46, 62],
    [64, -74],
    [-34, 34],
  ],
  [
    [56, -42],
    [-86, 54],
    [74, 22],
  ],
  [
    [-64, -34],
    [44, 64],
    [-54, -62],
  ],
  [
    [62, 42],
    [-44, -52],
    [46, 72],
  ],
  [
    [-34, 34],
    [34, 42],
    [-64, -22],
  ],
];

const groupOf = (index: number) =>
  index <= 1 ? 0 : index <= 3 ? 1 : index === 4 ? 2 : index <= 6 ? 3 : index <= 8 ? 4 : 5;

function presetFor(index: number): OrbPreset[] {
  const g = groupOf(index);
  const colors = COLOR_GROUPS[g];
  const pos = GROUP_POS[g];
  const jitter = (index % 2) * 18;

  return colors.map((c, i) => ({
    c,
    x: pos[i][0] + (i % 2 === 0 ? jitter : -jitter),
    y: pos[i][1] + (i % 2 === 0 ? -jitter : jitter),
    s: 1 + ((index + i) % 3) * 0.045,
    r: [0, -8, 12][i] + g * 5,
    br: MORPH_SHAPES[(index + i) % MORPH_SHAPES.length],
  }));
}

const ORB_OPACITY = [0.26, 0.22, 0.2];
const BREATH = [17, 21, 25];

export default function MorphingBackground({ index }: { index: number }) {
  const presets = presetFor(index);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FFFBF5]"
      aria-hidden="true"
    >
      {ORB_BOX.map((box, i) => (
        <div
          key={i}
          className="absolute"
          style={{ width: box.size, height: box.size, top: box.top, left: box.left }}
        >
          {/* ambient breathing loop — independent of the slide morph */}
          <motion.div
            className="h-full w-full will-change-transform"
            style={{ transform: 'translateZ(0)' }}
            animate={{
              x: [0, i === 1 ? -26 : 22, 0],
              y: [0, i === 2 ? -20 : 18, 0],
              scale: [1, 1.05, 1],
              rotate: [0, i % 2 === 0 ? 5 : -6, 0],
            }}
            transition={{ duration: BREATH[i], repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* slide-synced colour, shape and position morph */}
            <motion.div
              className="h-full w-full blur-[110px]"
              style={{ opacity: ORB_OPACITY[i], transform: 'translateZ(0)' }}
              initial={false}
              animate={{
                backgroundColor: presets[i].c,
                borderRadius: presets[i].br,
                x: presets[i].x,
                y: presets[i].y,
                scale: presets[i].s,
                rotate: presets[i].r,
              }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>
      ))}

      {/* editorial grid texture */}
      <div
        className="absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(23,17,15,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,17,15,0.045) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(90% 75% at 50% 40%, #000 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(90% 75% at 50% 40%, #000 25%, transparent 100%)',
        }}
      />

      <div className="grain" />
      <div className="vignette" />
    </div>
  );
}
