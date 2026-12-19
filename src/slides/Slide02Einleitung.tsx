import { motion } from 'framer-motion';
import { Eye, Film, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[1];

const cards: { n: string; title: string; text: string; icon: LucideIcon }[] = [
  {
    n: '01',
    title: 'Männer im Fokus',
    text: 'Ludwig Erhard und Konrad Adenauer dominieren das Bild des Wirtschaftswunders.',
    icon: Landmark,
  },
  {
    n: '02',
    title: 'Film (2018)',
    text: 'Aenne Burda – Die Wirtschaftswunderfrau und ihre Zeitschrift „Burda Moden“.',
    icon: Film,
  },
  {
    n: '03',
    title: 'Unser Blick',
    text: 'Kein historischer Faktenbericht, sondern das heutige Bild der 1950er-Jahre.',
    icon: Eye,
  },
];

export default function Slide02Einleitung({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="my-auto grid grid-cols-3 gap-6">
        {cards.map((c, i) => (
          <MorphCard key={c.n} slot={`card-slot-${i + 1}`} className="h-[560px] overflow-hidden" delay={0.08 + i * 0.07}>
            <div className="flex h-full flex-col justify-center p-8">
              <div className="flex items-center justify-between">
                <span className="accent-grad grid h-[60px] w-[60px] place-items-center rounded-[16px] text-[var(--tp-on-accent)] shadow-[0_16px_30px_-16px_rgba(15,17,21,0.6)]">
                  <c.icon className="h-7 w-7" strokeWidth={2.1} />
                </span>
                <span className="tnum serif text-[34px] font-bold leading-none text-accent">{c.n}</span>
              </div>

              <h3 className="ts-title mt-7 text-ink">{c.title}</h3>
              <div className="accent-grad mt-4 h-[4px] w-16 rounded-full" />

              <p className="ts-body mt-5 text-ink-2">{c.text}</p>

              <motion.div
                className="mt-7 flex items-center gap-2.5 border-t pt-4"
                style={{ borderColor: 'var(--color-line)' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 + i * 0.08 }}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--tp-steel)]" />
                <span className="ts-small font-bold text-ink-2">
                  {['Politik & Wirtschaft', 'Quelle & Medium', 'Rezeption heute'][i]}
                </span>
              </motion.div>
            </div>
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
