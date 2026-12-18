import type { ReactNode } from 'react';
import type { SlideMeta } from '../data/content';
import { themeVars } from '../lib/theme';
import SlideHeader from './SlideHeader';

type Props = {
  meta: SlideMeta;
  index: number;
  total: number;
  size?: 'lg' | 'md';
  children: ReactNode;
};

export default function SlideFrame({ meta, index, total, size = 'lg', children }: Props) {
  return (
    <div className="absolute inset-0 flex flex-col px-[80px] pb-[52px] pt-[44px]" style={themeVars(meta.theme)}>
      <SlideHeader meta={meta} index={index} total={total} size={size} />
      <div className="mt-6 flex min-h-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
