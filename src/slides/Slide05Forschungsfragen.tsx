import { motion } from 'framer-motion';
import { HelpCircle } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[4];

const questions = [
  'Wie zeigt der Film Aenne Burda – Die Wirtschaftswunderfrau (2018) Aenne Burdas persönlichen und beruflichen Weg und ihren Kampf um wirtschaftliche Unabhängigkeit trotz persönlicher und gesellschaftlicher Schwierigkeiten?',
  'Wie zeigt Aenne Burdas Erfolg, dass Frauen zum wirtschaftlichen Aufschwung und zu den gesellschaftlichen Veränderungen in der Bundesrepublik Deutschland während des Wirtschaftswunders beigetragen haben?',
];

export default function Slide05Forschungsfragen({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex min-h-0 flex-1 flex-col gap-5">
        {questions.map((q, i) => (
          <MorphCard key={i} slot={`card-slot-${i + 1}`} className="min-h-0 flex-1 overflow-hidden" delay={0.08 + i * 0.08}>
            <div className="relative flex h-full items-center gap-7 px-9 py-6">
              <span className="accent-grad grid h-[74px] w-[74px] shrink-0 place-items-center rounded-[22px] text-[var(--tp-on-accent)] shadow-[0_18px_34px_-18px_rgba(15,17,21,0.6)]">
                <HelpCircle className="h-8 w-8" strokeWidth={2.2} />
              </span>

              <div className="min-w-0 flex-1">
                <div className="ts-kicker text-accent">Forschungsfrage {String(i + 1).padStart(2, '0')}</div>
                <motion.p
                  className="serif mt-2 max-w-[1180px] text-[30px] font-semibold leading-[1.26] tracking-[-0.015em] text-ink"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
                >
                  {q}
                </motion.p>
              </div>
            </div>
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
