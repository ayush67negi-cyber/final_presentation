import type { CSSProperties } from 'react';
import type { ThemeName } from '../data/content';

/**
 * The deck now uses ONE restrained editorial accent per mode instead of a
 * rotating per-slide rainbow. Slides still call themeVars(meta.theme) so the
 * `--accent` custom property is always defined, but it resolves to the
 * mode-aware token (light: deep burgundy, dark: luminous crimson).
 */
export function themeVars(_name?: ThemeName): CSSProperties {
  return {
    '--accent': 'var(--tp-accent)',
    '--accent-2': 'var(--tp-accent-2)',
    '--accent-soft': 'color-mix(in srgb, var(--tp-accent) 10%, var(--tp-surface))',
  } as CSSProperties;
}
