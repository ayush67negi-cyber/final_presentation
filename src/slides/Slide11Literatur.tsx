import { motion } from 'framer-motion';
import { BookMarked, Library } from 'lucide-react';
import SlideFrame from '../components/SlideFrame';
import { references, slides } from '../data/content';

const meta = slides[10];

const columns = [references.slice(0, 5), references.slice(5)];

/**
 * High-contrast bibliography — every line is at WCAG-AA or better against the
 * white card so the citations stay readable from the back of a lecture hall.
 */
export default function Slide11Literatur({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#0F766E] text-white shadow-sm">
            <BookMarked className="h-4 w-4" strokeWidth={2.6} />
          </span>
          <span className="ts-kicker text-[#334155]">Zehn Quellen · Primär- und Forschungsliteratur</span>
        </div>
        <span className="text-[15px] font-medium italic text-[#334155]">Zitierweise gemäß den Vorgaben des Seminars</span>
      </div>

      <div className="card mt-3 grid min-h-0 flex-1 grid-cols-2 gap-0 overflow-hidden !rounded-[24px] !border-[#0F766E]/20">
        {columns.map((col, ci) => (
          <div
            key={ci}
            className={`flex flex-col justify-between px-8 py-4 ${
              ci === 0 ? 'border-r border-[#0F766E]/15' : ''
            }`}
          >
            {col.map((r, i) => {
              const n = ci * 5 + i + 1;
              return (
                <motion.div
                  key={`${r.authors}-${r.year}-${i}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + n * 0.03, duration: 0.4 }}
                  className="flex min-h-0 gap-3"
                >
                  <span className="tnum mt-[3px] w-6 shrink-0 text-[14px] font-extrabold text-[#0F766E]">
                    {String(n).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                      <span className="text-[16.5px] font-bold leading-snug text-[#0F172A]">{r.authors}</span>
                      <span className="tnum shrink-0 rounded-md border border-teal-300 bg-teal-100 px-2 py-0.5 text-[12.5px] font-semibold text-teal-900">
                        {r.year}
                      </span>
                    </div>

                    <div className="mt-1 line-clamp-2 text-[15px] font-medium leading-[1.35] text-[#1E293B]">
                      {r.title}
                    </div>

                    <div className="mt-1 line-clamp-2 text-[13.5px] font-normal leading-[1.4] text-[#334155]">
                      {r.source}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="mt-2.5 flex items-center justify-between"
      >
        <span className="flex items-center gap-2 text-[13px] font-semibold tracking-wide text-[#334155]">
          <Library className="h-4 w-4 text-[#0F766E]" strokeWidth={2.6} />
          Primärquelle: Aenne Burda – Die Wirtschaftswunderfrau (ARD, 2018)
        </span>
        <span className="text-[13px] font-medium text-[#334155]">
          Alle Quellen sind im Handout vollständig aufgeführt.
        </span>
      </motion.div>
    </SlideFrame>
  );
}
