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
    text: 'Schnittmuster ermöglichten Frauen, moderne Kleidung selbst zu nähen → Mode wurde zugänglicher; Einkaufen und Selbernähen wuchsen zusammen.',
  },
];

export default function Slide08Konsumkultur({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid h-[630px] grid-cols-[1.06fr_1fr] gap-6">
        {/* left: Burda Moden & Konsumkultur */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col p-7">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="accent-grad grid h-11 w-11 place-items-center rounded-xl text-white shadow-md">
                  <ShoppingBag className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="ts-kicker accent-text">Burda Moden &amp; Konsumkultur</div>
                  <div className="serif mt-1 text-[19px] font-extrabold tracking-tight text-ink">
                    Vom Heft zum Wirtschaftsgut
                  </div>
                </div>
              </div>
              <Scissors className="h-6 w-6 text-ink/15" strokeWidth={2} />
            </div>

            <div className="relative mt-5 flex flex-1 flex-col justify-center gap-6 pl-7">
              <div className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-gradient-to-b from-[color:var(--accent)] via-[color:var(--accent)]/50 to-transparent" />
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year + i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + i * 0.1, duration: 0.5 }}
                  className="relative"
                >
                  <span className="absolute -left-7 top-[4px] h-3.5 w-3.5 rounded-full border-2 border-white accent-bg shadow" />
                  <div className="flex items-baseline gap-3">
                    <span className="display tnum text-[26px] leading-none accent-text">{t.year}</span>
                    <span className="text-[18px] font-extrabold tracking-tight text-ink">{t.title}</span>
                  </div>
                  <p className="ts-body-sm mt-1.5 max-w-[600px] text-ink/60">{t.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-ink/[0.07] bg-ink/[0.02] px-4 py-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full accent-bg" />
              <p className="ts-small font-semibold text-ink/50">
                Konsumkultur entsteht nicht nur im Kaufhaus — sondern am Küchentisch.
              </p>
            </div>
          </div>
        </MorphCard>

        {/* right: scientific focus */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="flex h-full flex-col p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="h-[18px] w-[18px] accent-text" strokeWidth={2.4} />
                <span className="ts-kicker accent-text">Wissenschaftlicher Fokus</span>
              </div>
              <span className="tnum rounded-full bg-ink px-3 py-1 text-[13px] font-extrabold text-white">2025</span>
            </div>

            <div className="mt-4">
              <div className="serif text-[20px] font-extrabold tracking-tight text-ink">Gunilla Törnvall</div>
              <p className="serif mt-1.5 text-[18px] leading-snug italic text-ink/65">
                „Reading Patterns: Dressmaking Sections in Women’s Magazines in the 1960s and 1970s“
              </p>
            </div>

            <div className="relative mt-5 flex flex-1 flex-col justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_10%,#fff)] to-white p-6 ring-1 ring-ink/[0.06]">
              <Quote className="absolute right-5 top-4 h-11 w-11 text-ink/[0.06]" strokeWidth={2} />
              <div className="ts-kicker text-ink/35">Zitat</div>
              <p className="ts-quote mt-3 max-w-[520px] text-ink/85">
                „In 1952 the German Burda magazine began including free patterns.“
              </p>
              <div className="mt-5 flex items-center gap-2.5">
                <span className="h-[2px] w-10 rounded-full accent-bg" />
                <span className="text-[14px] font-semibold text-ink/40">Törnvall, 2025</span>
              </div>
            </div>

            <p className="ts-small mt-4 text-ink/60">
              Schnittmuster verbanden Mode, häusliche Handarbeit und Konsum — und machten Frauen zu Gestalterinnen des
              Wirtschaftswunders.
            </p>
          </div>
        </MorphCard>
      </div>
    </SlideFrame>
  );
}
