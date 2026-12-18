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
      className="relative h-[556px] w-[436px] shrink-0"
    >
      <div className="absolute inset-0 rounded-[30px] bg-gradient-to-br from-[#B3123C] via-[#E11D48] to-[#FF8A3D] shadow-[0_50px_100px_-40px_rgba(225,29,72,0.7)]" />
      <div className="absolute inset-[10px] overflow-hidden rounded-[24px] ring-1 ring-white/25">
        {/* pattern illustration */}
        <svg viewBox="0 0 416 536" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <pattern id="p1" width="26" height="26" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.1" fill="rgba(255,255,255,0.34)" />
            </pattern>
          </defs>
          <rect width="416" height="536" fill="url(#p1)" opacity="0.55" />
          <circle cx="330" cy="120" r="150" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
          <circle cx="330" cy="120" r="112" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="4 7" />
          <circle cx="330" cy="120" r="74" fill="rgba(255,255,255,0.08)" />
          <path d="M-40 380 C 90 320, 250 470, 470 380" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.4" />
          <path d="M-40 410 C 90 350, 250 500, 470 410" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.4" />
        </svg>

        <div className="relative flex h-full flex-col justify-between p-7 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[10px] font-extrabold tracking-[0.42em] text-white/75">HEFT 1</div>
              <div className="mt-2 font-serif text-[46px] leading-[0.86] font-semibold tracking-tight">
                Burda
                <br />
                <span className="italic">Moden</span>
              </div>
            </div>
            <div className="text-right font-serif text-[64px] leading-none font-semibold tnum">1950</div>
          </div>

          <div className="flex items-end justify-between">
            <div className="space-y-1.5">
              <div className="h-[2px] w-20 bg-white/70" />
              <div className="text-[9px] font-bold uppercase tracking-[0.28em] text-white/85">
                Schnittmuster
                <br />
                für alle Frauen
              </div>
            </div>

            <div className="relative h-[112px] w-[112px]">
              <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                </defs>
                <text fill="rgba(255,255,255,0.9)" fontSize="9.4" letterSpacing="2.6" fontWeight="700">
                  <textPath href="#circ" startOffset="0">
                    MEHR ALS MODE · WIRTSCHAFTSWUNDER · 2018 ·
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 grid place-items-center">
                <div className="grid h-16 w-16 place-items-center rounded-full bg-white/15 backdrop-blur-sm ring-1 ring-white/40">
                  <Scissors className="h-6 w-6 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -bottom-5 -left-6 rotate-[-6deg] rounded-full bg-[#17110F] px-5 py-2.5 text-[10px] font-extrabold tracking-[0.2em] text-[#FFD79A] shadow-xl">
        GRUPPENFORSCHUNG · I
      </div>
    </motion.div>
  );
}

export default function Slide01Title() {
  return (
    <div className="absolute inset-0 px-[80px] pb-[44px] pt-[42px]" style={themeVars(meta.theme)}>
      {/* institution line */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="accent-grad grid h-8 w-8 place-items-center rounded-[10px] text-white shadow-md">
            <GraduationCap className="h-4 w-4" strokeWidth={2.4} />
          </span>
          <span className="kicker text-ink/55">Abteilung der Germanistik · Doon Universität, Dehradun</span>
        </div>
        <span className="kicker text-ink/25">Wintersemester 2025 / 26</span>
      </div>

      <div className="mt-9 flex items-start justify-between gap-12">
        <div className="max-w-[880px]">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="pill px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full accent-bg" />
            <span className="kicker text-[10px] accent-text">Literatur- & Kulturanalyse · Germanistik</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="display mt-6 text-[92px] text-ink"
          >
            Mehr als <span className="accent-text italic">Mode</span>
          </motion.h1>

          <motion.div
            layoutId="header-bar"
            className="accent-grad mt-5 h-[4px] w-[220px] rounded-full"
            transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="display mt-5 max-w-[800px] text-[33px] leading-[1.14] text-ink/85"
          >
            Weibliches Unternehmertum im westdeutschen Wirtschaftswunder
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="serif mt-4 text-[17px] italic text-ink/55"
          >
            Eine Analyse von <span className="not-italic font-semibold text-ink/80">Aenne Burda – Die Wirtschaftswunderfrau</span> (2018)
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="mt-7 flex flex-wrap items-center gap-2.5"
          >
            <span className="pill px-3.5 py-2 text-[11px] font-bold text-ink/75">
              Gruppenforschungsprojekt – I <span className="mx-1 text-ink/25">|</span> B.A. (Hons.) German, 5. Semester
            </span>
            <span className="pill px-3.5 py-2 text-[11px] font-bold text-ink/75">
              <UserRound className="h-3.5 w-3.5 accent-text" strokeWidth={2.6} />
              Betreuer: Rahul Pandey
            </span>
          </motion.div>
        </div>

        <div className="pt-2">
          <PosterCard />
        </div>
      </div>

      {/* group members */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55 }}
        className="absolute bottom-[42px] left-[80px] right-[80px]"
      >
        <div className="hairline mb-4" />
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="kicker shrink-0 text-ink/35">Gruppenmitglieder</span>
            <div className="flex flex-wrap items-center gap-2">
              {groupMembers.map((name, i) => (
                <span
                  key={name}
                  className="flex items-center gap-1.5 rounded-full border border-ink/10 bg-white/80 px-3 py-1.5 text-[11.5px] font-semibold text-ink/75 shadow-sm backdrop-blur"
                >
                  <span className="tnum text-[10px] font-extrabold accent-text">{i + 1}.</span>
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2 text-[10.5px] font-semibold text-ink/35">
            Präsentation starten
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.6} />
            <kbd className="rounded-md border border-ink/15 bg-white px-1.5 py-0.5 text-[10px] font-bold text-ink/60">→</kbd>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
