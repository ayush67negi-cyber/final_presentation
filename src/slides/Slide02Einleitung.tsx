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
    <SlideFrame meta={meta} index={index} total={total} size="sm">
      <p className="ts-body max-w-[1080px] italic text-ink/60">
        Drei Zugänge zu einem Thema, das meist nur als Geschichte der Männer erzählt wird.
      </p>

      <div className="my-auto grid grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <MorphCard key={c.n} slot={`card-slot-${i + 1}`} className="group h-[520px] overflow-hidden">
            <div className="flex h-full flex-col justify-center p-8">
              <div className="flex items-start justify-between">
                <span className="display text-[96px] leading-none text-ink/[0.11]">{c.n}</span>
                <span className="grid h-[58px] w-[58px] place-items-center rounded-[16px] text-white accent-grad shadow-[0_16px_30px_-16px_rgba(23,17,15,0.6)]">
                  <c.icon className="h-7 w-7" strokeWidth={2.1} />
                </span>
              </div>

              <h3 className="ts-title mt-6 text-ink">{c.title}</h3>
              <div className="accent-grad mt-3 h-[3px] w-14 rounded-full opacity-80" />

              <p className="ts-body mt-4 text-ink/65">{c.text}</p>

              <div className="mt-6 flex items-center justify-between border-t border-ink/[0.08] pt-4">
                <span className="ts-kicker text-ink/40">{c.tag}</span>
                <span className="h-2 w-2 rounded-full accent-bg opacity-70" />
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-40 accent-bg"
              aria-hidden="true"
            />
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
