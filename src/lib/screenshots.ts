import { useSyncExternalStore } from 'react';
import { BUCKET, isSupabaseConfigured, publicUrlFor, supabase } from './supabase';
import { filmShots } from '../data/content';

const STORAGE_KEY = 'burda-film-screenshots-v1';

export type ShotOverride = { path: string; version: number };
type OverrideMap = Record<number, ShotOverride>;

let cache: OverrideMap = {};
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cache = raw ? (JSON.parse(raw) as OverrideMap) : {};
  } catch {
    cache = {};
  }
}

if (typeof window !== 'undefined') load();

function persist(next: OverrideMap) {
  cache = next;
  try {
    if (Object.keys(next).length === 0) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* private mode — ignore */
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      load();
      cb();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener('storage', onStorage);
  };
}

const getSnapshot = () => cache;

/** Reactive list of Supabase overrides ("which images live in the bucket"). */
export function useShotOverrides() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function localUrl(file: string) {
  return `${import.meta.env.BASE_URL}screenshots/${file}`;
}

/** Supabase public URL when the user has uploaded a replacement, local file otherwise. */
export function shotUrl(id: number, file: string, overrides: OverrideMap = cache) {
  const o = overrides[id];
  if (o && isSupabaseConfigured) return `${publicUrlFor(o.path)}?v=${o.version}`;
  return localUrl(file);
}

const extensionFor = (file: File) => {
  const fromName = file.name.split('.').pop()?.toLowerCase();
  if (fromName && ['jpg', 'jpeg', 'png', 'webp'].includes(fromName)) return fromName === 'jpeg' ? 'jpg' : fromName;
  if (file.type === 'image/png') return 'png';
  if (file.type === 'image/webp') return 'webp';
  return 'jpg';
};

export type UploadResult = { id: number; ok: boolean; message: string };

/** Uploads one replacement screenshot into the public Supabase bucket. */
export async function uploadShot(id: number, file: File): Promise<UploadResult> {
  if (!isSupabaseConfigured) {
    return { id, ok: false, message: 'Supabase ist nicht konfiguriert.' };
  }
  const path = `bild-${id}.${extensionFor(file)}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, {
    upsert: true,
    cacheControl: '3600',
    contentType: file.type || 'image/jpeg',
  });
  if (error) return { id, ok: false, message: error.message };

  persist({ ...cache, [id]: { path, version: Date.now() } });
  return { id, ok: true, message: 'In Supabase gespeichert.' };
}

export function resetShot(id?: number) {
  if (id === undefined) {
    persist({});
    return;
  }
  const next = { ...cache };
  delete next[id];
  persist(next);
}

export function overrideFor(id: number) {
  return cache[id];
}

export const shotById = (id: number) => filmShots.find((s) => s.id === id)!;
