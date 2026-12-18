import { motion } from 'framer-motion';
import { themes, type ThemeName } from '../data/content';

type Props = { theme: ThemeName };

/**
 * Organic mesh-gradient backdrop: large blurred orbs that drift, breathe and
 * re-tint to match the theme colour of the current slide.
 */
export default function MeshBackground({ theme }: Props) {
  const t = themes[theme];
  const tint = { backgroundColor: t.accent, transition: { duration: 1.1, ease: 'easeInOut' as const } };
  const tint2 = { backgroundColor: t.accent2, transition: { duration: 1.1, ease: 'easeInOut' as const } };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-[#FFFBF5]" />

      {/* accent orb — top left */}
      <motion.div
        className="absolute rounded-full blur-[90px]"
        style={{ width: 640, height: 640, top: -220, left: -160, opacity: 0.32 }}
        animate={{ ...tint, x: [0, 46, -12, 0], y: [0, 34, 8, 0], scale: [1, 1.08, 0.98, 1] }}
        transition={{
          backgroundColor: { duration: 1.1 },
          x: { duration: 22, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 26, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 18, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* secondary orb — bottom right */}
      <motion.div
        className="absolute rounded-full blur-[100px]"
        style={{ width: 700, height: 700, bottom: -300, right: -180, opacity: 0.24 }}
        animate={{ ...tint2, x: [0, -50, 10, 0], y: [0, -26, 12, 0], scale: [1, 1.1, 0.96, 1] }}
        transition={{
          backgroundColor: { duration: 1.1 },
          x: { duration: 26, repeat: Infinity, ease: 'easeInOut' },
          y: { duration: 20, repeat: Infinity, ease: 'easeInOut' },
          scale: { duration: 24, repeat: Infinity, ease: 'easeInOut' },
        }}
      />

      {/* fixed cyan glow — centre right */}
      <motion.div
        className="absolute rounded-full blur-[110px]"
        style={{ width: 520, height: 520, top: 180, right: 60, backgroundColor: '#22D3EE', opacity: 0.16 }}
        animate={{ x: [0, -34, 22, 0], y: [0, 26, -14, 0], scale: [1, 1.12, 0.94, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* warm gold glow — bottom left */}
      <motion.div
        className="absolute rounded-full blur-[100px]"
        style={{ width: 460, height: 460, bottom: -140, left: 120, backgroundColor: '#FFB703', opacity: 0.18 }}
        animate={{ x: [0, 40, -18, 0], y: [0, -30, 10, 0], scale: [1, 1.06, 1, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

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
