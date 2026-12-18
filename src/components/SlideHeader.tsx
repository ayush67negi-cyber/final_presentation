import { motion } from 'framer-motion';
import type { SlideMeta } from '../data/content';

type Props = {
  meta: SlideMeta;
  index: number;
  total: number;
  /** smaller title for dense slides */
  size?: 'lg' | 'md';
};

const pad = (n: number) => String(n).padStart(2, '0');

export default function SlideHeader({ meta, index, total, size = 'lg' }: Props) {
  return (
    <header className="relative shrink-0">
      <div className="flex items-start justify-between gap-10">
        <div className="flex items-start gap-5">
          <motion.div
            layoutId="section-badge"
            transition={{ type: 'spring', stiffness: 210, damping: 26 }}
            className="accent-grad grid h-[62px] w-[62px] shrink-0 place-items-center rounded-[19px] text-white shadow-[0_18px_34px_-18px_rgba(23,17,15,0.6)]"
          >
            <span className="display tnum text-[24px] leading-none">{meta.section}</span>
          </motion.div>

          <div className="min-w-0 pt-[2px]">
            <div className="kicker accent-text">{meta.sectionLabel}</div>
            <h2
              className={`display mt-[10px] max-w-[1020px] text-ink ${
                size === 'lg' ? 'text-[46px]' : 'text-[41px]'
              }`}
            >
              {meta.title}
            </h2>
          </div>
        </div>

        <div className="shrink-0 pt-1 text-right">
          <div className="kicker text-ink/30">Abteilung der Germanistik</div>
          <div className="mt-[6px] text-[12px] font-medium tracking-tight text-ink/40">Doon Universität, Dehradun</div>
          <div className="mt-3 flex items-center justify-end gap-1">
            <span className="tnum text-[15px] font-extrabold text-ink/75">{pad(index + 1)}</span>
            <span className="tnum text-[12px] font-semibold text-ink/30">/ {pad(total)}</span>
          </div>
        </div>
      </div>

      <div className="mt-[18px] flex items-center gap-4">
        <motion.div
          layoutId="header-bar"
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="accent-grad h-[3px] w-[168px] rounded-full"
        />
        <div className="hairline flex-1" />
      </div>
    </header>
  );
}
