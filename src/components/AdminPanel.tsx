import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Check, CloudUpload, HardDrive, Loader2, RotateCcw, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { filmShots } from '../data/content';
import { resetShot, uploadShot, useShotOverrides } from '../lib/screenshots';
import { BUCKET, SUPABASE_URL, isSupabaseConfigured, supabase } from '../lib/supabase';
import FilmImage from './FilmImage';

type Props = { open: boolean; onClose: () => void };

export default function AdminPanel({ open, onClose }: Props) {
  const overrides = useShotOverrides();
  const [busy, setBusy] = useState<number | null>(null);
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [cloud, setCloud] = useState<'idle' | 'checking' | 'online' | 'offline'>('idle');
  const inputs = useRef<Record<number, HTMLInputElement | null>>({});

  useEffect(() => {
    if (!open) return;
    let alive = true;
    setCloud('checking');
    supabase.storage
      .from(BUCKET)
      .list('', { limit: 20 })
      .then(({ error }) => {
        if (!alive) return;
        setCloud(error ? 'offline' : 'online');
      })
      .catch(() => alive && setCloud('offline'));
    return () => {
      alive = false;
    };
  }, [open]);

  const handleFile = async (id: number, file?: File | null) => {
    if (!file) return;
    setBusy(id);
    setMsg(null);
    const res = await uploadShot(id, file);
    setBusy(null);
    setMsg({
      type: res.ok ? 'ok' : 'err',
      text: res.ok ? `${shotName(id)} wurde in Supabase ersetzt.` : res.message,
    });
  };

  const shotName = (id: number) => filmShots.find((s) => s.id === id)?.label ?? `Bild ${id}`;
  const remoteCount = Object.keys(overrides).length;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-stretch justify-end bg-[#150e12]/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: 60, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-[520px] flex-col overflow-y-auto bg-[#FFFBF5] p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="kicker text-[9px] text-ink/35">Screenshot-Verwaltung</div>
                <h2 className="display mt-2 text-[28px] leading-tight text-ink">Die 5 Filmszenen</h2>
                <p className="mt-2 text-[11.5px] leading-snug text-ink/50">
                  Ersetze die Bilder direkt hier — sie werden in Supabase Storage gespeichert und sofort angezeigt.
                  Ohne Upload bleibt die lokale Version aus <code className="rounded bg-ink/[0.06] px-1">/public/screenshots/</code>{' '}
                  aktiv.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Schließen"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-white text-ink/60 transition hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={2.6} />
              </button>
            </div>

            {/* bucket status */}
            <div className="mt-5 rounded-2xl border border-ink/[0.08] bg-white p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CloudUpload className="h-4 w-4 accent-text" strokeWidth={2.4} />
                  <span className="text-[11px] font-extrabold tracking-tight text-ink">Supabase Storage</span>
                </div>
                <span
                  className={`flex items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-wide ${
                    cloud === 'online'
                      ? 'bg-emerald-100 text-emerald-700'
                      : cloud === 'offline'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-ink/[0.06] text-ink/40'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {cloud === 'online'
                    ? 'verbunden'
                    : cloud === 'offline'
                      ? 'offline / lokal'
                      : cloud === 'checking'
                        ? 'prüfe …'
                        : 'unbekannt'}
                </span>
              </div>
              <div className="mt-2 space-y-1 text-[10px] font-medium text-ink/45">
                <div>
                  Bucket: <span className="font-bold text-ink/65">{BUCKET}</span> · öffentlich lesbar
                </div>
                <div className="truncate">
                  Projekt: <span className="font-mono text-[9.5px] text-ink/55">{SUPABASE_URL}</span>
                </div>
                <div>
                  {remoteCount} von 5 Bildern aus der Cloud · {5 - remoteCount} lokal
                </div>
              </div>
              {!isSupabaseConfigured && (
                <div className="mt-2 flex items-start gap-2 rounded-lg bg-amber-50 p-2 text-[10px] font-medium text-amber-800">
                  <AlertTriangle className="mt-[1px] h-3 w-3 shrink-0" strokeWidth={2.6} />
                  Keine Supabase-Zugangsdaten gefunden — Upload ist deaktiviert, die lokalen Bilder funktionieren
                  weiterhin.
                </div>
              )}
            </div>

            {msg && (
              <div
                className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-[11px] font-semibold ${
                  msg.type === 'ok' ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {msg.type === 'ok' ? (
                  <Check className="mt-[1px] h-3.5 w-3.5 shrink-0" strokeWidth={3} />
                ) : (
                  <AlertTriangle className="mt-[1px] h-3.5 w-3.5 shrink-0" strokeWidth={2.6} />
                )}
                {msg.text}
              </div>
            )}

            <div className="mt-5 space-y-2.5">
              {filmShots.map((shot) => {
                const remote = Boolean(overrides[shot.id]);
                return (
                  <div
                    key={shot.id}
                    className="flex items-center gap-3 rounded-2xl border border-ink/[0.08] bg-white p-2.5"
                  >
                    <div className="h-[54px] w-[96px] shrink-0 overflow-hidden rounded-lg bg-ink/5">
                      <FilmImage
                        id={shot.id}
                        file={shot.file}
                        alt={shot.title}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-extrabold text-ink">{shot.label}</span>
                        <span className="text-[9px] font-semibold text-ink/35 tnum">
                          {shot.part} · {shot.timecode}
                        </span>
                      </div>
                      <div className="truncate text-[9.5px] font-medium text-ink/45">{shot.title}</div>
                      <div className="mt-1 flex items-center gap-1 text-[8.5px] font-bold uppercase tracking-wide">
                        {remote ? (
                          <span className="flex items-center gap-1 text-emerald-600">
                            <CloudUpload className="h-2.5 w-2.5" strokeWidth={3} /> Supabase
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 text-ink/35">
                            <HardDrive className="h-2.5 w-2.5" strokeWidth={3} /> lokal
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => inputs.current[shot.id]?.click()}
                        disabled={busy === shot.id || !isSupabaseConfigured}
                        className="rounded-full bg-ink px-3 py-1.5 text-[9.5px] font-bold text-white transition hover:opacity-90 disabled:opacity-40"
                      >
                        {busy === shot.id ? (
                          <Loader2 className="h-3 w-3 animate-spin" strokeWidth={2.6} />
                        ) : (
                          'Ersetzen'
                        )}
                      </button>
                      {remote && (
                        <button
                          type="button"
                          onClick={() => resetShot(shot.id)}
                          title="Auf lokale Datei zurücksetzen"
                          className="grid h-7 w-7 place-items-center rounded-full border border-ink/10 text-ink/40 transition hover:text-ink"
                        >
                          <RotateCcw className="h-3 w-3" strokeWidth={2.6} />
                        </button>
                      )}
                      <input
                        ref={(el) => {
                          inputs.current[shot.id] = el;
                        }}
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        className="hidden"
                        onChange={(e) => {
                          void handleFile(shot.id, e.target.files?.[0]);
                          e.target.value = '';
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-ink/[0.08] pt-4">
              <button
                type="button"
                onClick={() => {
                  resetShot();
                  setMsg({ type: 'ok', text: 'Alle Bilder werden wieder lokal geladen.' });
                }}
                className="flex items-center gap-1.5 text-[10px] font-bold text-ink/45 transition hover:text-ink"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={2.6} />
                Alle auf lokal zurücksetzen
              </button>
              <span className="text-[9px] font-medium text-ink/30">Max. 10 MB pro Bild</span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
