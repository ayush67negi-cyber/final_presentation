import { motion } from 'framer-motion';
import { Maximize2 } from 'lucide-react';
import type { FilmShot } from '../data/content';
import FilmImage from './FilmImage';

type Props = {
  shot: FilmShot;
  layoutPrefix: string;
  onOpen: (id: number, layoutId: string) => void;
  className?: string;
  compact?: boolean;
  large?: boolean;
};

export default function FilmCard({ shot, layoutPrefix, onOpen, className = '', compact = false, large = false }: Props) {
  const layoutId = `film-${layoutPrefix}-${shot.id}`;

  return (
    <button
      type="button"
      onClick={() => onOpen(shot.id, layoutId)}
      aria-label={`${shot.label} vergrößern – ${shot.title} (${shot.timecode})`}
      className={`film-card group block text-left ${className}`}
    >
      <div className="relative overflow-hidden bg-[#1b1216]" style={{ aspectRatio: '16 / 9' }}>
        <motion.div layoutId={layoutId} className="absolute inset-0">
          <FilmImage
            id={shot.id}
            file={shot.file}
            alt={`${shot.label}: ${shot.title}`}
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/10 opacity-90" />

        <span className="pill absolute left-3 top-3 px-2.5 py-1 text-[12px] font-extrabold tracking-[0.14em] text-ink/80">
          {shot.label.toUpperCase()}
        </span>

        <span className="absolute right-3 top-3 rounded-full bg-black/55 px-2.5 py-1 text-[12px] font-bold tracking-wider text-white backdrop-blur-sm tnum">
          {shot.timecode}
        </span>

        <span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
          <Maximize2 className="h-4 w-4" strokeWidth={2.4} />
        </span>
      </div>

      {!compact && (
        <div className={large ? 'px-4 py-3' : 'px-3 py-2.5'}>
          <div
            className={`font-extrabold leading-tight tracking-tight text-ink ${large ? 'text-[23px]' : 'text-[14px]'}`}
          >
            {shot.title}
          </div>
          <div
            className={`serif mt-1 italic leading-snug text-ink/55 ${
              large ? 'line-clamp-1 text-[18.5px]' : 'line-clamp-2 text-[12px]'
            }`}
          >
            {shot.quote}
          </div>
        </div>
      )}
    </button>
  );
}
