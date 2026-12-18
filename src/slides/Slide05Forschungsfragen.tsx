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
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex items-center justify-between gap-8">
        <p className="ts-body max-w-[980px] italic text-ink/60">
          Zwei Fragen leiten unsere Analyse des Films — eine biografische, eine gesellschaftliche.
        </p>
        <span className="pill shrink-0 px-3.5 py-2">
          <HelpCircle className="h-4 w-4 accent-text" strokeWidth={2.6} />
          <span className="ts-kicker text-ink/50">Leitfragen</span>
        </span>
      </div>

      <div className="my-auto grid grid-cols-2 gap-6">
        {questions.map((item, i) => (
          <MorphCard key={item.n} slot={`card-slot-${i + 1}`} className="h-[548px] overflow-hidden">
            <div className="relative flex h-full flex-col justify-center p-9">
              <span className="display pointer-events-none absolute -top-3 right-4 text-[190px] leading-none text-ink/[0.055]">
                {item.n}
              </span>

              <div className="relative">
                <div className="ts-kicker accent-text">Forschungsfrage {item.n}</div>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="ts-kicker text-ink/35">Schwerpunkt</span>
                  <span className="ts-small font-bold text-ink/70">{item.label}</span>
                </div>
              </div>

              <div className="relative mt-7 flex items-start gap-3.5">
                <Quote className="mt-2 h-6 w-6 shrink-0 accent-text opacity-45" strokeWidth={2.4} />
                <p className="ts-quote text-ink/90">{item.q}</p>
              </div>

              <div className="relative mt-7 flex flex-wrap items-center gap-2.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-ink/[0.1] bg-[color-mix(in_srgb,var(--accent)_8%,#fff)] px-3.5 py-1.5 text-[15px] font-bold tracking-tight"
                    style={{ color: 'var(--accent)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <motion.div
                className="accent-grad absolute bottom-0 left-0 h-[4px] w-full origin-left"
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
