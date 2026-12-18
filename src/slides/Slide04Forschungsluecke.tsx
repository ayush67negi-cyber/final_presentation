import { motion } from 'framer-motion';
import { ArrowRight, Link2, Sparkles } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[3];

const top = [
  {
    n: '01',
    title: 'Nachkriegszeit & Wirtschaft',
    text: 'Währungsreform 1948 und das Wirtschaftswunder.',
  },
  {
    n: '02',
    title: 'Frauen in der Nachkriegsgesellschaft',
    text: 'Probleme bei Arbeit, Geld und Gesetz.',
  },
  {
    n: '03',
    title: 'Mode & Konsum',
    text: 'Neues Einkaufen und Modehefte mit Schnittmustern.',
  },
];

export default function Slide04Forschungsluecke({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid h-[250px] grid-cols-3 gap-5">
        {top.map((t, i) => (
          <MorphCard key={t.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden">
            <div className="flex h-full flex-col justify-center p-6">
              <div className="flex items-center justify-between">
                <span className="ts-kicker text-ink/35">Bisherige Forschung</span>
                <span className="display text-[38px] leading-none text-ink/[0.1]">{t.n}</span>
              </div>
              <h3 className="ts-title-sm mt-2.5 text-ink">{t.title}</h3>
              <p className="ts-body-sm mt-2 text-ink/60">{t.text}</p>
            </div>
          </MorphCard>
        ))}
      </div>

      <MorphCard slot="card-bridge" delay={0.14} className="mt-5 flex-1 overflow-hidden">
        <div
          className="flex h-full"
          style={{
            background:
              'radial-gradient(120% 160% at 100% 0%, color-mix(in srgb, var(--accent) 16%, #fff) 0%, #fff 62%)',
          }}
        >
          <div className="flex w-[292px] shrink-0 flex-col justify-center gap-5 border-r border-ink/[0.08] p-7">
            <div className="accent-grad inline-flex h-[54px] items-center gap-3 self-start rounded-2xl px-4 text-white shadow-lg">
              <span className="display text-[22px] leading-none">04</span>
              <Sparkles className="h-5 w-5" strokeWidth={2.2} />
            </div>
            <h3 className="ts-title text-ink">
              Die Forschungs&shy;lücke
              <span className="accent-text"> &amp; unser Ansatz</span>
            </h3>
            <div className="flex items-start gap-2 text-ink/35">
              <Link2 className="mt-[2px] h-4 w-4 shrink-0" strokeWidth={2.6} />
              <span className="ts-kicker leading-snug">Verbindung statt Nebeneinander</span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-[1fr_1.2fr]">
            <div className="flex flex-col justify-center border-r border-ink/[0.08] p-7">
              <div className="ts-kicker text-ink/40">Fehlende Verbindung</div>
              <p className="ts-body mt-3 max-w-[420px] text-ink/70">
                Bisher werden diese Themen nicht gemeinsam an einem Beispiel untersucht.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-ink/45">
                {['Wirtschaft', 'Gesellschaft', 'Mode'].map((w, i) => (
                  <span key={w} className="flex items-center gap-2">
                    <span className="ts-small rounded-full bg-ink/[0.05] px-3 py-1 font-semibold">{w}</span>
                    {i < 2 && <ArrowRight className="h-3 w-3 text-ink/25" />}
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex flex-col justify-center p-7">
              <div className="ts-kicker accent-text">Unser Ansatz (Aenne Burda, 2018)</div>
              <p className="ts-body-sm mt-3 text-ink/70">Der Film verbindet alle drei Ebenen in einer Biografie:</p>
              <div className="mt-4 space-y-2.5">
                {[
                  'Aennes Kampf um eigenes Geld & Firma',
                  'Burda Moden — Konsum & Selbermachen',
                  'Soft Power — 1987 Sowjetunion',
                ].map((t, i) => (
                  <motion.div
                    key={t}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.35 + i * 0.1, duration: 0.45 }}
                    className="flex items-center gap-3 rounded-full border border-ink/[0.09] bg-white/90 px-3.5 py-2 text-[16px] font-bold text-ink/75 shadow-sm"
                  >
                    <span className="tnum grid h-6 w-6 shrink-0 place-items-center rounded-full accent-grad text-[11px] font-extrabold text-white">
                      {i + 1}
                    </span>
                    {t}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MorphCard>
    </SlideFrame>
  );
}
