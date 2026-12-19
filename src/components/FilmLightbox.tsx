import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Clock3, X } from 'lucide-react';
import { filmShots } from '../data/content';
import FilmImage from './FilmImage';

type Props = {
  id: number;
  /** shared-element id of the gallery card that opened the lightbox */
  layoutId: string;
  onClose: () => void;
  onNavigate: (id: number) => void;
};

export default function FilmLightbox({ id, layoutId, onClose, onNavigate }: Props) {
  const shot = filmShots.find((s) => s.id === id) ?? filmShots[0];
  const index = filmShots.findIndex((s) => s.id === shot.id);

  const go = (delta: number) => {
    const next = (index + delta + filmShots.length) % filmShots.length;
    onNavigate(filmShots[next].id);
  };

  return (
    <motion.div
      className="lightbox-backdrop absolute inset-0 z-[70]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.32 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${shot.label} – ${shot.title}`}
    >
      <div className="flex h-full w-full flex-col items-center justify-center gap-4 px-12">
        <motion.div
          layoutId={layoutId}
          transition={{ type: 'spring', stiffness: 190, damping: 27 }}
          className="overflow-hidden rounded-[20px] bg-black shadow-[0_50px_120px_-40px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
          style={{ width: 1080 }}
          onClick={(e) => e.stopPropagation()}
        >
          <FilmImage id={shot.id} file={shot.file} alt={shot.title} className="block h-full w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ delay: 0.12, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="w-[1080px] rounded-[18px] bg-surface/85 px-6 py-4 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-6">
            <div className="flex items-end gap-4">
              <div className="accent-grad grid h-11 w-11 shrink-0 place-items-center rounded-xl text-[var(--tp-on-accent)]">
                <span className="display text-[17px] leading-none">{String(shot.id).padStart(2, '0')}</span>
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="kicker accent-text">
                    {shot.label} · {shot.part}
                  </span>
                  <span className="flex items-center gap-1 rounded-full bg-line/50 px-2 py-[3px] text-[10px] font-bold text-ink tnum">
                    <Clock3 className="h-3 w-3" strokeWidth={2.6} />
                    {shot.timecode}
                  </span>
                </div>
                <h3 className="display mt-1 text-[24px] leading-tight text-ink">{shot.title}</h3>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Vorheriges Bild"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-line hover:text-ink"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={2.4} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Nächstes Bild"
                className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink transition hover:border-line hover:text-ink"
              >
                <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Schließen"
                className="accent-grad grid h-10 w-10 place-items-center rounded-full text-[var(--tp-on-accent)] shadow-lg transition hover:scale-105"
              >
                <X className="h-4 w-4" strokeWidth={2.8} />
              </button>
            </div>
          </div>

          <div className="mt-3 flex items-start gap-6 border-t border-line pt-3">
            <p className="serif max-w-[660px] text-[15px] italic leading-snug text-ink">{shot.quote}</p>
            <p className="max-w-[330px] text-[11.5px] leading-snug text-ink-2">{shot.note}</p>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2">
        {filmShots.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(s.id);
            }}
            aria-label={`${s.label} anzeigen`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              s.id === shot.id ? 'w-8 bg-surface' : 'w-3 bg-white/35 hover:bg-white/60'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
}
