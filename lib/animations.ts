'use client'

import { Variants } from 'framer-motion'

/**
 * Check if user prefers reduced motion
 * This respects the user's accessibility preferences
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/**
 * Base animation configuration
 * Consistent across all scroll-reveal animations
 */
export const ANIMATION_CONFIG = {
  duration: 0.6, // 0.5-0.7s range
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number], // easeOut curve
  yOffset: 28, // 24-32px range
  staggerDelay: 0.08, // 0.05-0.12s range
  viewportThreshold: 0.25, // 20-30% threshold
}

/**
 * Container variants for sections with staggered children
 * Use this for wrapping sections that contain multiple animated children
 */
export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: ANIMATION_CONFIG.staggerDelay,
      delayChildren: 0,
    },
  },
}

/**
 * Item variants for individual elements (cards, headings, etc.)
 * Standard fade-in-up animation
 */
export const itemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: ANIMATION_CONFIG.yOffset,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    },
  },
}

/**
 * Section header variants (for titles, badges, etc.)
 * Slightly faster than items for better hierarchy
 */
export const headerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    },
  },
}

/**
 * Hero-specific variants
 * Appears immediately with minimal delay for better UX
 */
export const heroContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1, // Small delay so hero appears quickly
    },
  },
}

export const heroItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5, // Slightly faster for hero
      ease: ANIMATION_CONFIG.ease,
    },
  },
}

/**
 * Card variants for performance cards, dashboard cards, etc.
 * Can include scale for more premium feel
 */
export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: ANIMATION_CONFIG.yOffset,
    scale: 0.98,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: ANIMATION_CONFIG.duration,
      ease: ANIMATION_CONFIG.ease,
    },
  },
}

/**
 * Viewport configuration for scroll-triggered animations
 * Consistent across all sections
 */
export const viewportConfig = {
  once: true, // Animate only once per page load
  amount: ANIMATION_CONFIG.viewportThreshold, // Trigger when 25% visible
  margin: '0px',
}

/**
 * Hero viewport config - appears immediately
 */
export const heroViewportConfig = {
  once: true,
  amount: 0.1, // Trigger very early
  margin: '0px',
}

/**
 * Reduced motion variants - show content instantly
 * Use these when prefersReducedMotion() returns true
 */
export const reducedMotionContainerVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
}

export const reducedMotionItemVariants: Variants = {
  hidden: { opacity: 1, y: 0 },
  visible: { opacity: 1, y: 0 },
}


