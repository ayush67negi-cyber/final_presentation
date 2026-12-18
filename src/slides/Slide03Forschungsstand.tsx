import { motion } from 'framer-motion';
import { Banknote, Globe2, Scissors, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[2];

type Item = {
  n: string;
  author: string;
  title: string;
  body: React.ReactNode;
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
    tint: '#D97706',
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
    <SlideFrame meta={meta} index={index} total={total}>
      <div className="flex items-end justify-between">
        <p className="serif max-w-[820px] text-[19px] leading-snug italic text-ink/55">
          Vier Forschungsfelder, die unsere Arbeit verbindet – von der Erwerbsarbeit bis zur Soft Power.
        </p>
        <span className="kicker text-ink/25">2 × 2 Bento</span>
      </div>

      <div className="mt-6 grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-5">
        {items.map((it, i) => (
          <MorphCard key={it.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden">
            <div className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl text-white shadow-[0_12px_22px_-14px_rgba(23,17,15,0.6)]"
                    style={{ background: `linear-gradient(135deg, ${it.tint}, ${it.tint}CC)` }}
                  >
                    <it.icon className="h-[18px] w-[18px]" strokeWidth={2.2} />
                  </span>
                  <div>
                    <div className="kicker text-[9px]" style={{ color: it.tint }}>
                      {it.n} · Forschung
                    </div>
                    <div className="mt-[3px] text-[13px] font-extrabold tracking-tight text-ink">{it.author}</div>
                  </div>
                </div>
                <span className="display text-[32px] leading-none text-ink/[0.08]">{it.n}</span>
              </div>

              <h3 className="display mt-4 text-[24px] leading-tight text-ink">{it.title}</h3>
              <p className="mt-2 max-w-[540px] text-[13.5px] leading-[1.5] font-medium text-ink/60">{it.body}</p>

              <div className="mt-auto flex items-center gap-2 pt-2">
                <span className="h-1 w-1 rounded-full" style={{ background: it.tint }} />
                <span className="kicker text-[8.5px] text-ink/30">Themenfeld der Forschungsliteratur</span>
              </div>
            </div>

            <motion.div
              className="pointer-events-none absolute bottom-0 left-0 h-[3px] w-full origin-left"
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
