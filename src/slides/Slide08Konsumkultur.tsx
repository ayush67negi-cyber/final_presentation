import { motion } from 'framer-motion';
import { BookOpen, Quote, Scissors, ShoppingBag } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[7];

const timeline = [
  {
    year: '1949',
    title: 'Gründung des Verlags',
    text: 'Aenne Burda beginnt in Offenburg mit dem eigenen Verlag — zunächst mit Mode- und Schnittmusterheften.',
  },
  {
    year: '1950',
    title: 'Erste Ausgabe von „Burda Moden“',
    text: 'Die Zeitschrift verbindet Mode, Anleitung und Schnittmuster in einem Heft.',
  },
  {
    year: '1950er',
    title: 'Mode zum Selbernähen',
    text: 'Schnittmuster ermöglichten Frauen, moderne Kleidung selbst zu nähen — Mode wurde zugänglicher.',
  },
];

export default function Slide08Konsumkultur({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        <div className="grid min-h-0 flex-1 grid-cols-[1.08fr_1fr] gap-5">
          {/* left — Burda Moden & Konsumkultur */}
          <MorphCard slot="card-slot-1" className="overflow-hidden">
            <div className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  <span className="accent-grad grid h-[56px] w-[56px] place-items-center rounded-2xl text-[var(--tp-on-accent)] shadow-[0_16px_30px_-16px_rgba(15,17,21,0.6)]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="ts-kicker text-accent">Burda Moden</div>
                    <div className="serif mt-1 text-[24px] font-semibold tracking-tight text-ink">
                      Vom Heft zum Wirtschaftsgut
                    </div>
                  </div>
                </div>
                <Scissors className="h-7 w-7 text-line" strokeWidth={2} />
              </div>

              <div className="relative mt-5 flex flex-1 flex-col justify-center gap-4 pl-8">
                <div className="absolute bottom-2 left-[8px] top-2 w-[2px] rounded-full accent-bg opacity-60" />
                {timeline.map((t, i) => (
                  <motion.div
                    key={t.year + i}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.18 + i * 0.1, duration: 0.5 }}
                    className="relative"
                  >
                    <span className="absolute -left-8 top-[6px] h-3.5 w-3.5 rounded-full border-2 accent-bg" style={{ borderColor: 'var(--color-surface)' }} />
                    <div className="flex items-baseline gap-3">
                      <span className="serif tnum text-[32px] font-bold leading-none text-accent">{t.year}</span>
                      <span className="text-[21px] font-extrabold tracking-tight text-ink">{t.title}</span>
                    </div>
                    <p className="ts-body-sm mt-1.5 max-w-[620px] text-ink-2">{t.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </MorphCard>

          {/* right — Törnvall */}
          <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
            <div className="flex h-full flex-col p-7">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <BookOpen className="h-5 w-5 text-accent" strokeWidth={2.4} />
                  <span className="ts-kicker text-accent">Wissenschaftlicher Fokus</span>
                </div>
                <span className="tnum rounded-full accent-bg px-3 py-1 text-[14px] font-extrabold text-[var(--tp-on-accent)]">2025</span>
              </div>

              <div className="mt-4">
                <div className="serif text-[26px] font-semibold tracking-tight text-ink">Gunilla Törnvall</div>
                <p className="serif mt-1.5 text-[19px] leading-snug italic text-ink-2">
                  „Reading Patterns: Dressmaking Sections in Women’s Magazines in the 1960s and 1970s“
                </p>
              </div>

              <div
                className="relative mt-5 flex flex-1 flex-col justify-center overflow-hidden rounded-2xl p-6"
                style={{
                  backgroundColor: 'color-mix(in srgb, var(--tp-accent) 8%, var(--color-surface))',
                  border: '1px solid color-mix(in srgb, var(--tp-accent) 28%, transparent)',
                }}
              >
                <Quote className="absolute right-5 top-4 h-12 w-12 text-accent opacity-30" strokeWidth={2} />
                <div className="ts-kicker text-accent">Zitat</div>
                <p className="ts-quote-sm mt-2.5 max-w-[520px] text-ink">
                  „In 1952 the German Burda magazine began including free patterns.“
                </p>
                <div className="mt-4 flex items-center gap-2.5">
                  <span className="h-[3px] w-12 rounded-full accent-bg" />
                  <span className="text-[16px] font-bold text-ink-2">Törnvall, 2025</span>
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
            <Scissors className="h-7 w-7" strokeWidth={2.2} />
          </span>
          <p className="serif max-w-[1280px] text-[27px] font-semibold italic leading-[1.26]">
            „Schnittmuster verbanden Mode, häusliche Handarbeit und Konsum — und machten Frauen zu Gestalterinnen des
            Wirtschaftswunders.“
          </p>
        </motion.div>
      </div>
    </SlideFrame>
  );
}
