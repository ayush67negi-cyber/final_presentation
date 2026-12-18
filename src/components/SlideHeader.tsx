import { motion } from 'framer-motion';
import type { SlideMeta } from '../data/content';

type Props = {
  meta: SlideMeta;
  index: number;
  total: number;
  /** title size: lg for short headlines, sm for long two/three-line ones */
  size?: 'lg' | 'md' | 'sm';
};

const pad = (n: number) => String(n).padStart(2, '0');

const titleClass = {
  lg: 'ts-h1',
  md: 'ts-h1-md',
  sm: 'ts-h1-sm',
} as const;

export default function SlideHeader({ meta, index, total, size = 'md' }: Props) {
  return (
    <header className="relative shrink-0">
      <div className="flex items-start justify-between gap-10">
        <div className="flex items-start gap-5">
          <motion.div
            layoutId="section-badge"
            transition={{ type: 'spring', stiffness: 210, damping: 26 }}
            className="accent-grad grid h-[72px] w-[72px] shrink-0 place-items-center rounded-[22px] text-white shadow-[0_20px_38px_-20px_rgba(23,17,15,0.65)]"
          >
            <span className="tnum text-[27px] leading-none font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
              {meta.section}
            </span>
          </motion.div>

          <div className="min-w-0">
            <div className="ts-kicker accent-text">{meta.sectionLabel}</div>
            <h2 className={`${titleClass[size]} mt-[9px] max-w-[1000px] text-ink`}>{meta.title}</h2>
          </div>
        </div>

        <div className="shrink-0 pt-1 text-right">
          <div className="ts-meta text-ink/45">Abteilung der Germanistik</div>
          <div className="ts-meta mt-[3px] text-ink/35">Doon Universität, Dehradun</div>
          <div className="mt-2.5 flex items-baseline justify-end gap-1.5">
            <span className="tnum text-[22px] font-extrabold leading-none text-ink/80">{pad(index + 1)}</span>
            <span className="tnum text-[15px] font-bold text-ink/30">/ {pad(total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-[13px] flex items-center gap-4">
        <motion.div
          layoutId="header-accent-bar"
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="accent-grad h-[4px] w-[190px] rounded-full"
        />
        <div className="hairline flex-1" />
      </div>
    </header>
  );
}
