import type { ReactNode } from 'react';
import type { SlideMeta } from '../data/content';
import { themeVars } from '../lib/theme';
import SlideHeader from './SlideHeader';

type Props = {
  meta: SlideMeta;
  index: number;
  total: number;
  size?: 'lg' | 'md' | 'sm';
  children: ReactNode;
};

/** 92 % of the canvas width, content-first padding so cards can breathe. */
export default function SlideFrame({ meta, index, total, size = 'md', children }: Props) {
  return (
    <div className="absolute inset-0 flex flex-col px-[64px] pb-[58px] pt-[30px]" style={themeVars(meta.theme)}>
      <SlideHeader meta={meta} index={index} total={total} size={size} />
      <div className="mt-5 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
