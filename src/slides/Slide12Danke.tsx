import { motion } from 'framer-motion';
import {
  GraduationCap,
  MessageCircleQuestion,
  RotateCcw,
  Scissors,
  Sparkles,
  Users,
} from 'lucide-react';
import { groupMembers } from '../data/content';
import { themeVars } from '../lib/theme';

type Props = { index: number; total: number; onRestart: () => void };

const pad = (n: number) => String(n).padStart(2, '0');

/* tasteful gold & crimson confetti — one short burst when the slide lands */
const confetti = [
  { x: -320, y: -140, r: -18, c: '#E11D48', d: 0 },
  { x: 300, y: -170, r: 24, c: '#F59E0B', d: 0.05 },
  { x: -190, y: 130, r: 12, c: '#F59E0B', d: 0.1 },
  { x: 380, y: 90, r: -30, c: '#0D9488', d: 0.08 },
  { x: -420, y: -10, r: 40, c: '#E11D48', d: 0.12 },
  { x: 210, y: 165, r: 8, c: '#2563EB', d: 0.06 },
  { x: -90, y: -190, r: -24, c: '#F59E0B', d: 0.14 },
  { x: 440, y: -40, r: 18, c: '#E11D48', d: 0.1 },
];

export default function Slide12Danke({ index, total, onRestart }: Props) {
  return (
    <div className="absolute inset-0 overflow-hidden px-[64px] pb-[58px] pt-[30px]" style={themeVars('crimson')}>
      {/* ——— breathing pastel orbs ——— */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <motion.div
          className="absolute rounded-full blur-[100px]"
          style={{
            width: 620,
            height: 620,
            top: -220,
            left: -160,
            background: 'radial-gradient(circle at 40% 40%, #FF3366, #E11D48 60%, transparent 72%)',
          }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.34, 0.46, 0.34], x: [0, 30, 0], y: [0, 22, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute rounded-full blur-[110px]"
          style={{
            width: 680,
            height: 680,
            bottom: -300,
            right: -200,
            background: 'radial-gradient(circle at 50% 50%, #FBBF24, #F59E0B 55%, transparent 72%)',
          }}
          animate={{ scale: [1.06, 1, 1.06], opacity: [0.3, 0.42, 0.3], x: [0, -36, 0], y: [0, -20, 0] }}
          transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute rounded-full blur-[110px]"
          style={{
            width: 520,
            height: 520,
            top: 250,
            left: 520,
            background: 'radial-gradient(circle at 50% 50%, #2DD4BF, #0D9488 60%, transparent 74%)',
          }}
          animate={{ scale: [1, 1.14, 1], opacity: [0.16, 0.26, 0.16], x: [0, 40, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* ——— couture Schnittmuster thread ——— */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="stitch" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#E11D48" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#0D9488" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <motion.path
          d="M -40 726 C 210 726 296 556 542 556 C 800 556 838 664 1084 664 C 1290 664 1352 470 1452 336"
          fill="none"
          stroke="url(#stitch)"
          strokeWidth="2.6"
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
          stroke="#E11D48"
          strokeOpacity="0.16"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="6 10"
          initial={{ pathLength: 0 } as never}
          animate={{ pathLength: 1 } as never}
          transition={{ pathLength: { duration: 3.1, ease: 'easeInOut', delay: 0.2 } }}
        />
      </svg>

      {/* thread end — golden scissors + sparkle */}
      <motion.div
        className="pointer-events-none absolute"
        style={{ left: 1432, top: 300 }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2.2, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-[#F59E0B] to-[#E11D48] text-white shadow-[0_18px_34px_-16px_rgba(225,29,72,0.75)]">
          <Scissors className="h-6 w-6" strokeWidth={2.2} />
          <motion.span
            className="absolute inset-0 rounded-full ring-2 ring-[#F59E0B]/40"
            animate={{ scale: [1, 1.5], opacity: [0.55, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
          />
        </div>
        <motion.span
          className="absolute -top-3 -right-2 text-[#F59E0B]"
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.7, 1, 0.7], rotate: [0, 18, 0] }}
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
            <span className="accent-grad grid h-7 w-7 place-items-center rounded-full text-white">
              <GraduationCap className="h-4 w-4" strokeWidth={2.5} />
            </span>
            <span className="ts-kicker text-[12px] text-[#0F172A]">
              Abteilung der Germanistik · Doon Universität, Dehradun
            </span>
          </motion.div>

          <div className="flex items-baseline gap-1.5">
            <span className="tnum text-[22px] font-extrabold leading-none text-ink/80">{pad(index + 1)}</span>
            <span className="tnum text-[15px] font-bold text-ink/30">/ {pad(total)}</span>
          </div>
        </div>

        <div className="relative flex flex-1 flex-col items-center justify-center">
          {/* confetti burst */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
            {confetti.map((c, i) => (
              <motion.span
                key={i}
                className="absolute h-2 w-2 rounded-[2px]"
                style={{ backgroundColor: c.c }}
                initial={{ x: 0, y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                animate={{
                  x: [0, c.x * 0.75, c.x],
                  y: [0, c.y * 0.8, c.y + 40],
                  opacity: [0, 1, 0],
                  scale: [0.4, 1, 0.6],
                  rotate: c.r * 4,
                }}
                transition={{ duration: 1.9, delay: 0.45 + c.d, ease: 'easeOut' }}
              />
            ))}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="display bg-gradient-to-r from-[#E11D48] via-[#C2185B] to-[#F59E0B] bg-clip-text text-center text-[176px] text-transparent"
            style={{ WebkitTextFillColor: 'transparent' }}
          >
            Vielen Dank
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="serif mt-2 text-center text-[46px] font-semibold tracking-[-0.02em] text-[#1E293B]"
          >
            für Ihre Aufmerksamkeit!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scaleX: 0.4 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 flex items-center gap-3"
          >
            <span className="h-[2px] w-16 rounded-full bg-gradient-to-r from-transparent to-[#E11D48]" />
            <span className="h-2 w-2 rotate-45 bg-[#F59E0B]" />
            <span className="h-[2px] w-16 rounded-full bg-gradient-to-l from-transparent to-[#0D9488]" />
          </motion.div>

          {/* Q&A callout with shimmering gradient border */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="relative mt-7 overflow-hidden rounded-full p-[3px] shadow-[0_20px_45px_-28px_rgba(225,29,72,0.8)]"
          >
            <motion.span
              className="absolute left-1/2 top-1/2 h-[260%] w-[260%] -translate-x-1/2 -translate-y-1/2"
              style={{
                background:
                  'conic-gradient(from 0deg, #E11D48, #F59E0B, #0D9488, #2563EB, #DB2777, #E11D48)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
            />
            <div className="relative flex items-center gap-3.5 rounded-full bg-[#FFFBF5] px-9 py-4">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#0F172A] text-white">
                <MessageCircleQuestion className="h-[18px] w-[18px]" strokeWidth={2.4} />
              </span>
              <span className="text-[20px] font-bold tracking-tight text-[#0F172A]">
                Haben Sie noch Fragen?
              </span>
              <span className="h-5 w-px bg-[#0F172A]/15" />
              <span className="text-[19px] font-medium text-[#334155]">Wir freuen uns auf die Diskussion.</span>
            </div>
          </motion.div>
        </div>

        {/* ——— glass finishing card ——— */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[26px] border border-white/70 bg-white/55 px-7 py-5 shadow-[0_30px_60px_-40px_rgba(23,17,15,0.55)] backdrop-blur-xl"
        >
          <div
            className="pointer-events-none absolute inset-0 rounded-[26px] opacity-70"
            style={{
              background:
                'linear-gradient(120deg, rgba(225,29,72,0.10), rgba(255,255,255,0) 35%, rgba(13,148,136,0.12) 70%, rgba(245,158,11,0.12))',
            }}
          />
          <div className="relative flex items-center gap-7">
            <div className="min-w-0 max-w-[430px]">
              <div className="ts-kicker text-[11px] text-[#0F766E]">Projekt</div>
              <p className="serif mt-1.5 text-[19px] font-semibold leading-snug tracking-tight text-[#0F172A]">
                Mehr als Mode: Weibliches Unternehmertum im westdeutschen Wirtschaftswunder
              </p>
            </div>

            <div className="h-16 w-px shrink-0 bg-[#0F172A]/10" />

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <Users className="h-3.5 w-3.5 text-[#E11D48]" strokeWidth={2.6} />
                <span className="ts-kicker text-[11px] text-[#334155]">Gruppe</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {groupMembers.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-[#0F172A]/10 bg-white/85 px-3 py-1 text-[13.5px] font-semibold text-[#1E293B] shadow-sm"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-16 w-px shrink-0 bg-[#0F172A]/10" />

            <div className="flex shrink-0 flex-col items-end gap-2.5">
              <span className="rounded-full border border-[#0F172A]/10 bg-white/85 px-3.5 py-1.5 text-[13.5px] font-semibold text-[#334155] shadow-sm">
                Betreuer: Rahul Pandey
              </span>
              <button
                type="button"
                onClick={onRestart}
                className="group flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-extrabold text-white shadow-[0_16px_30px_-16px_rgba(225,29,72,0.85)] transition-transform duration-300 hover:-translate-y-0.5"
                style={{ backgroundImage: 'linear-gradient(115deg, #E11D48, #E11D48 45%, #F59E0B)' }}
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
