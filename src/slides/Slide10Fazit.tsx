import { motion } from 'framer-motion';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[9];

const lines = [
  'Der Film (2018) zeigt Aenne Burdas Erfolg im westdeutschen Wirtschaftswunder.',
  'Trotz schwerer Regeln für Frauen kämpfte sie für ihre Selbstständigkeit.',
  'Mit „Burda Moden“ und Schnittmustern veränderte sie Mode und Konsum.',
  '1987 zeigte die Zeitschrift in der Sowjetunion ein modernes Westdeutschland (Soft Power).',
  'Sie war mehr als eine Unternehmerin: Sie steht für Mut und Wandel.',
];

export default function Slide10Fazit({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex min-h-0 flex-1 flex-col gap-3.5">
        {lines.map((text, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex min-h-0 flex-1 items-center gap-6 rounded-[22px] border px-8"
            style={{ borderColor: 'var(--color-line)', backgroundColor: 'var(--color-surface)' }}
          >
            <span className="accent-grad grid h-[58px] w-[58px] shrink-0 place-items-center rounded-xl text-[var(--tp-on-accent)] shadow-[0_14px_28px_-18px_rgba(15,17,21,0.6)]">
              <span className="tnum serif text-[24px] font-bold leading-none">{String(i + 1).padStart(2, '0')}</span>
            </span>

            <p className="serif max-w-[1300px] text-[29px] font-semibold leading-[1.24] tracking-[-0.015em] text-ink">
              {text}
            </p>
          </motion.div>
        ))}
      </div>
    </SlideFrame>
  );
}
