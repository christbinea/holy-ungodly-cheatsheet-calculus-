import type { Transition } from 'motion/react';

/**
 * Taste-calibrated motion tokens for Holy Cheatsheet Calculus.
 * Zero cartoon bounce, crisp sub-300ms editorial curves, and tactile spring physics.
 */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const SPRING_TACTILE: Transition = {
  type: 'spring',
  stiffness: 440,
  damping: 34,
  mass: 0.85,
};

export const SPRING_DRAWER: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 36,
  mass: 0.9,
};

export const ACCORDION_TRANSITION: Transition = {
  duration: 0.24,
  ease: EASE_EDITORIAL,
};

export const STEP_ACCORDION_TRANSITION: Transition = {
  duration: 0.2,
  ease: EASE_EDITORIAL,
};

export const ACCORDION_VARIANTS = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: 'auto', opacity: 1 },
} as const;
