import { motion } from 'framer-motion';
import { Gavel, Store } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[5];

const roleModels = [
  {
    icon: Gavel,
    name: 'Elisabeth Selbert',
    note: 'Gleichberechtigung im Grundgesetz',
    detail: 'Sie setzte durch, dass „Männer und Frauen sind gleichberechtigt“ 1949 in Artikel 3 steht.',
  },
  {
    icon: Store,
    name: 'Beate Uhse',
    note: 'eigene Firma, 1951',
    detail: 'Sie gründete in Flensburg ihr Unternehmen und zeigte: Frauen können wirtschaftlich führen.',
  },
];

export default function Slide06Nachkrieg({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="lg">
      <div className="flex min-h-0 flex-1 flex-col gap-5">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[var(--tp-steel)]" />
            <span className="ts-kicker text-accent">Nach 1945</span>
          </div>

          <h3 className="ts-title mt-3 max-w-[1280px] text-ink">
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
                <span className="mt-[12px] grid h-4 w-4 shrink-0 place-items-center rounded-full accent-bg">
                  <span className="h-1.5 w-1.5 rounded-full bg-surface" />
                </span>
                <p className="ts-body max-w-[1240px] text-ink-2">{t}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-auto">
          <div className="mb-3 flex items-center gap-2.5">
            <span className="ts-kicker text-accent">Vorbilder der Zeit</span>
            <span className="hairline flex-1" />
          </div>

          <div className="grid grid-cols-2 gap-5">
            {roleModels.map((r, i) => (
              <MorphCard key={r.name} slot={`card-slot-${i + 1}`} className="overflow-hidden" delay={0.25 + i * 0.08}>
                <div className="flex h-full flex-col justify-center p-8">
                  <div className="flex items-start justify-between">
                    <span className="accent-grad grid h-[60px] w-[60px] place-items-center rounded-[16px] text-[var(--tp-on-accent)] shadow-[0_16px_30px_-16px_rgba(15,17,21,0.6)]">
                      <r.icon className="h-7 w-7" strokeWidth={2.2} />
                    </span>
                    <span className="tnum serif text-[30px] font-bold leading-none text-accent">
                      0{i + 1}
                    </span>
                  </div>

                  <h4 className="mt-5 font-serif text-[32px] font-semibold leading-tight tracking-[-0.02em] text-ink">
                    {r.name}
                  </h4>
                  <div className="ts-kicker mt-2 text-accent">{r.note}</div>
                  <p className="ts-body-sm mt-3 text-ink-2">{r.detail}</p>
                </div>
              </MorphCard>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
