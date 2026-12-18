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
    <SlideFrame meta={meta} index={index} total={total}>
      <div className="grid h-[212px] grid-cols-3 gap-5">
        {top.map((t, i) => (
          <MorphCard key={t.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden">
            <div className="flex h-full flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="kicker text-[9px] text-ink/35">Bisherige Forschung</span>
                <span className="display text-[26px] leading-none text-ink/10">{t.n}</span>
              </div>
              <h3 className="display mt-2 text-[22px] leading-tight text-ink">{t.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.45] font-medium text-ink/55">{t.text}</p>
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
          <div className="flex w-[300px] shrink-0 flex-col justify-between border-r border-ink/[0.07] p-6">
            <div>
              <div className="accent-grad inline-flex h-11 items-center gap-2 rounded-xl px-3 text-white shadow-lg">
                <span className="display text-[18px] leading-none">04</span>
                <Sparkles className="h-4 w-4" strokeWidth={2.2} />
              </div>
              <h3 className="display mt-4 text-[25px] leading-[1.1] text-ink">
                Die Forschungs&shy;lücke
                <span className="accent-text"> &amp; unser Ansatz</span>
              </h3>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-ink/30">
              <Link2 className="h-3.5 w-3.5" strokeWidth={2.6} />
              Verbindung statt Nebeneinander
            </div>
          </div>

          <div className="grid flex-1 grid-cols-[1fr_1.25fr]">
            <div className="border-r border-ink/[0.07] p-6">
              <div className="kicker text-[9px] text-ink/35">Fehlende Verbindung</div>
              <p className="mt-2.5 max-w-[360px] text-[14px] leading-[1.55] font-medium text-ink/65">
                Bisher werden diese Themen nicht gemeinsam an einem Beispiel untersucht.
              </p>
              <div className="mt-4 space-y-1.5">
                {['Wirtschaft', 'Gesellschaft', 'Mode'].map((w) => (
                  <div key={w} className="flex items-center gap-2 text-[11.5px] font-semibold text-ink/40">
                    <span className="h-1 w-1 rounded-full bg-ink/25" />
                    {w}
                    <ArrowRight className="h-2.5 w-2.5 text-ink/20" />
                  </div>
                ))}
              </div>
            </div>

            <div className="relative p-6">
              <div className="kicker accent-text text-[9px]">Unser Ansatz (Aenne Burda, 2018)</div>
              <p className="mt-2.5 text-[14px] leading-[1.5] font-medium text-ink/65">
                Der Film verbindet alle drei Ebenen in einer Biografie:
              </p>
              <div className="mt-4 space-y-2">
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
                    className="flex items-center gap-2.5 rounded-full border border-ink/[0.08] bg-white/85 px-3 py-1.5 text-[11.5px] font-bold text-ink/70 shadow-sm"
                  >
                    <span className="tnum grid h-4 w-4 place-items-center rounded-full accent-grad text-[8px] font-extrabold text-white">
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
