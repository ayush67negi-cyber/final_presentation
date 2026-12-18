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
      <div className="grid min-h-0 flex-1 grid-cols-[1.05fr_1fr] gap-6">
        {/* left: Burda Moden & Konsumkultur */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col p-7">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <span className="grid h-10 w-10 place-items-center rounded-xl accent-grad text-white shadow-md">
                  <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={2.2} />
                </span>
                <div>
                  <div className="kicker accent-text text-[9px]">Burda Moden &amp; Konsumkultur</div>
                  <div className="mt-1 text-[12.5px] font-extrabold tracking-tight text-ink">Vom Heft zum Wirtschaftsgut</div>
                </div>
              </div>
              <Scissors className="h-5 w-5 text-ink/15" strokeWidth={2} />
            </div>

            <div className="relative mt-6 space-y-5 pl-6">
              <div className="absolute bottom-1 left-[6px] top-1 w-[2px] rounded-full bg-gradient-to-b from-[color:var(--accent)] via-[color:var(--accent)]/50 to-transparent" />
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year + i}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + i * 0.1, duration: 0.5 }}
                  className="relative"
                >
                  <span className="absolute -left-6 top-[5px] h-3 w-3 rounded-full border-2 border-white accent-bg shadow" />
                  <div className="flex items-baseline gap-2.5">
                    <span className="tnum display text-[18px] leading-none accent-text">{t.year}</span>
                    <span className="text-[12.5px] font-extrabold tracking-tight text-ink">{t.title}</span>
                  </div>
                  <p className="mt-1 max-w-[520px] text-[11.5px] leading-[1.5] font-medium text-ink/55">{t.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2 rounded-xl border border-ink/[0.07] bg-ink/[0.02] px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full accent-bg" />
              <p className="text-[10.5px] font-semibold text-ink/45">
                Konsumkultur entsteht nicht nur im Kaufhaus — sondern am Küchentisch.
              </p>
            </div>
          </div>
        </MorphCard>

        {/* right: scientific focus */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="flex h-full flex-col p-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 accent-text" strokeWidth={2.4} />
                <span className="kicker text-[9px] accent-text">Wissenschaftlicher Fokus</span>
              </div>
              <span className="tnum rounded-full bg-ink px-2.5 py-1 text-[10px] font-extrabold text-white">2025</span>
            </div>

            <div className="mt-4">
              <div className="text-[13px] font-extrabold tracking-tight text-ink">Gunilla Törnvall</div>
              <p className="serif mt-1 text-[16px] leading-snug italic text-ink/70">
                „Reading Patterns: Dressmaking Sections in Women’s Magazines in the 1960s and 1970s“
              </p>
            </div>

            <div className="relative mt-5 flex-1 overflow-hidden rounded-2xl bg-gradient-to-br from-[color-mix(in_srgb,var(--accent)_10%,#fff)] to-white p-5 ring-1 ring-ink/[0.06]">
              <Quote className="absolute right-4 top-3 h-9 w-9 text-ink/[0.06]" strokeWidth={2} />
              <div className="kicker text-[8.5px] text-ink/35">Zitat</div>
              <p className="serif mt-2 text-[21px] leading-[1.28] italic text-ink/85">
                „In 1952 the German Burda magazine began including free patterns.“
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span className="h-[2px] w-9 rounded-full accent-bg" />
                <span className="text-[10px] font-semibold text-ink/40">Törnvall, 2025</span>
              </div>
            </div>

            <p className="mt-4 text-[11.5px] leading-[1.5] font-medium text-ink/55">
              Schnittmuster verbanden Mode, häusliche Handarbeit und Konsum — und machten Frauen zu Gestalterinnen des
              Wirtschaftswunders.
            </p>
          </div>
        </MorphCard>
      </div>
    </SlideFrame>
  );
}
