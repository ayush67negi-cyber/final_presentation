import { motion } from 'framer-motion';

/**
 * Persistent morphing background — mounted once, never unmounted.
 *
 * Restrained editorial glow: ONE burgundy accent + antique gold + a warm
 * champagne, tuned per mode (light: soft warm ivory, dark: moody obsidian).
 * No rainbow rotation between slides — only a slow drift and a gentle
 * colour/shape morph on navigation.
 */

type Mode = 'light' | 'dark';

type OrbPreset = { c: string; x: number; y: number; s: number; r: number; br: string };

const MORPH_SHAPES = [
  '42% 58% 70% 30% / 45% 45% 55% 55%',
  '60% 40% 30% 70% / 60% 30% 70% 40%',
  '55% 45% 35% 65% / 50% 60% 40% 50%',
];

const ORB_BOX = [
  { size: 720, top: -280, left: -220 },
  { size: 780, top: 380, left: 980 },
  { size: 560, top: 520, left: -140 },
];

/** two-colour system: burgundy family + gold, per mode */
const PALETTE: Record<Mode, [string, string, string]> = {
  light: ['#9F1239', '#B45309', '#E7C6A5'],
  dark: ['#E11D48', '#FBBF24', '#7F1D3A'],
};

const ORB_OPACITY: Record<Mode, [number, number, number]> = {
  light: [0.2, 0.16, 0.14],
  dark: [0.24, 0.17, 0.16],
};

/** slow positional drift so the composition travels subtly as the talk progresses */
const GROUP_POSITION: [number, number][][] = [
  [
    [0, 0],
    [0, 0],
    [0, 0],
  ],
  [
    [-40, 50],
    [56, -60],
    [-28, 26],
  ],
  [
    [48, -36],
    [-70, 44],
    [60, 18],
  ],
  [
    [-54, -28],
    [38, 52],
    [-44, -50],
  ],
  [
    [52, 34],
    [-38, -44],
    [38, 58],
  ],
  [
    [-28, 28],
    [28, 34],
    [-52, -18],
  ],
];

const groupOf = (index: number) =>
  index <= 1 ? 0 : index <= 3 ? 1 : index === 4 ? 2 : index <= 6 ? 3 : index <= 8 ? 4 : 5;

function presetFor(index: number, mode: Mode): OrbPreset[] {
  const g = groupOf(index);
  const colors = PALETTE[mode];
  const pos = GROUP_POSITION[g];
  const jitter = (index % 2) * 14;

  return colors.map((c, i) => ({
    c,
    x: pos[i][0] + (i % 2 === 0 ? jitter : -jitter),
    y: pos[i][1] + (i % 2 === 0 ? -jitter : jitter),
    s: 1 + ((index + i) % 3) * 0.04,
    r: [0, -8, 12][i] + g * 4,
    br: MORPH_SHAPES[(index + i) % MORPH_SHAPES.length],
  }));
}

const BREATH = [17, 21, 25];

export default function MorphingBackground({ index, mode }: { index: number; mode: Mode }) {
  const presets = presetFor(index, mode);

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{ backgroundColor: 'var(--tp-canvas)' }}
      aria-hidden="true"
    >
      {ORB_BOX.map((box, i) => (
        <div key={i} className="absolute" style={{ width: box.size, height: box.size, top: box.top, left: box.left }}>
          {/* ambient breathing loop — independent of the slide morph */}
          <motion.div
            className="h-full w-full will-change-transform"
            style={{ transform: 'translateZ(0)' }}
            animate={{
              x: [0, i === 1 ? -24 : 20, 0],
              y: [0, i === 2 ? -18 : 16, 0],
              scale: [1, 1.05, 1],
              rotate: [0, i % 2 === 0 ? 5 : -6, 0],
            }}
            transition={{ duration: BREATH[i], repeat: Infinity, ease: 'easeInOut' }}
          >
            {/* slide-synced colour, shape and position morph */}
            <motion.div
              className="h-full w-full blur-[110px]"
              style={{ transform: 'translateZ(0)' }}
              initial={false}
              animate={{
                backgroundColor: presets[i].c,
                borderRadius: presets[i].br,
                x: presets[i].x,
                y: presets[i].y,
                scale: presets[i].s,
                rotate: presets[i].r,
                opacity: ORB_OPACITY[mode][i],
              }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        </div>
      ))}

      {/* editorial grid texture */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, color-mix(in srgb, var(--tp-ink) 5%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--tp-ink) 5%, transparent) 1px, transparent 1px)',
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
