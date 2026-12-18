import { motion } from 'framer-motion';
import type { MotionStyle } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  /** shared layout id — the same slot on another slide morphs into this one */
  slot?: string;
  className?: string;
  style?: MotionStyle;
  children: ReactNode;
  /** stagger for the inner content so text does not tear during the morph */
  delay?: number;
  hover?: boolean;
};

export default function MorphCard({ slot, className = '', style, children, delay = 0.06, hover = true }: Props) {
  return (
    <motion.div
      layoutId={slot}
      transition={{ type: 'spring', stiffness: 170, damping: 26, mass: 0.9 }}
      className={`card ${hover ? 'card-hover' : ''} ${className}`}
      style={style}
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
        className="h-full w-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
