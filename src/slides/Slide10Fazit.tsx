import { motion } from 'framer-motion';
import { Coins, Compass, Globe2, Quote } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import MorphCard from '../components/MorphCard';
import SlideFrame from '../components/SlideFrame';
import { slides } from '../data/content';

const meta = slides[9];

const pillars: { n: string; kicker: string; title: string; text: string; icon: LucideIcon }[] = [
  {
    n: '01',
    kicker: 'Erstens',
    title: 'Mut & Selbstbestimmung',
    text: 'Sie kämpfte gegen alte Rollenbilder und traf ihre eigenen Entscheidungen.',
    icon: Compass,
  },
  {
    n: '02',
    kicker: 'Zweitens',
    title: 'Wirtschaft & Konsum',
    text: '1949 Verlag, 1950 „Burda Moden“ — Mode wurde durch Schnittmuster für alle zugänglich.',
    icon: Coins,
  },
  {
    n: '03',
    kicker: 'Drittens',
    title: 'Soft Power',
    text: '1987 in der Sowjetunion — ein modernes Bild Westdeutschlands im Ausland.',
    icon: Globe2,
  },
];

export default function Slide10Fazit({ index, total }: { index: number; total: number }) {
  return (
    <SlideFrame meta={meta} index={index} total={total} size="md">
      <div className="grid h-[374px] grid-cols-3 gap-5">
        {pillars.map((p, i) => (
          <MorphCard key={p.n} slot={`card-slot-${i + 1}`} className="group overflow-hidden" delay={0.06 + i * 0.07}>
            <div className="flex h-full flex-col p-6">
              <div className="flex items-start justify-between">
                <span className="kicker accent-text text-[9px]">{p.kicker}</span>
                <span className="display text-[38px] leading-none text-ink/[0.08]">{p.n}</span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-[13px] accent-grad text-white shadow-[0_14px_26px_-14px_rgba(23,17,15,0.6)]">
                  <p.icon className="h-5 w-5" strokeWidth={2.2} />
                </span>
                <h3 className="display text-[23px] leading-[1.1] text-ink">{p.title}</h3>
              </div>

              <p className="mt-4 text-[13px] leading-[1.55] font-medium text-ink/60">{p.text}</p>

              <div className="mt-auto flex gap-1.5 pt-3">
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    className="h-1 rounded-full accent-bg"
                    initial={{ width: 4, opacity: 0.25 }}
                    animate={{ width: d === 2 ? 20 : 4, opacity: d === 2 ? 1 : 0.25 }}
                    transition={{ delay: 0.5 + i * 0.1 + d * 0.05 }}
                  />
                ))}
              </div>
            </div>
          </MorphCard>
        ))}
      </div>

      <motion.div
        layoutId="quote-banner"
        transition={{ type: 'spring', stiffness: 170, damping: 26 }}
        className="relative mt-5 flex-1 overflow-hidden rounded-[26px] bg-[#17110F] px-8 py-6 text-white shadow-[0_36px_70px_-40px_rgba(23,17,15,0.9)]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(80% 130% at 92% 10%, color-mix(in srgb, var(--accent) 55%, transparent) 0%, transparent 60%), radial-gradient(60% 120% at 4% 100%, rgba(255,183,3,0.35) 0%, transparent 62%)',
          }}
        />
        <div className="relative flex h-full items-center justify-between gap-8">
          <div className="flex items-start gap-4">
            <Quote className="mt-1 h-7 w-7 shrink-0 text-white/25" strokeWidth={2.2} />
            <div>
              <div className="kicker text-[9px] text-white/45">Schlussgedanke</div>
              <p className="serif mt-2 max-w-[940px] text-[25px] leading-[1.3] italic text-white">
                „Aenne Burda verkörpert Mut und Unabhängigkeit — doch nicht alle Frauen waren so erfolgreich wie sie.“
              </p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-white/15 bg-white/[0.07] px-5 py-4 text-center backdrop-blur">
            <div className="display text-[30px] leading-none text-[#FFD79A]">1</div>
            <div className="mt-1.5 text-[9px] font-bold uppercase leading-tight tracking-[0.18em] text-white/55">
              Frau,
              <br />
              drei Ebenen
            </div>
          </div>
        </div>
      </motion.div>
    </SlideFrame>
  );
}
