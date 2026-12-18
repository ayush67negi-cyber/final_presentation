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
};

export default function FilmCard({ shot, layoutPrefix, onOpen, className = '', compact = false }: Props) {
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

        <span className="pill absolute left-2.5 top-2.5 px-2 py-[3px] text-[9px] font-extrabold tracking-[0.16em] text-ink/80">
          {shot.label.toUpperCase()}
        </span>

        <span className="absolute right-2.5 top-2.5 rounded-full bg-black/55 px-2 py-[3px] text-[9px] font-bold tracking-wider text-white backdrop-blur-sm tnum">
          {shot.timecode}
        </span>

        <span className="absolute bottom-2.5 right-2.5 grid h-7 w-7 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:opacity-100">
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={2.4} />
        </span>
      </div>

      {!compact && (
        <div className="px-3 py-2.5">
          <div className="text-[12.5px] font-extrabold leading-tight tracking-tight text-ink">{shot.title}</div>
          <div className="serif mt-1 line-clamp-2 text-[10.5px] italic leading-snug text-ink/50">{shot.quote}</div>
        </div>
      )}
    </button>
  );
}
