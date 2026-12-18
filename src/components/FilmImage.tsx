import { useEffect, useState } from 'react';
import { localUrl, shotUrl, useShotOverrides } from '../lib/screenshots';

type Props = {
  id: number;
  file: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
};

/**
 * Prefers the Supabase-hosted screenshot (if one was uploaded) and silently
 * falls back to the bundled /public/screenshots file — so the deck always
 * renders, even fully offline.
 */
export default function FilmImage({ id, file, alt, className = '', loading = 'eager' }: Props) {
  const overrides = useShotOverrides();
  const remote = shotUrl(id, file, overrides);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [remote]);

  const src = failed ? localUrl(file) : remote;

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
