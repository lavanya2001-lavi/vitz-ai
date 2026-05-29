/**
 * Core Framer Motion configuration and reusable variants for Vitz.ai.
 * Designed for premium, minimal, and performant animations.
 */

// Easing Curves
export const easeOutExpo = [0.16, 1, 0.3, 1];
export const easeInOutCirc = [0.85, 0, 0.15, 1];

// Standard Fade Up Reveal (for text, cards, sections)
export const fadeUpVariant = {
  hidden: { 
    opacity: 0, 
    y: 30 
  },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: easeOutExpo 
    }
  }
};

// Stagger Container (for lists, grids)
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    }
  }
};

// Subtle ambient background pulse
export const ambientPulseVariant = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [0.5, 0.8, 0.5],
    transition: {
      duration: 10,
      ease: "linear",
      repeat: Infinity,
    }
  }
};
