import { motion } from 'framer-motion';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[2];

const items = [
  {
    n: '01',
    author: 'Axel Schildt',
    text: 'Axel Schildt konzentriert sich in seinem Artikel auf die gesellschaftlichen Veränderungen der 1950er-Jahre und den steigenden Anteil berufstätiger Frauen (von 12,8 % auf 26,8 %).',
  },
  {
    n: '02',
    author: 'Michael Wildt',
    text: 'Michael Wildt konzentriert sich in seinem Artikel auf die Währungsreform 1948, den Wandel des Konsums und die Entstehung einer neuen Konsumgesellschaft in Westdeutschland.',
  },
  {
    n: '03',
    author: 'Gunilla Törnvall',
    text: 'Gunilla Törnvall konzentriert sich in ihrem Artikel auf Schnittmuster in Frauenzeitschriften und darauf, wie sie Frauen beim Selbernähen halfen.',
  },
  {
    n: '04',
    author: 'Joseph Nye',
    text: 'Joseph Nye konzentriert sich in seinem Werk auf das Konzept der „Soft Power“ — Einfluss im Ausland durch Kultur und Werte (wie „Burda Moden“ 1987 in der Sowjetunion).',
  },
];

export default function Slide03Forschungsstand({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-5">
        {items.map((it, i) => (
          <MorphCard key={it.n} slot={`card-slot-${i + 1}`} className="overflow-hidden" delay={0.08 + i * 0.06}>
            <div className="flex h-full flex-col justify-center p-6">
              <div className="flex items-center gap-3">
                <span className="tnum rounded-lg accent-bg px-2.5 py-1 text-[15px] font-extrabold text-[var(--tp-on-accent)]">
                  {it.n}
                </span>
                <span className="ts-kicker text-ink-2">Gelesener Text</span>
              </div>

              <h3 className="serif mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.02em] text-ink">
                {it.author}
              </h3>
              <div className="accent-grad mt-3 h-[3px] w-16 rounded-full" />

              <p className="ts-body-sm mt-3 text-ink-2">{it.text}</p>

              <motion.span
                className="mt-3 flex items-center gap-2 ts-small font-bold text-accent"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 + i * 0.06 }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--tp-steel)]" />
                Beitrag zum Forschungsstand
              </motion.span>
            </div>
          </MorphCard>
        ))}
      </div>
    </SlideFrame>
  );
}
