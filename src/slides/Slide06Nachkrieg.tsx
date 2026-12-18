import { motion } from 'framer-motion';
import { Expand, Gavel, Landmark, Scissors, Sparkles, Store } from 'lucide-react';
import FilmCard from '../components/FilmCard';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import StatMorph from '../components/StatMorph';
import { filmShots, slides } from '../data/content';

const meta = slides[5];

const roleModels = [
  { icon: Gavel, name: 'Elisabeth Selbert', note: 'Gleichberechtigung im Grundgesetz' },
  { icon: Store, name: 'Beate Uhse', note: 'eigene Firma, 1951' },
  { icon: Scissors, name: 'Jil Sander', note: 'Modemarke, 1968' },
];

type Props = { index: number; total: number; onOpenFilm: (id: number, layoutId: string) => void };

export default function Slide06Nachkrieg({ index, total, onOpenFilm }: Props) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_536px] gap-7">
        {/* ——— left: editorial column ——— */}
        <div className="flex min-h-0 flex-col">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full accent-bg" />
              <span className="kicker text-ink/40">Nach 1945</span>
            </div>
            <h3 className="display mt-2.5 text-[26px] leading-tight text-ink">
              Zerstörte Städte, fehlende Männer — und Frauen, die übernehmen
            </h3>

            <div className="mt-4 space-y-3">
              {[
                'Städte zerstört, viele Männer gestorben.',
                '„Trümmerfrauen“ halfen beim Wiederaufbau, arbeiteten in Fabriken und versorgten die Familie.',
              ].map((t, i) => (
                <motion.div
                  key={t}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.45 }}
                  className="flex items-start gap-3"
                >
                  <span className="mt-[7px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_14%,#fff)]">
                    <span className="h-1.5 w-1.5 rounded-full accent-bg" />
                  </span>
                  <p className="max-w-[620px] text-[14px] leading-[1.55] font-medium text-ink/65">{t}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 accent-text" strokeWidth={2.6} />
              <span className="kicker text-[9px] text-ink/40">Vorbilder</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-3">
              {roleModels.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
                  className="rounded-2xl border border-ink/[0.08] bg-white/80 px-3.5 py-3 shadow-sm backdrop-blur-sm"
                >
                  <r.icon className="h-4 w-4 accent-text" strokeWidth={2.3} />
                  <div className="mt-2 text-[12px] font-extrabold leading-tight tracking-tight text-ink">{r.name}</div>
                  <div className="mt-0.5 text-[10px] leading-snug font-medium text-ink/45">{r.note}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* film evidence — Bild 1 */}
          <div className="mt-auto">
            <div className="mb-2 flex items-center justify-between">
              <span className="kicker text-[9px] text-ink/35">Filmbeweis · Bild 1</span>
              <span className="flex items-center gap-1 text-[9.5px] font-semibold text-ink/30">
                <Expand className="h-3 w-3" strokeWidth={2.6} /> klicken zum Vergrößern
              </span>
            </div>
            <div className="card card-hover flex items-stretch overflow-hidden">
              <div className="w-[268px] shrink-0">
                <FilmCard
                  shot={filmShots[0]}
                  layoutPrefix="s6"
                  onOpen={onOpenFilm}
                  className="!rounded-none !border-0 !shadow-none"
                  compact
                />
              </div>
              <div className="flex flex-1 flex-col justify-center px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-ink/[0.06] px-2 py-[3px] text-[9px] font-bold tracking-wider text-ink/50 tnum">
                    {filmShots[0].part} · {filmShots[0].timecode}
                  </span>
                  <span className="kicker text-[8.5px] accent-text">Trümmerfrauen</span>
                </div>
                <p className="serif mt-2 text-[16px] leading-snug italic text-ink/80">
                  „Melancholische Musik, Stimmengewirr, Babyschreie“
                </p>
                <p className="mt-1.5 text-[11px] leading-snug text-ink/45">
                  Die Montage zeigt den Wiederaufbau als Arbeit der Frauen — ohne sie wäre der Neuanfang nicht möglich
                  gewesen.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ——— right: law, everyday life, data ——— */}
        <div className="flex min-h-0 flex-col gap-5">
          <MorphCard slot="card-slot-1" className="overflow-hidden">
            <div className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="kicker accent-text text-[9px]">Gesetz und Alltag</div>
                  <h3 className="display mt-2 text-[23px] leading-tight text-ink">Gleichberechtigt auf Papier</h3>
                </div>
                <span className="grid h-9 w-9 place-items-center rounded-xl accent-grad text-white shadow-md">
                  <Landmark className="h-4 w-4" strokeWidth={2.3} />
                </span>
              </div>

              <div className="mt-4 rounded-2xl border-l-[3px] border-[color:var(--accent)] bg-[color-mix(in_srgb,var(--accent)_6%,#fff)] px-4 py-3">
                <div className="kicker text-[8.5px] text-ink/40">1949 · Art. 3 Grundgesetz</div>
                <p className="serif mt-1.5 text-[17px] leading-snug italic text-ink/85">
                  „Männer und Frauen sind gleichberechtigt.“
                </p>
              </div>

              <p className="mt-3.5 text-[12.5px] leading-[1.55] font-medium text-ink/60">
                Alte Strukturen blieben: Der Mann kontrollierte oft Geld und Entscheidungen; Ehefrauen brauchten seine
                Zustimmung.
              </p>
            </div>
          </MorphCard>

          <div className="mt-auto">
            <StatMorph compact />
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
