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
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid h-[318px] grid-cols-2 gap-5">
        {/* quotes from the film */}
        <MorphCard slot="card-slot-1" className="overflow-hidden">
          <div className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Quote className="h-3.5 w-3.5 accent-text" strokeWidth={2.8} />
                <span className="kicker text-[9px] accent-text">Im Film · Franz</span>
              </div>
              <span className="kicker text-[8.5px] text-ink/25">Ihr Kampf</span>
            </div>

            <div className="mt-3 space-y-2">
              <p className="serif text-[19px] leading-tight italic text-ink/85">„Ohne mich bist du nichts.“</p>
              <p className="serif text-[19px] leading-tight italic text-ink/85">
                „Du hast kein Konto, wie willst du da Geschäfte machen?“
              </p>
            </div>

            <div className="mt-auto flex items-start gap-2 border-t border-ink/[0.07] pt-3">
              <ArrowRight className="mt-[3px] h-3.5 w-3.5 shrink-0 accent-text" strokeWidth={2.6} />
              <p className="text-[11.5px] leading-[1.5] font-medium text-ink/55">
                Betrug, Spott der Familie, hohe Schulden → sie übernimmt den Verlag. Ziel: eigenes Geld, eigene
                Entscheidungen.
              </p>
            </div>
          </div>
        </MorphCard>

        {/* milestones */}
        <MorphCard slot="card-slot-2" className="overflow-hidden" delay={0.1}>
          <div className="flex h-full flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="kicker text-[9px] accent-text">Meilensteine</span>
              <span className="kicker text-[8.5px] text-ink/25">Verlag &amp; Zeitschrift</span>
            </div>

            <div className="mt-3 space-y-2.5">
              {[
                { year: '1950', text: '„Burda Moden“ erscheint — mit einfachen Schnittmustern.' },
                { year: '1955', text: 'Die Schnittmuster werden kostenlos (Törnvall).' },
              ].map((m) => (
                <div key={m.year} className="flex items-start gap-3">
                  <span className="tnum display w-[46px] shrink-0 text-[19px] leading-none accent-text">{m.year}</span>
                  <p className="text-[12px] leading-[1.45] font-medium text-ink/65">{m.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-auto flex items-center gap-2.5 rounded-xl bg-ink px-3 py-2 text-white">
              <Star className="h-3.5 w-3.5 shrink-0 text-[#FFD79A]" strokeWidth={2.6} />
              <p className="text-[10.5px] leading-tight font-semibold">
                Symbol: Kampf für wirtschaftliche Unabhängigkeit und persönliche Freiheit.
              </p>
            </div>
          </div>
        </MorphCard>
      </div>

      {/* film strip */}
      <div className="mt-auto flex min-h-0 flex-col">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clapperboard className="h-3.5 w-3.5 accent-text" strokeWidth={2.6} />
            <span className="kicker text-[9px] text-ink/40">Filmszenen · Teil 1 · fünf Screenshots</span>
          </div>
          <div className="flex items-center gap-1.5 text-[9.5px] font-semibold text-ink/30">
            <Expand className="h-3 w-3" strokeWidth={2.6} />
            Bild anklicken — morphing Lightbox
          </div>
        </div>

        <div className="mt-2 grid flex-1 grid-cols-5 gap-3">
          {filmShots.map((shot, i) => (
            <motion.div
              key={shot.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.18 + i * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <FilmCard shot={shot} layoutPrefix="s7" onOpen={onOpenFilm} />
            </motion.div>
          ))}
        </div>
      </div>
    </SlideFrame>
  );
}
