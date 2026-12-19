import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ImageUp,
  LayoutGrid,
  Maximize,
  Minimize,
  Moon,
  MousePointerClick,
  Sun,
} from 'lucide-react';
import { slides, themes } from '../data/content';

type Props = {
  index: number;
  total: number;
  visible: boolean;
  isFullscreen: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggleOverview: () => void;
  onToggleFullscreen: () => void;
  onOpenAdmin: () => void;
  mode: 'light' | 'dark';
  onToggleMode: () => void;
};

function IconButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white"
    >
      {children}
    </button>
  );
}

export default function Chrome({
  index,
  total,
  visible,
  isFullscreen,
  onPrev,
  onNext,
  onToggleOverview,
  onToggleFullscreen,
  onOpenAdmin,
  mode,
  onToggleMode,
}: Props) {
  const theme = themes[slides[index].theme];
  const progress = ((index + 1) / total) * 100;

  return (
    <>
      {/* morphing progress bar — always visible */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[85] h-[3px] bg-black/10">
        <motion.div
          className="h-full origin-left"
          style={{ background: `linear-gradient(90deg, ${theme.accent}, ${theme.accent2}, #FFB703)` }}
          animate={{ width: `${progress}%` }}
          transition={{ type: 'spring', stiffness: 140, damping: 24 }}
        />
      </div>

      <AnimatePresence>
        {visible && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none fixed inset-x-0 bottom-0 z-[80] flex items-end justify-between px-4 pb-3 pt-12"
        >
          {/* controls */}
          <div className="pointer-events-auto flex items-center gap-1 rounded-full border border-white/10 bg-[#17110F]/85 p-1 shadow-2xl backdrop-blur-xl">
            <IconButton label="Folienübersicht (G)" onClick={onToggleOverview}>
              <LayoutGrid className="h-4 w-4" strokeWidth={2.2} />
            </IconButton>
            <IconButton label="Screenshots verwalten" onClick={onOpenAdmin}>
              <ImageUp className="h-4 w-4" strokeWidth={2.2} />
            </IconButton>
            <IconButton label={isFullscreen ? 'Vollbild verlassen (F)' : 'Vollbild (F)'} onClick={onToggleFullscreen}>
              {isFullscreen ? <Minimize className="h-4 w-4" strokeWidth={2.2} /> : <Maximize className="h-4 w-4" strokeWidth={2.2} />}
            </IconButton>
            <button
              type="button"
              onClick={onToggleMode}
              title={mode === 'dark' ? 'Light Mode (T)' : 'Dark Mode (T)'}
              aria-label={mode === 'dark' ? 'Light Mode umschalten (T)' : 'Dark Mode umschalten (T)'}
              className="flex h-8 items-center gap-1.5 rounded-full px-2.5 text-white transition hover:bg-white/10"
            >
              {mode === 'dark' ? <Sun className="h-4 w-4" strokeWidth={2.4} /> : <Moon className="h-4 w-4" strokeWidth={2.4} />}
              <span className="text-[12px] font-extrabold tracking-wide">{mode === 'dark' ? 'LIGHT' : 'DARK'}</span>
            </button>
            <div className="mx-1 h-5 w-px bg-white/10" />
            <div className="hidden items-center gap-1 pr-2 text-[9.5px] font-semibold text-white/80 sm:flex">
              <MousePointerClick className="h-3 w-3" strokeWidth={2.4} />
              ← → · F · G
            </div>
          </div>

          {/* navigation */}
          <div className="pointer-events-auto flex items-center gap-3">
            <div className="hidden max-w-[280px] truncate text-[10.5px] font-semibold text-white/80 md:block">
              {slides[index].sectionLabel}
            </div>
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#17110F]/85 p-1 shadow-2xl backdrop-blur-xl">
              <button
                type="button"
                onClick={onPrev}
                disabled={index === 0}
                aria-label="Vorherige Folie"
                className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white disabled:opacity-25 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={2.6} />
              </button>
              <div className="flex min-w-[62px] items-baseline justify-center gap-1 px-1">
                <span className="tnum text-[13px] font-extrabold text-white">{String(index + 1).padStart(2, '0')}</span>
                <span className="tnum text-[10px] font-semibold text-white/80">/ {String(total).padStart(2, '0')}</span>
              </div>
              <button
                type="button"
                onClick={onNext}
                disabled={index === total - 1}
                aria-label="Nächste Folie"
                className="grid h-9 w-9 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-white disabled:opacity-25 disabled:hover:bg-transparent"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={2.6} />
              </button>
            </div>
          </div>
        </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
