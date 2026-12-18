import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

function useCountUp(to: number, duration = 1500, delay = 550) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    let t0 = 0;
    const tick = (t: number) => {
      if (!t0) t0 = t;
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [to, duration, delay]);

  return value;
}

const fmt = (n: number) => n.toFixed(1).replace('.', ',');
const MAX = 30;

/** 12,8 % (1950) → 26,8 % (1961) — animated counter + morphing progress bars. */
export default function StatMorph({ compact = false }: { compact?: boolean }) {
  const v1 = useCountUp(12.8);
  const v2 = useCountUp(26.8);

  return (
    <div className={`card wash overflow-hidden ${compact ? 'p-5' : 'p-6'}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="ts-kicker accent-text">Berufstätige Ehefrauen</div>
          <div className="ts-small mt-1.5 text-ink/50">Westdeutschland · Anteil in Prozent</div>
        </div>
        <div className="accent-grad grid h-11 w-11 shrink-0 place-items-center rounded-full text-white shadow-md">
          <TrendingUp className="h-5 w-5" strokeWidth={2.6} />
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[16px] font-bold tracking-wide text-ink/50 tnum">1950</span>
            <span className="ts-year text-[30px] text-ink/70">{fmt(v1)} %</span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-ink/[0.08]">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: '#94A3B8' }}
              initial={{ width: 0 }}
              animate={{ width: `${(v1 / MAX) * 100}%` }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between">
            <span className="text-[16px] font-bold tracking-wide text-ink/50 tnum">1961</span>
            <span className="ts-year accent-text text-[40px]">{fmt(v2)} %</span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-ink/[0.08]">
            <motion.div
              className="accent-grad h-full rounded-full shadow-[0_4px_14px_-6px_rgba(0,0,0,0.5)]"
              initial={{ width: 0 }}
              animate={{ width: `${(v2 / MAX) * 100}%` }}
              transition={{ type: 'spring', stiffness: 60, damping: 16 }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-ink/[0.08] pt-3.5">
        <motion.span
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12.5px] font-extrabold tracking-wide text-white"
        >
          + 14,0 PROZENTPUNKTE
        </motion.span>
        <span className="text-[13px] font-medium italic text-ink/45">(Schildt, 1993, S. 359)</span>
      </div>
    </div>
  );
}
