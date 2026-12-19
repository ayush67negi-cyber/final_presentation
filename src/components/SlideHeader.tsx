import { motion } from 'framer-motion';
import type { SlideMeta } from '../data/content';

type Props = {
  meta: SlideMeta;
  index: number;
  total: number;
  /** title size: lg for short headlines, sm for long ones */
  size?: 'lg' | 'md' | 'sm';
};

const pad = (n: number) => String(n).padStart(2, '0');

const titleClass = {
  lg: 'ts-h1',
  md: 'ts-h1-md',
  sm: 'ts-h1-sm',
} as const;

export default function SlideHeader({ meta, index, total, size = 'md' }: Props) {
  const showKicker = meta.sectionLabel.trim().toLowerCase() !== meta.title.trim().toLowerCase();

  return (
    <header className="relative shrink-0">
      <div className="flex items-start justify-between gap-10">
        <div className="flex items-start gap-5">
          <motion.div
            layoutId="section-badge"
            transition={{ type: 'spring', stiffness: 210, damping: 26 }}
            className="accent-grad grid h-[76px] w-[76px] shrink-0 place-items-center rounded-[22px] text-[var(--tp-on-accent)] shadow-[0_20px_38px_-20px_rgba(15,17,21,0.55)]"
          >
            <span className="tnum text-[28px] leading-none font-semibold" style={{ fontFamily: 'var(--font-serif)' }}>
              {meta.section}
            </span>
          </motion.div>

          <div className="min-w-0">
            {showKicker && <div className="ts-kicker accent-text">{meta.sectionLabel}</div>}
            <h2 className={`${titleClass[size]} ${showKicker ? 'mt-[9px]' : ''} max-w-[980px] text-ink`}>
              {meta.title}
            </h2>
            {meta.subtitle && (
              <p className="ts-sub mt-2.5 max-w-[1000px] text-ink-2">{meta.subtitle}</p>
            )}
          </div>
        </div>

        <div className="shrink-0 pt-1 text-right">
          <div className="ts-meta text-ink-2">Abteilung der Germanistik</div>
          <div className="ts-meta mt-[3px] text-ink-2">Doon Universität, Dehradun</div>
          <div className="mt-2.5 flex items-baseline justify-end gap-1.5">
            <span className="tnum text-[24px] font-extrabold leading-none text-ink">{pad(index + 1)}</span>
            <span className="tnum text-[17px] font-bold text-ink-2">/ {pad(total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-[13px] flex items-center gap-4">
        <motion.div
          layoutId="header-accent-bar"
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="accent-grad h-[4px] w-[200px] rounded-full"
        />
        <div className="hairline flex-1" />
      </div>
    </header>
  );
}
