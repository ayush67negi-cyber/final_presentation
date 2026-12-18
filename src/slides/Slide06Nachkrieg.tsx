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
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_540px] gap-5">
        {/* ——— left: editorial column ——— */}
        <div className="flex min-h-0 flex-col gap-5">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full accent-bg" />
              <span className="ts-kicker text-ink/45">Nach 1945</span>
            </div>
            <h3 className="ts-title mt-3 max-w-[820px] text-ink">
              Zerstörte Städte, fehlende Männer — und Frauen, die übernehmen
            </h3>

            <div className="mt-4 space-y-2.5">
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
                  <span className="mt-[10px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[color-mix(in_srgb,var(--accent)_16%,#fff)]">
                    <span className="h-1.5 w-1.5 rounded-full accent-bg" />
                  </span>
                  <p className="ts-body max-w-[720px] text-ink/70">{t}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 accent-text" strokeWidth={2.6} />
              <span className="ts-kicker text-ink/45">Vorbilder</span>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-3.5">
              {roleModels.map((r, i) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.08, duration: 0.45 }}
                  className="rounded-2xl border border-ink/[0.09] bg-white/85 px-4 py-3.5 shadow-sm backdrop-blur-sm"
                >
                  <r.icon className="h-[18px] w-[18px] accent-text" strokeWidth={2.3} />
                  <div className="serif mt-2 text-[17px] font-extrabold leading-tight tracking-tight text-ink">
                    {r.name}
                  </div>
                  <div className="ts-small mt-1 text-ink/50">{r.note}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* film evidence — Bild 1 */}
          <div className="mt-auto">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="ts-kicker text-ink/40">Filmbeweis · Bild 1</span>
              <span className="flex items-center gap-1.5 text-[13px] font-semibold text-ink/35">
                <Expand className="h-3.5 w-3.5" strokeWidth={2.6} /> klicken zum Vergrößern
              </span>
            </div>
            <div className="card card-hover flex items-stretch overflow-hidden">
              <div className="w-[316px] shrink-0">
                <FilmCard
                  shot={filmShots[0]}
                  layoutPrefix="s6"
                  onOpen={onOpenFilm}
                  className="!rounded-none !border-0 !shadow-none"
                  compact
                />
              </div>
              <div className="flex flex-1 flex-col justify-center px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-ink/[0.06] px-2.5 py-1 text-[12.5px] font-bold tracking-wider text-ink/55 tnum">
                    {filmShots[0].part} · {filmShots[0].timecode}
                  </span>
                  <span className="ts-kicker accent-text">Trümmerfrauen</span>
                </div>
                <p className="ts-quote-sm mt-2.5 text-ink/85">„Melancholische Musik, Stimmengewirr, Babyschreie“</p>
                <p className="ts-small mt-2 text-ink/50">
                  Die Montage zeigt den Wiederaufbau als Arbeit der Frauen — ohne sie wäre der Neuanfang nicht möglich
                  gewesen.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ——— right: law, everyday life, data ——— */}
        <div className="flex min-h-0 flex-col gap-4">
          <MorphCard slot="card-slot-1" className="overflow-hidden">
            <div className="flex h-full flex-col justify-center p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="ts-kicker accent-text">Gesetz und Alltag</div>
                  <h3 className="ts-title mt-2 text-ink">Gleichberechtigt auf Papier</h3>
                </div>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl accent-grad text-white shadow-md">
                  <Landmark className="h-5 w-5" strokeWidth={2.3} />
                </span>
              </div>

              <div className="mt-4 rounded-2xl border-l-[4px] border-[color:var(--accent)] bg-[color-mix(in_srgb,var(--accent)_7%,#fff)] px-4 py-3.5">
                <div className="ts-kicker text-ink/45">1949 · Art. 3 Grundgesetz</div>
                <p className="ts-quote-sm mt-2 text-ink/90">„Männer und Frauen sind gleichberechtigt.“</p>
              </div>

              <p className="ts-body-sm mt-4 text-ink/65">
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
