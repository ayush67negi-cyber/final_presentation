import { motion } from 'framer-motion';
import { Eye, Film, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[1];

const cards: { n: string; title: string; text: string; tag: string; icon: LucideIcon }[] = [
  {
    n: '01',
    title: 'Männer im Fokus',
    text: 'Ludwig Erhard und Konrad Adenauer dominieren das Bild des Wirtschaftswunders.',
    tag: 'Politik & Wirtschaft',
    icon: Landmark,
  },
  {
    n: '02',
    title: 'Film (2018)',
    text: 'Aenne Burda – Die Wirtschaftswunderfrau und ihre Zeitschrift „Burda Moden“.',
    tag: 'Quelle & Medium',
    icon: Film,
  },
  {
    n: '03',
    title: 'Unser Blick',
    text: 'Kein historischer Faktenbericht, sondern das heutige Bild der 1950er-Jahre.',
    tag: 'Rezeption heute',
    icon: Eye,
  },
];

export default function Slide02Einleitung({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="flex items-end justify-between">
        <p className="serif max-w-[880px] text-[19px] leading-snug italic text-ink/55">
          Drei Zugänge zu einem Thema, das meist nur als Geschichte der Männer erzählt wird.
        </p>
        <span className="kicker text-ink/25">Einleitung</span>
      </div>

      <div className="mt-auto grid h-[452px] grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <MorphCard key={c.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden">
            <div className="flex h-full flex-col p-7">
              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-[14px] text-white accent-grad shadow-[0_14px_26px_-14px_rgba(23,17,15,0.55)]">
                  <c.icon className="h-[22px] w-[22px]" strokeWidth={2.1} />
                </span>
                <span className="display text-[40px] leading-none text-ink/[0.09]">{c.n}</span>
              </div>

              <h3 className="display mt-7 text-[27px] leading-tight text-ink">{c.title}</h3>
              <div className="accent-grad mt-3 h-[2px] w-10 rounded-full opacity-70" />

              <p className="mt-4 text-[14px] leading-[1.55] font-medium text-ink/60">{c.text}</p>

              <div className="mt-auto flex items-center justify-between border-t border-ink/[0.07] pt-4">
                <span className="kicker text-[9px] text-ink/35">{c.tag}</span>
                <span className="h-1.5 w-1.5 rounded-full accent-bg opacity-60" />
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40 accent-bg"
              aria-hidden="true"
            />
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
