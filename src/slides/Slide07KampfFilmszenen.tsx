import { motion } from 'framer-motion';
import { ArrowRight, Clapperboard, Expand, Quote, Star } from 'lucide-react';
import FilmCard from '../components/FilmCard';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { filmShots, slides } from '../data/content';

const meta = slides[6];

type Props = { index: number; total: number; onOpenFilm: (id: number, layoutId: string) => void };

export default function Slide07KampfFilmszenen({ index, total, onOpenFilm }: Props) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="sm">
      <div className="grid h-[196px] grid-cols-2 gap-5">
        {/* quotes from the film */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col justify-center p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Quote className="h-4 w-4 accent-text" strokeWidth={2.8} />
                <span className="ts-kicker accent-text">Im Film · Franz</span>
              </div>
              <span className="ts-kicker text-ink-2">Ihr Kampf</span>
            </div>

            <div className="mt-2.5 space-y-1.5">
              <p className="ts-quote-sm text-ink">„Ohne mich bist du nichts.“</p>
              <p className="ts-quote-sm text-ink">„Du hast kein Konto, wie willst du da Geschäfte machen?“</p>
            </div>

            <div className="mt-3 flex items-start gap-2 border-t border-line pt-2.5">
              <ArrowRight className="mt-[5px] h-4 w-4 shrink-0 accent-text" strokeWidth={2.6} />
              <p className="ts-small text-ink">
                Betrug, Spott der Familie, hohe Schulden → sie übernimmt den Verlag. Ziel: eigenes Geld, eigene
                Entscheidungen.
              </p>
            </div>
          </div>
        </MorphCard>

        {/* milestones */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="flex h-full flex-col justify-center p-6">
            <div className="flex items-center justify-between">
              <span className="ts-kicker accent-text">Meilensteine</span>
              <span className="ts-kicker text-ink-2">Verlag &amp; Zeitschrift</span>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-3">
              {[
                { year: '1950', text: '„Burda Moden“ erscheint — mit einfachen Schnittmustern.' },
                { year: '1955', text: 'Die Schnittmuster werden kostenlos (Törnvall).' },
              ].map((m) => (
                <div key={m.year} className="rounded-xl bg-line/50 px-3 py-2">
                  <span className="ts-year accent-text block text-[28px]">{m.year}</span>
                  <p className="ts-small mt-1 leading-snug text-ink">{m.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2.5 rounded-xl accent-grad px-4 py-2.5 text-[var(--tp-on-accent)]">
              <Star className="h-4 w-4 shrink-0 text-[var(--tp-on-accent)]" strokeWidth={2.6} />
              <p className="ts-small font-semibold leading-snug">
                Symbol: Kampf für wirtschaftliche Unabhängigkeit und persönliche Freiheit.
              </p>
            </div>
          </div>
        </MorphCard>
      </div>

      {/* film strip — two screenshots only */}
      <div className="mt-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clapperboard className="h-4 w-4 accent-text" strokeWidth={2.6} />
          <span className="ts-kicker text-ink-2">Filmszenen · Teil 1 · zwei Screenshots</span>
        </div>
        <div className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2">
          <Expand className="h-3.5 w-3.5" strokeWidth={2.6} />
          Bild anklicken — morphing Lightbox
        </div>
      </div>

      <div className="mt-auto grid w-[1320px] max-w-full grid-cols-2 gap-6 self-center">
        {filmShots.map((shot, i) => (
          <motion.div
            key={shot.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <FilmCard shot={shot} layoutPrefix="s7" onOpen={onOpenFilm} large />
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
