import { motion } from 'framer-motion';
import { ArrowRight, GraduationCap, Scissors, UserRound } from 'lucide-react';
import { groupMembers, slides } from '../data/content';
import { themeVars } from '../lib/theme';

const meta = slides[0];

function PosterCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, rotate: -5 }}
      animate={{ opacity: 1, y: 0, rotate: -2.5 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[596px] w-[442px] shrink-0"
    >
      <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-[#B3123C] via-[#E11D48] to-[#FF8A3D] shadow-[0_50px_100px_-40px_rgba(225,29,72,0.7)]" />
      <div className="absolute inset-[10px] overflow-hidden rounded-[24px] ring-1 ring-white/25">
        <svg viewBox="0 0 422 576" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="p1" width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,0.34)" />
            </pattern>
          </defs>
          <rect width="422" height="576" fill="url(#p1)" opacity="0.55" />
          <circle cx="336" cy="132" r="158" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.4" />
          <circle cx="336" cy="132" r="118" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" strokeDasharray="4 7" />
          <circle cx="336" cy="132" r="78" fill="rgba(255,255,255,0.08)" />
          <path d="M-40 404 C 92 344, 254 494, 476 404" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.6" />
          <path d="M-40 436 C 92 376, 254 526, 476 436" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.6" />
        </svg>

        <div className="relative flex h-full flex-col justify-between p-8 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="ts-kicker text-white/75">Heft 1</div>
              <div className="mt-3 font-serif text-[54px] leading-[0.88] font-semibold tracking-tight">
                Burda
                <br />
                <span className="italic">Moden</span>
              </div>
            </div>
            <div className="ts-year !text-[62px] font-semibold text-white">1950</div>
          </div>

          <div className="flex items-end justify-between">
            <div className="space-y-2">
              <div className="h-[3px] w-24 bg-white/70" />
              <div className="ts-kicker text-white/85">
                Schnittmuster
                <br />
                für alle Frauen
              </div>
            </div>

            <div className="relative h-[124px] w-[124px]">
              <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text fill="rgba(255,255,255,0.92)" fontSize="9.6" letterSpacing="2.6" fontWeight="700">
                  <textPath href="#circ" startOffset="0">
                    MEHR ALS MODE · WIRTSCHAFTSWUNDER · 2018 ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-[72px] w-[72px] place-items-center rounded-full bg-white/15 ring-1 ring-white/40 backdrop-blur-sm">
                  <Scissors className="h-7 w-7 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-7 rotate-[-6deg] rounded-full bg-[#17110F] px-6 py-3 text-[13px] font-extrabold tracking-[0.2em] text-[#FFD79A] shadow-xl">
        GRUPPENFORSCHUNG · I
      </div>
    </motion.div>
  );
}

export default function Slide01Title() {
  return (
    <div className="absolute inset-0 px-[64px] pb-[58px] pt-[30px]" style={themeVars(meta.theme)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="accent-grad grid h-10 w-10 place-items-center rounded-[12px] text-white shadow-md">
            <GraduationCap className="h-5 w-5" strokeWidth={2.4} />
          </span>
          <span className="ts-kicker text-ink/60">Abteilung der Germanistik · Doon Universität, Dehradun</span>
        </div>
        <span className="ts-kicker text-ink/30">Wintersemester 2025 / 26</span>
      </div>

      <div className="mt-7 flex items-start justify-between gap-14">
        <div className="max-w-[960px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pill px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full accent-bg" />
            <span className="ts-kicker accent-text">Literatur- &amp; Kulturanalyse · Germanistik</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="ts-display mt-5 text-ink"
          >
            Mehr als <span className="accent-text italic">Mode</span>
          </motion.h1>

          <motion.div
            layoutId="header-accent-bar"
            className="accent-grad mt-[18px] h-[5px] w-[250px] rounded-full"
            transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="serif mt-[18px] max-w-[880px] text-[39px] leading-[1.16] font-semibold tracking-[-0.02em] text-ink/85"
          >
            Weibliches Unternehmertum im westdeutschen Wirtschaftswunder
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="ts-body mt-3 italic text-ink/55"
          >
            Eine Analyse von{' '}
            <span className="font-bold not-italic text-ink/85">Aenne Burda – Die Wirtschaftswunderfrau</span> (2018)
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <span className="pill ts-pill px-4 py-2.5 text-ink/80">
              Gruppenforschungsprojekt – I <span className="mx-1 text-ink/25">|</span> B.A. (Hons.) German, 5. Semester
            </span>
            <span className="pill ts-pill px-4 py-2.5 text-ink/80">
              <UserRound className="h-4 w-4 accent-text" strokeWidth={2.6} />
              Betreuer: Rahul Pandey
            </span>
          </motion.div>
        </div>

        <div className="pt-1">
          <PosterCard />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="absolute bottom-[58px] left-[64px] right-[64px]"
      >
        <div className="hairline mb-4" />
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="ts-kicker shrink-0 text-ink/40">Gruppenmitglieder</span>
            <div className="flex flex-wrap items-center gap-2.5">
              {groupMembers.map((name, i) => (
                <span
                  key={name}
                  className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/85 px-3.5 py-2 text-[16px] font-semibold text-ink/80 shadow-sm backdrop-blur"
                >
                  <span className="tnum text-[13px] font-extrabold accent-text">{i + 1}.</span>
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-[14px] font-semibold text-ink/40">
            Präsentation starten
            <ArrowRight className="h-4 w-4" strokeWidth={2.6} />
            <kbd className="rounded-md border border-ink/15 bg-white px-2 py-1 text-[12px] font-bold text-ink/60">→</kbd>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
