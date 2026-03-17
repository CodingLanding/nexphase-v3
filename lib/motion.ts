// ─── Easing Curves ───
export const EASE = [0.25, 0.8, 0.25, 1] as const;
export const EASE_SLOW = [0.16, 0.9, 0.3, 1] as const;
export const EASE_SUBTLE = [0.4, 0, 0.2, 1] as const;

// ─── Shared Variants ───
export const fadeUp = {
  initial: { opacity: 0, y: 32 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.6, ease: EASE },
};

export const stagger = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

export const staggerFast = {
  animate: {
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

// ─── Modal Variants ───
export const backdrop = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.35 },
};

export const modalPanel = {
  initial: { opacity: 0, y: 32, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 24, scale: 0.98 },
  transition: { duration: 0.45, ease: EASE },
};

// ─── Page Transition Variants ───
export const pageExit = {
  opacity: 0,
  transition: { duration: 0.25, ease: EASE },
};

export const pageEnter = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: EASE, delay: 0.1 },
};

// ─── Scroll Reveal Defaults ───
export const VIEWPORT_CONFIG = { once: false, amount: 0.15 } as const;
