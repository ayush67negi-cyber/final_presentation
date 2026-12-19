import { motion } from 'framer-motion';
import { BookMarked, CheckCircle2 } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[3];

const points = [
  'Keine bisherige wissenschaftliche Studie über den Film Aenne Burda – Die Wirtschaftswunderfrau (2018).',
  'Unsere Forschung ist die erste wissenschaftliche Arbeit über diesen Film.',
  'Analyse der Darstellung von Aenne Burdas persönlichem und beruflichem Leben.',
  'Untersuchung ihres Erfolgs und ihrer Bedeutung für Soft Power.',
];

export default function Slide04Forschungsluecke({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="flex min-h-0 flex-1 flex-col gap-4">
        {points.map((text, i) => (
          <MorphCard key={i} slot={`card-slot-${i + 1}`} className="min-h-0 flex-1 overflow-hidden" delay={0.08 + i * 0.07}>
            <div className="flex h-full items-center gap-6 px-8 py-5">
              <span className="accent-grad grid h-[64px] w-[64px] shrink-0 place-items-center rounded-2xl text-[var(--tp-on-accent)] shadow-[0_16px_30px_-18px_rgba(15,17,21,0.6)]">
                {i === 0 ? (
                  <BookMarked className="h-7 w-7" strokeWidth={2.2} />
                ) : (
                  <CheckCircle2 className="h-7 w-7" strokeWidth={2.2} />
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="ts-kicker text-accent">Punkt {String(i + 1).padStart(2, '0')}</div>
                <motion.p
                  className="serif mt-1.5 text-[30px] font-semibold leading-[1.22] tracking-[-0.015em] text-ink"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.06, duration: 0.4 }}
                >
                  {text}
                </motion.p>
              </div>
            </div>
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
