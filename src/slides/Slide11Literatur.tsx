import { motion } from 'framer-motion';
import { BookMarked, GraduationCap, Heart } from 'lucide-react';
import SlideFrame from '../components/SlideFrame';
import { references, slides } from '../data/content';

const meta = slides[10];

const columns = [references.slice(0, 5), references.slice(5)];

export default function Slide11Literatur({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookMarked className="h-3.5 w-3.5 accent-text" strokeWidth={2.6} />
          <span className="kicker text-[9px] text-ink/40">Zehn Quellen · alphabetisch geordnet</span>
        </div>
        <span className="text-[9.5px] font-medium italic text-ink/30">Zitierweise gemäß den Vorgaben des Seminars</span>
      </div>

      <div className="card mt-3 grid flex-1 grid-cols-2 gap-0 overflow-hidden !rounded-[22px]">
        {columns.map((col, ci) => (
          <div
            key={ci}
            className={`flex flex-col justify-between px-6 py-5 ${ci === 0 ? 'border-r border-ink/[0.07]' : ''}`}
          >
            {col.map((r, i) => {
              const n = ci * 5 + i + 1;
              return (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + n * 0.035, duration: 0.4 }}
                  className="group flex gap-3"
                >
                  <span className="tnum mt-[1px] w-4 shrink-0 text-[10px] font-extrabold accent-text">
                    {String(n).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[10.5px] font-extrabold tracking-tight text-ink">{r.authors}</span>
                      <span className="tnum shrink-0 rounded bg-ink/[0.06] px-1.5 py-[1px] text-[9px] font-bold text-ink/55">
                        {r.year}
                      </span>
                    </div>
                    <div className="mt-[3px] text-[10.5px] leading-[1.35] font-medium text-ink/75">{r.title}</div>
                    <div className="mt-[2px] text-[9.5px] leading-snug italic text-ink/40">{r.source}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>

      <div className="relative mt-4 overflow-hidden rounded-[22px] bg-gradient-to-r from-[#17110F] via-[#2A1518] to-[#3A1A16] px-8 py-5 text-white shadow-[0_30px_60px_-40px_rgba(23,17,15,0.9)]">
        <div
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background:
              'radial-gradient(60% 160% at 100% 50%, color-mix(in srgb, var(--accent) 60%, transparent) 0%, transparent 65%), radial-gradient(50% 140% at 0% 50%, rgba(255,183,3,0.3) 0%, transparent 60%)',
          }}
        />
        <div className="relative flex items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 ring-1 ring-white/20">
              <Heart className="h-5 w-5 text-[#FFD79A]" strokeWidth={2.2} />
            </span>
            <div>
              <h3 className="display text-[30px] leading-tight text-white">Vielen Dank für Ihre Aufmerksamkeit!</h3>
              <p className="mt-1 text-[11px] font-medium text-white/50">
                Wir freuen uns auf Ihre Fragen und Anmerkungen.
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-2.5 backdrop-blur">
            <GraduationCap className="h-4 w-4 text-white/70" strokeWidth={2.2} />
            <div className="text-[9px] font-bold uppercase leading-tight tracking-[0.16em] text-white/60">
              Abteilung der Germanistik
              <br />
              <span className="text-white/40">Doon Universität, Dehradun</span>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
