import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { useCallback, useEffect, useState } from 'react';
import AdminPanel from './components/AdminPanel';
import Chrome from './components/Chrome';
import FilmLightbox from './components/FilmLightbox';
import MorphingBackground from './components/MorphingBackground';
import Overview from './components/Overview';
import { filmShots, slides } from './data/content';
import { shotUrl, useShotOverrides } from './lib/screenshots';
import Slide01Title from './slides/Slide01Title';
import Slide02Einleitung from './slides/Slide02Einleitung';
import Slide03Forschungsstand from './slides/Slide03Forschungsstand';
import Slide04Forschungsluecke from './slides/Slide04Forschungsluecke';
import Slide05Forschungsfragen from './slides/Slide05Forschungsfragen';
import Slide06Nachkrieg from './slides/Slide06Nachkrieg';
import Slide07KampfFilmszenen from './slides/Slide07KampfFilmszenen';
import Slide08Konsumkultur from './slides/Slide08Konsumkultur';
import Slide09SoftPower from './slides/Slide09SoftPower';
import Slide10Fazit from './slides/Slide10Fazit';
import Slide11Literatur from './slides/Slide11Literatur';
import Slide12Danke from './slides/Slide12Danke';

const TOTAL = slides.length;

type LightboxState = { id: number; layoutId: string };

/** keynote-style directional morph — custom = +1 (forward) / -1 (back) */
const slideVariants = {
  enter: (d: number) => ({
    opacity: 0,
    scale: 0.97,
    x: d >= 0 ? 46 : -46,
    transition: { type: 'spring' as const, stiffness: 180, damping: 24, opacity: { duration: 0.28 } },
  }),
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
    transition: { type: 'spring' as const, stiffness: 180, damping: 24, opacity: { duration: 0.3 } },
  },
  exit: (d: number) => ({
    opacity: 0,
    scale: 0.985,
    x: d >= 0 ? -30 : 30,
    transition: { duration: 0.2, ease: [0.4, 0, 1, 1] as const },
  }),
};

export default function App() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [mode, setMode] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('burda-theme') === 'dark' ? 'dark' : 'light';
  });
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [overview, setOverview] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [scale, setScale] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chromeVisible, setChromeVisible] = useState(true);
  const shotOverrides = useShotOverrides();

  /* ——— light / dark theme (remembered across reloads) ——— */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', mode);
    window.localStorage.setItem('burda-theme', mode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#0F1115' : '#FAF8F5');
  }, [mode]);

  const toggleMode = useCallback(() => setMode((m) => (m === 'dark' ? 'light' : 'dark')), []);

  /* preload all five film screenshots so the strip never flashes */
  useEffect(() => {
    filmShots.forEach((s) => {
      const img = new Image();
      img.src = shotUrl(s.id, s.file, shotOverrides);
    });
  }, [shotOverrides]);

  /* ——— 16:9 stage scaling ——— */
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1600, window.innerHeight / 900));
    fit();
    window.addEventListener('resize', fit);
    document.addEventListener('fullscreenchange', fit);
    return () => {
      window.removeEventListener('resize', fit);
      document.removeEventListener('fullscreenchange', fit);
    };
  }, []);

  /* ——— fullscreen state ——— */
  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  const goTo = useCallback(
    (i: number) => {
      const target = Math.max(0, Math.min(TOTAL - 1, i));
      setDirection(target >= index ? 1 : -1);
      setIndex(target);
      setOverview(false);
    },
    [index],
  );

  const next = useCallback(() => {
    setLightbox(null);
    setDirection(1);
    setIndex((i) => Math.min(TOTAL - 1, i + 1));
  }, []);

  const prev = useCallback(() => {
    setLightbox(null);
    setDirection(-1);
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen();
    } else {
      void document.documentElement.requestFullscreen?.().catch(() => {});
    }
  }, []);

  /* ——— keyboard shortcuts ——— */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'Escape') {
        if (lightbox) setLightbox(null);
        else if (overview) setOverview(false);
        else if (admin) setAdmin(false);
        return;
      }

      if (lightbox) {
        const step = (dir: number) =>
          setLightbox((s) => {
            if (!s) return s;
            const at = filmShots.findIndex((f) => f.id === s.id);
            const nextAt = (at + dir + filmShots.length) % filmShots.length;
            return { ...s, id: filmShots[nextAt].id };
          });

        if (e.key === 'ArrowRight' || e.key === ' ') {
          e.preventDefault();
          step(1);
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          step(-1);
        }
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          prev();
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          break;
        case 'End':
          e.preventDefault();
          goTo(TOTAL - 1);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'g':
        case 'G':
          e.preventDefault();
          setOverview((v) => !v);
          break;
        case 't':
        case 'T':
          e.preventDefault();
          toggleMode();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [admin, goTo, lightbox, next, overview, prev, toggleFullscreen, toggleMode]);

  /* ——— chrome auto-hide while presenting in fullscreen ——— */
  useEffect(() => {
    let timer = window.setTimeout(() => setChromeVisible(false), 4200);
    const schedule = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setChromeVisible(false), 4200);
    };
    const wake = () => {
      setChromeVisible(true);
      schedule();
    };
    // reveal only when the pointer approaches the bottom edge (or on any key)
    const onMove = (e: MouseEvent) => {
      if (e.clientY > window.innerHeight - 170) wake();
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('keydown', wake);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('keydown', wake);
    };
  }, []);

  const openFilm = useCallback((id: number, layoutId: string) => setLightbox({ id, layoutId }), []);

  const renderSlide = (i: number) => {
    switch (slides[i].id) {
      case 'titel':
        return <Slide01Title />;
      case 'einleitung':
        return <Slide02Einleitung index={i} total={TOTAL} />;
      case 'forschungsstand':
        return <Slide03Forschungsstand index={i} total={TOTAL} />;
      case 'forschungsluecke':
        return <Slide04Forschungsluecke index={i} total={TOTAL} />;
      case 'forschungsfragen':
        return <Slide05Forschungsfragen index={i} total={TOTAL} />;
      case 'hauptteil-1a':
        return <Slide06Nachkrieg index={i} total={TOTAL} />;
      case 'hauptteil-1b':
        return <Slide07KampfFilmszenen index={i} total={TOTAL} onOpenFilm={openFilm} />;
      case 'hauptteil-2a':
        return <Slide08Konsumkultur index={i} total={TOTAL} />;
      case 'hauptteil-2b':
        return <Slide09SoftPower index={i} total={TOTAL} />;
      case 'fazit':
        return <Slide10Fazit index={i} total={TOTAL} />;
      case 'literatur':
        return <Slide11Literatur index={i} total={TOTAL} />;
      case 'danke':
        return <Slide12Danke index={i} total={TOTAL} onRestart={() => goTo(0)} />;
      default:
        return null;
    }
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#150e12]">
      <div
        className="absolute left-1/2 top-1/2 ring-1 ring-white/[0.04]"
        style={{
          width: 1600,
          height: 900,
          transform: `translate(-50%, -50%) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <div className="stage">
          <LayoutGroup>
            {/* persistent — never unmounts, only morphs with the active slide */}
            <MorphingBackground index={index} mode={mode} />

            <AnimatePresence initial={false} mode="wait" custom={direction}>
              <motion.div
                key={slides[index].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 will-change-transform"
              >
                {renderSlide(index)}
              </motion.div>
            </AnimatePresence>

            <AnimatePresence>
              {lightbox && (
                <FilmLightbox
                  key={lightbox.layoutId}
                  id={lightbox.id}
                  layoutId={lightbox.layoutId}
                  onClose={() => setLightbox(null)}
                  onNavigate={(id) => setLightbox((s) => (s ? { ...s, id } : s))}
                />
              )}
            </AnimatePresence>
          </LayoutGroup>
        </div>
      </div>

      <Chrome
        index={index}
        total={TOTAL}
        visible={chromeVisible}
        isFullscreen={isFullscreen}
        onPrev={prev}
        onNext={next}
        onToggleOverview={() => setOverview((v) => !v)}
        onToggleFullscreen={toggleFullscreen}
        onOpenAdmin={() => setAdmin(true)}
        mode={mode}
        onToggleMode={toggleMode}
      />

      <AnimatePresence>
        {overview && <Overview current={index} onSelect={goTo} onClose={() => setOverview(false)} />}
      </AnimatePresence>

      <AdminPanel open={admin} onClose={() => setAdmin(false)} />
    </main>
  );
}
