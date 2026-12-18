import { motion } from 'framer-motion';
import { HelpCircle, Quote } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[4];

const questions = [
  {
    n: '01',
    label: 'Persönlicher und beruflicher Weg',
    q: 'Wie zeigt der Film Aenne Burdas Kampf um wirtschaftliche Unabhängigkeit trotz persönlicher und gesellschaftlicher Schwierigkeiten?',
    tags: ['Familie', 'Eigene Firma', 'Wirtschaftliche Selbstständigkeit'],
  },
  {
    n: '02',
    label: 'Beitrag von Frauen zum Wandel',
    q: 'Wie zeigt Aenne Burdas Erfolg den Beitrag von Frauen zum wirtschaftlichen Aufschwung und zu gesellschaftlichen Veränderungen im Wirtschaftswunder?',
    tags: ['Unternehmertum', 'Wirtschaftswunder', 'Gesellschaftlicher Wandel'],
  },
];

export default function Slide05Forschungsfragen({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total}>
      <div className="flex items-end justify-between">
        <p className="serif max-w-[820px] text-[19px] leading-snug italic text-ink/55">
          Zwei Fragen leiten unsere Analyse des Films — eine biografische, eine gesellschaftliche.
        </p>
        <span className="pill px-3 py-1.5">
          <HelpCircle className="h-3.5 w-3.5 accent-text" strokeWidth={2.6} />
          <span className="kicker text-[9px] text-ink/45">Leitfragen</span>
        </span>
      </div>

      <div className="mt-auto grid h-[468px] grid-cols-2 gap-6">
        {questions.map((item, i) => (
          <MorphCard key={item.n} slot={`card-slot-${i + 1}`} className="overflow-hidden">
            <div className="relative flex h-full flex-col p-7">
              <div className="flex items-start justify-between">
                <div>
                  <div className="kicker accent-text text-[9px]">Forschungsfrage {item.n}</div>
                  <div className="mt-2 text-[13.5px] font-extrabold tracking-tight text-ink">{item.label}</div>
                </div>
                <span className="display text-[64px] leading-none text-ink/[0.07]">{item.n}</span>
              </div>

              <div className="mt-6 flex items-start gap-3">
                <Quote className="mt-1 h-5 w-5 shrink-0 accent-text opacity-40" strokeWidth={2.4} />
                <p className="serif text-[22px] leading-[1.3] italic text-ink/85">{item.q}</p>
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/[0.09] bg-[color-mix(in_srgb,var(--accent)_7%,#fff)] px-3 py-1.5 text-[10.5px] font-bold tracking-tight"
                    style={{ color: 'var(--accent)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="accent-grad absolute bottom-0 left-0 h-[3px] w-full origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.1 }}
              />
            </div>
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
