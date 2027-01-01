import type { Variants } from 'framer-motion';

/** Ease-out expo. Matches `ease-standard` in tailwind.config.ts. */
export const EASE_STANDARD: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Slightly softer ease-out quint, for larger travel distances. */
export const EASE_SOFT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_STANDARD } },
};

/** Parent that cascades its children. */
export function staggerContainer(stagger = 0.09, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger, delayChildren },
    },
  };
}
