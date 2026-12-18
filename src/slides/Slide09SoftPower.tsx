import { motion } from 'framer-motion';
import { Globe2, Landmark, Radio, Sparkles } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[8];

export default function Slide09SoftPower({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.05fr] gap-6">
        {/* left — image of the FRG */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col p-7">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl accent-grad text-white shadow-md">
                  <Landmark className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="kicker accent-text text-[9px]">Bedeutung für das Image der BRD</div>
                  <div className="mt-1 text-[12.5px] font-extrabold tracking-tight text-ink">Ein neues Bild nach 1945</div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-[14.5px] leading-[1.6] font-medium text-ink/65">
              Nach dem 2. Weltkrieg war Deutschlands internationales Image stark belastet.
            </p>

            <div className="mt-4 rounded-2xl border border-ink/[0.07] bg-[color-mix(in_srgb,var(--accent)_5%,#fff)] p-4">
              <p className="text-[13px] leading-[1.55] font-medium text-ink/70">
                <strong className="font-extrabold text-ink">Burda Moden</strong> vermittelte ein neues Bild: moderne
                Mode, Kreativität, Design und wirtschaftlicher Erfolg.
              </p>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3">
              {[
                { icon: Sparkles, label: 'Kreativität' },
                { icon: Globe2, label: 'Offenheit' },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-2 rounded-xl border border-ink/[0.07] bg-white px-3 py-2.5 shadow-sm"
                >
                  <c.icon className="h-3.5 w-3.5 accent-text" strokeWidth={2.4} />
                  <span className="text-[11px] font-bold text-ink/65">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </MorphCard>

        {/* right — 1987 USSR & soft power */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="relative flex h-full flex-col p-7">
            <div className="flex items-start justify-between">
              <div>
                <div className="kicker accent-text text-[9px]">Meilenstein · Soft Power</div>
                <h3 className="display mt-2 text-[25px] leading-tight text-ink">
                  1987: erste westliche Modezeitschrift in der Sowjetunion
                </h3>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="accent-grad shrink-0 rounded-2xl px-4 py-2 text-white shadow-lg"
              >
                <span className="display tnum text-[30px] leading-none">1987</span>
              </motion.div>
            </div>

            <p className="mt-4 text-[13px] leading-[1.55] font-medium text-ink/65">
              Während des Kalten Krieges schuf <strong className="font-extrabold text-ink">Burda Moden</strong> eine
              kulturelle Brücke zwischen Ost und West.
            </p>

            <div className="mt-4 flex-1 rounded-2xl bg-ink p-5 text-white">
              <div className="flex items-center gap-2">
                <Radio className="h-3.5 w-3.5 text-[#FFD79A]" strokeWidth={2.4} />
                <span className="kicker text-[8.5px] text-white/50">Soft Power · Joseph Nye</span>
              </div>
              <p className="serif mt-2 text-[16px] leading-[1.4] italic text-white/90">
                Einfluss durch Kultur, Ideen und gesellschaftliche Werte statt militärischer Macht.
              </p>
              <div className="mt-4 flex items-center gap-2">
                {['Kultur', 'Ideen', 'Werte'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 bg-white/10 px-2.5 py-1 text-[9.5px] font-bold text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-3 text-[10.5px] leading-snug font-medium text-ink/40">
              Mode wurde damit zum außenpolitischen Kommunikationsmittel — und zur wirtschaftlichen Erfolgsgeschichte.
            </p>
          </div>
        </MorphCard>
      </div>
    </SlideFrame>
  );
}
