import { motion } from 'framer-motion';
import { Banknote, Globe2, Scissors, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[2];

type Item = {
  n: string;
  author: string;
  title: string;
  body: ReactNode;
  icon: LucideIcon;
  tint: string;
};

const items: Item[] = [
  {
    n: '01',
    author: 'Axel Schildt',
    title: 'Frauen nach dem Krieg',
    body: (
      <>
        Erwerbstätigkeit verheirateter Frauen steigt von{' '}
        <strong className="font-extrabold text-ink">12,8%</strong> auf{' '}
        <strong className="font-extrabold text-ink">26,8%</strong>.
      </>
    ),
    icon: Users,
    tint: '#E11D48',
  },
  {
    n: '02',
    author: 'Michael Wildt',
    title: 'Wirtschaft & Konsum',
    body: <>Währungsreform 1948 startet eine neue Konsumgesellschaft.</>,
    icon: Banknote,
    tint: '#B45309',
  },
  {
    n: '03',
    author: 'Gunilla Törnvall',
    title: 'Aenne Burda',
    body: <>Schnittmuster in Zeitschriften helfen Frauen beim Selbernähen.</>,
    icon: Scissors,
    tint: '#0D9488',
  },
  {
    n: '04',
    author: 'Joseph Nye',
    title: 'Soft Power',
    body: (
      <>
        Kultur schafft Einfluss im Ausland – „Burda Moden“ <strong className="font-extrabold text-ink">1987</strong> in
        der Sowjetunion.
      </>
    ),
    icon: Globe2,
    tint: '#2563EB',
  },
];

export default function Slide03Forschungsstand({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex items-baseline justify-between gap-8">
        <p className="ts-body max-w-[980px] italic text-ink/60">
          Vier Forschungsfelder, die unsere Arbeit verbindet – von der Erwerbsarbeit bis zur Soft Power.
        </p>
        <span className="ts-kicker shrink-0 text-ink/30">2 × 2 Bento</span>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-5">
        {items.map((it, i) => (
          <MorphCard key={it.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden">
            <div className="flex h-full flex-col justify-center p-7">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <span
                    className="grid h-[52px] w-[52px] place-items-center rounded-[14px] text-white shadow-[0_14px_26px_-16px_rgba(23,17,15,0.6)]"
                    style={{ background: `linear-gradient(135deg, ${it.tint}, ${it.tint}CC)` }}
                  >
                    <it.icon className="h-[24px] w-[24px]" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="ts-kicker" style={{ color: it.tint }}>
                      {it.n} · Forschung
                    </div>
                    <div className="serif mt-1 text-[20px] font-extrabold tracking-tight text-ink">{it.author}</div>
                  </div>
                </div>
                <span className="display text-[46px] leading-none text-ink/[0.09]">{it.n}</span>
              </div>

              <h3 className="ts-title mt-5 text-ink">{it.title}</h3>
              <p className="ts-body-sm mt-2.5 text-ink/65">{it.body}</p>

              <div className="mt-5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: it.tint }} />
                <span className="ts-kicker text-ink/35">Themenfeld der Forschungsliteratur</span>
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute bottom-0 left-0 h-[4px] w-full origin-left"
              style={{ background: `linear-gradient(90deg, ${it.tint}, transparent)` }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            />
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
