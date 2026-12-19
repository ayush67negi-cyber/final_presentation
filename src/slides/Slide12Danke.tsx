import { motion } from 'framer-motion';
import { GraduationCap, RotateCcw, Scissors, Sparkles, Users } from 'lucide-react';
import { groupMembers } from '../data/content';
import { themeVars } from '../lib/theme';

type Props = { index: number; total: number; onRestart: () => void };

const pad = (n: number) => String(n).padStart(2, '0');

/* three-tone editorial system: ink navy · deep burgundy · antique gold.
   Every colour below resolves through a theme token, so light and dark
   stay in the same family when the deck is switched on stage. */
export default function Slide12Danke({ index, total, onRestart }: Props) {
  return (
    <div
      className="absolute inset-0 overflow-hidden px-[64px] pb-[58px] pt-[30px]"
      style={themeVars('navy')}
    >
      {/* ——— calm ivory / obsidian ground with a navy + gold ambient glow ——— */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: 'var(--tp-canvas)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(60% 54% at 16% 10%, var(--tp-glow-a), transparent 70%), radial-gradient(54% 50% at 88% 82%, var(--tp-glow-b), transparent 72%)',
        }}
        aria-hidden="true"
      />

      {/* ——— couture Schnittmuster thread, drawn in antique gold ——— */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="stitch" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--tp-gold)" stopOpacity="0.35" />
            <stop offset="55%" stopColor="var(--tp-gold)" stopOpacity="0.75" />
            <stop offset="100%" stopColor="var(--tp-accent)" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -40 726 C 210 726 296 556 542 556 C 800 556 838 664 1084 664 C 1290 664 1352 470 1452 336"
          fill="none"
          stroke="url(#stitch)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="11 13"
          /* pathLength is not part of the strict SVG-motion typings — cast is intentional */
          initial={{ pathLength: 0, opacity: 0 } as never}
          animate={{ pathLength: 1, opacity: 1 } as never}
          transition={{ pathLength: { duration: 2.6, ease: 'easeInOut' }, opacity: { duration: 0.5 } }}
        />
        <motion.path
          d="M -40 800 C 260 800 360 660 620 660 C 900 660 960 760 1200 742"
          fill="none"
          stroke="var(--tp-gold)"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="6 10"
          initial={{ pathLength: 0 } as never}
          animate={{ pathLength: 1 } as never}
          transition={{ pathLength: { duration: 3.1, ease: 'easeInOut', delay: 0.2 } }}
        />
      </svg>

      {/* thread end — antique gold seal with the scissors mark */}
      <motion.div
        className="pointer-events-none absolute"
        style={{ left: 1432, top: 300 }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className="relative grid h-14 w-14 place-items-center rounded-full shadow-[0_18px_34px_-18px_rgba(15,23,42,0.55)]"
          style={{ backgroundColor: 'var(--tp-gold)', color: 'var(--tp-canvas)' }}
        >
          <Scissors className="h-6 w-6" strokeWidth={2.2} />
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ boxShadow: '0 0 0 2px var(--tp-gold)' }}
            animate={{ scale: [1, 1.45], opacity: [0.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeOut' }}
          />
        </div>
        <motion.span
          className="absolute -top-3 -right-2"
          style={{ color: 'var(--tp-gold)' }}
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.65, 1, 0.65], rotate: [0, 18, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles className="h-6 w-6" strokeWidth={2.2} />
        </motion.span>
      </motion.div>

      {/* ——— content ——— */}
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-between">
          <motion.div
            layoutId="section-badge"
            transition={{ type: 'spring', stiffness: 200, damping: 26 }}
            className="pill px-5 py-2.5"
          >
            <span className="accent-grad grid h-7 w-7 place-items-center rounded-full text-[var(--tp-on-accent)]">
              <GraduationCap className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="ts-kicker text-[13px] text-ink">
              Abteilung der Germanistik · Doon Universität, Dehradun
            </span>
          </motion.div>

          <div className="flex items-baseline gap-1.5">
            <span className="tnum text-[22px] font-extrabold leading-none text-ink">{pad(index + 1)}</span>
            <span className="tnum text-[15px] font-bold text-ink-2">/ {pad(total)}</span>
          </div>
        </div>

        <div className="relative flex flex-1 flex-col items-center justify-center">
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="display text-center text-[190px] leading-[0.92] tracking-[-0.03em] text-ink"
          >
            Vielen Dank
            <span style={{ color: 'var(--tp-gold)' }}>.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="serif mt-4 text-center text-[54px] font-semibold tracking-[-0.02em] text-ink-2"
          >
            für Ihre Aufmerksamkeit!
          </motion.p>

          {/* burgundy · gold editorial rule */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.35 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex items-center gap-3"
          >
            <span
              className="h-[3px] w-[92px] rounded-full"
              style={{ backgroundColor: 'var(--tp-accent)' }}
            />
            <span
              className="h-2 w-2 rotate-45"
              style={{ backgroundColor: 'var(--tp-gold)' }}
            />
            <span
              className="h-[3px] w-[92px] rounded-full"
              style={{ backgroundColor: 'color-mix(in srgb, var(--tp-gold) 55%, transparent)' }}
            />
          </motion.div>
        </div>

        {/* ——— editorial footer card ——— */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[26px] border border-line bg-surface shadow-[0_30px_60px_-42px_rgba(15,23,42,0.45)] backdrop-blur-xl"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(112deg, var(--tp-glow-a) 0%, transparent 46%, var(--tp-glow-b) 100%)',
            }}
            aria-hidden="true"
          />
          <div className="relative flex items-center gap-7 px-8 py-6">
            <div className="min-w-0 max-w-[420px]">
              <div className="ts-kicker" style={{ color: 'var(--tp-accent)' }}>
                Projekt
              </div>
              <p className="serif mt-2 text-[21px] font-semibold leading-snug tracking-tight text-ink">
                Mehr als Mode: Weibliches Unternehmertum im westdeutschen Wirtschaftswunder
              </p>
            </div>

            <div className="h-[72px] w-px shrink-0 bg-line" />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" style={{ color: 'var(--tp-gold)' }} strokeWidth={2.6} />
                <span className="ts-kicker text-[13px] text-ink-2">Gruppe</span>
              </div>
              <p className="mt-2.5 text-[18px] font-bold leading-relaxed text-ink">
                {groupMembers.map((m, i) => (
                  <span key={m}>
                    {m}
                    {i < groupMembers.length - 1 && (
                      <span style={{ color: 'var(--tp-gold)' }}> · </span>
                    )}
                  </span>
                ))}
              </p>
            </div>

            <div className="h-[72px] w-px shrink-0 bg-line" />

            <div className="flex shrink-0 flex-col items-end gap-3">
              <span className="rounded-full border border-line bg-canvas px-4 py-1.5 text-[16px] font-bold text-ink-2">
                Betreuer: Rahul Pandey
              </span>
              <button
                type="button"
                onClick={onRestart}
                className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-extrabold transition-transform duration-300 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--tp-accent)',
                  color: 'var(--tp-on-accent)',
                  boxShadow: '0 16px 30px -18px color-mix(in srgb, var(--tp-accent) 65%, transparent)',
                }}
              >
                <RotateCcw className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-180" strokeWidth={2.6} />
                Zurück zum Anfang
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
