import { motion } from 'framer-motion';
import { Globe2, Landmark, Radio } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[8];

export default function Slide09SoftPower({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_1.05fr] gap-5">
          {/* left — image of the FRG */}
          <MorphCard slot="card-slot-1" className="overflow-hidden">
            <div className="flex h-full flex-col p-7">
              <div className="flex items-center gap-3.5">
                <span className="accent-grad grid h-[56px] w-[56px] shrink-0 place-items-center rounded-2xl text-[var(--tp-on-accent)] shadow-[0_16px_30px_-16px_rgba(15,17,21,0.6)]">
                  <Landmark className="h-6 w-6" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="ts-kicker text-accent">Image der BRD</div>
                  <div className="serif mt-1 text-[26px] font-semibold tracking-tight text-ink">
                    Ein neues Bild nach 1945
                  </div>
                </div>
              </div>

              <p className="ts-body mt-5 text-ink-2">
                Nach dem Zweiten Weltkrieg war Deutschlands internationales Image stark belastet.
              </p>

              <div
                className="mt-4 flex flex-1 flex-col justify-center rounded-2xl p-6"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--tp-accent) 8%, var(--color-surface))',
                  border: '1px solid color-mix(in srgb, var(--tp-accent) 26%, transparent)',
                }}
              >
                <p className="ts-body text-ink">
                  <strong className="font-extrabold">Burda Moden</strong> vermittelte ein neues Bild: moderne Mode,
                  Kreativität, Design und wirtschaftlichen Erfolg.
                </p>
                <div className="mt-5 h-[3px] w-14 rounded-full accent-bg" />
                <p className="ts-body-sm mt-4 text-ink-2">
                  Mode als Botschaft: Weltoffenheit statt Zerstörung — ein sanfter, aber wirksamer Neuanfang.
                </p>
              </div>
            </div>
          </MorphCard>

          {/* right — 1987 USSR & soft power */}
          <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
            <div className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-5">
                <div>
                  <div className="ts-kicker text-accent">Meilenstein · Soft Power</div>
                  <h3 className="ts-title-sm mt-2 max-w-[520px] text-ink">
                    1987: erste westliche Modezeitschrift in der Sowjetunion
                  </h3>
                </div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
                  animate={{ opacity: 1, scale: 1, rotate: -3 }}
                  transition={{ delay: 0.25, duration: 0.6 }}
                  className="accent-grad shrink-0 rounded-2xl px-4 py-2 text-[var(--tp-on-accent)] shadow-lg"
                >
                  <span className="serif tnum text-[32px] leading-none font-bold">1987</span>
                </motion.div>
              </div>

              <p className="ts-body-sm mt-4 text-ink-2">
                Während des Kalten Krieges schuf <strong className="font-extrabold text-ink">Burda Moden</strong> eine
                kulturelle Brücke zwischen Ost und West.
              </p>

              <div
                className="mt-4 flex flex-1 flex-col justify-center rounded-2xl p-6"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--tp-ink) 6%, var(--color-surface))',
                  border: '1px solid var(--color-line)',
                }}
              >
                <div className="flex items-center gap-2.5">
                  <Radio className="h-5 w-5 text-accent" strokeWidth={2.4} />
                  <span className="ts-kicker text-ink-2">Soft Power · Joseph Nye</span>
                </div>
                <p className="serif mt-3 max-w-[540px] text-[27px] font-semibold italic leading-[1.3] text-ink">
                  Einfluss durch Kultur, Ideen und gesellschaftliche Werte statt militärischer Macht.
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <Globe2 className="h-5 w-5 text-accent" strokeWidth={2.2} />
                  <span className="text-[16px] font-bold text-ink-2">Kulturelle Ausstrahlung statt Machtpolitik</span>
                </div>
              </div>
            </div>
          </MorphCard>
        </div>

        {/* relocated, high-visibility callout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="accent-grad flex h-[136px] items-center gap-6 rounded-[24px] px-8 text-[var(--tp-on-accent)] shadow-[0_30px_60px_-40px_rgba(11,17,32,0.62)]"
        >
          <span className="grid h-[64px] w-[64px] shrink-0 place-items-center rounded-full bg-white/15 ring-1 ring-white/40">
            <Globe2 className="h-7 w-7" strokeWidth={2.2} />
          </span>
          <p className="serif max-w-[1280px] text-[27px] font-semibold italic leading-[1.26]">
            „Mode wurde damit zum außenpolitischen Kommunikationsmittel — und zur wirtschaftlichen
            Erfolgsgeschichte.“
          </p>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
