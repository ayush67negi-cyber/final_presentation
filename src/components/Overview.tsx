import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { slides, themes } from '../data/content';

type Props = {
  current: number;
  onSelect: (i: number) => void;
  onClose: () => void;
};

export default function Overview({ current, onSelect, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[90] overflow-auto bg-[#150e12]/95 px-10 py-8 backdrop-blur-xl"
      onClick={onClose}
    >
      <div className="mx-auto max-w-[1240px]" onClick={(e) => e.stopPropagation()}>
        <div className="mb-6 flex items-end justify-between">
          <div>
            <div className="kicker text-white/35">Folienübersicht</div>
            <h2 className="display mt-2 text-[34px] text-white">Alle {slides.length} Folien</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[11px] font-bold text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" strokeWidth={2.6} />
            Schließen <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[9px]">Esc</kbd>
          </button>
        </div>

        <div className="grid grid-cols-4 gap-3.5">
          {slides.map((s, i) => {
            const t = themes[s.theme];
            const active = i === current;
            return (
              <motion.button
                key={s.id}
                type="button"
                onClick={() => onSelect(i)}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.025, duration: 0.35 }}
                className={`group relative overflow-hidden rounded-2xl p-4 text-left transition ${
                  active ? 'ring-2' : 'ring-1 ring-white/10 hover:ring-white/25'
                }`}
                style={{
                  background: `linear-gradient(150deg, ${t.accent}22, rgba(255,255,255,0.04) 60%)`,
                  ...(active ? ({ ['--tw-ring-color' as string]: t.accent } as Record<string, string>) : {}),
                }}
              >
                <div className="flex items-start justify-between">
                  <span
                    className="tnum display grid h-9 w-9 place-items-center rounded-xl text-[14px] text-white"
                    style={{ background: `linear-gradient(135deg, ${t.accent}, ${t.accent2})` }}
                  >
                    {i === 0 ? '★' : s.section}
                  </span>
                  <span className="tnum text-[10px] font-bold text-white/25">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-3 text-[9px] font-bold uppercase tracking-[0.16em] text-white/40">
                  {s.sectionLabel}
                </div>
                <div className="mt-1 line-clamp-3 text-[12px] font-bold leading-snug text-white/85">{s.title}</div>
                <span
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                  style={{ background: `linear-gradient(90deg, ${t.accent}, transparent)` }}
                />
              </motion.button>
            );
          })}
        </div>

        <div className="mt-6 flex items-center gap-5 text-[10.5px] font-medium text-white/35">
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">←</kbd> <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">→</kbd> navigieren</span>
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">F</kbd> Vollbild</span>
          <span><kbd className="rounded bg-white/10 px-1.5 py-0.5 text-white/70">G</kbd> Übersicht</span>
        </div>
      </div>
    </motion.div>
  );
}
