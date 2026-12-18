import type { CSSProperties } from 'react';
import { themes, type ThemeName } from '../data/content';

export function themeVars(name: ThemeName): CSSProperties {
  const t = themes[name];
  return {
    '--accent': t.accent,
    '--accent-2': t.accent2,
    '--accent-soft': t.soft,
  } as CSSProperties;
}
