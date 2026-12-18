import { motion } from 'framer-motion';
import { Globe2, Landmark, Radio, Sparkles } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[8];

export default function Slide09SoftPower({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid h-[630px] grid-cols-[1fr_1.05fr] gap-6">
        {/* left — image of the FRG */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col p-7">
            <div className="flex items-center gap-3">
              <span className="accent-grad grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-md">
                <Landmark className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <div>
                <div className="ts-kicker accent-text">Bedeutung für das Image der BRD</div>
                <div className="serif mt-1 text-[19px] font-extrabold tracking-tight text-ink">
                  Ein neues Bild nach 1945
                </div>
              </div>
            </div>

            <p className="ts-body mt-5 text-ink/65">
              Nach dem 2. Weltkrieg war Deutschlands internationales Image stark belastet.
            </p>

            <div className="mt-4 flex flex-1 flex-col justify-center rounded-2xl border border-ink/[0.07] bg-[color-mix(in_srgb,var(--accent)_5%,#fff)] p-6">
              <p className="ts-body text-ink/70">
                <strong className="font-extrabold text-ink">Burda Moden</strong> vermittelte ein neues Bild: moderne
                Mode, Kreativität, Design und wirtschaftlicher Erfolg.
              </p>
              <div className="mt-5 h-[2px] w-14 rounded-full accent-bg" />
              <p className="ts-small mt-4 text-ink/45">
                Mode als Botschaft: Weltoffenheit statt Zerstörung — ein sanfter, aber wirksamer Neuanfang.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { icon: Sparkles, label: 'Kreativität' },
                { icon: Globe2, label: 'Offenheit' },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-2.5 rounded-xl border border-ink/[0.07] bg-white px-4 py-3 shadow-sm"
                >
                  <c.icon className="h-4 w-4 accent-text" strokeWidth={2.4} />
                  <span className="text-[16px] font-bold text-ink/65">{c.label}</span>
                </div>
              ))}
            </div>
          </div>
        </MorphCard>

        {/* right — 1987 USSR & soft power */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="relative flex h-full flex-col p-7">
            <div className="flex items-start justify-between gap-5">
              <div>
                <div className="ts-kicker accent-text">Meilenstein · Soft Power</div>
                <h3 className="ts-title mt-2 max-w-[440px] text-ink">
                  1987: erste westliche Modezeitschrift in der Sowjetunion
                </h3>
              </div>
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, scale: 1, rotate: -3 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="accent-grad shrink-0 rounded-2xl px-4 py-2 text-white shadow-lg"
              >
                <span className="display tnum text-[32px] leading-none">1987</span>
              </motion.div>
            </div>

            <p className="ts-body-sm mt-4 text-ink/65">
              Während des Kalten Krieges schuf <strong className="font-extrabold text-ink">Burda Moden</strong> eine
              kulturelle Brücke zwischen Ost und West.
            </p>

            <div className="mt-4 flex flex-1 flex-col justify-center rounded-2xl bg-ink p-6 text-white">
              <div className="flex items-center gap-2.5">
                <Radio className="h-4 w-4 text-[#FFD79A]" strokeWidth={2.4} />
                <span className="ts-kicker text-white/50">Soft Power · Joseph Nye</span>
              </div>
              <p className="ts-quote-sm mt-3 max-w-[520px] text-white/90">
                Einfluss durch Kultur, Ideen und gesellschaftliche Werte statt militärischer Macht.
              </p>
              <div className="mt-5 flex items-center gap-2">
                {['Kultur', 'Ideen', 'Werte'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[13px] font-bold text-white/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <p className="ts-small mt-4 text-ink/50">
              Mode wurde damit zum außenpolitischen Kommunikationsmittel — und zur wirtschaftlichen Erfolgsgeschichte.
            </p>
          </div>
        </MorphCard>
      </div>
    </SlideFrame>
  );
}
