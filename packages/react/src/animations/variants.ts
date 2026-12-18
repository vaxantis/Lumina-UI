import type { Variants, Transition } from 'framer-motion'

/* Easing curves mirror the CSS tokens in tokens.css */
export const easeStandard = [0.2, 0, 0, 1] as const
export const easeOut = [0.16, 1, 0.3, 1] as const
export const easeIn = [0.7, 0, 0.84, 0] as const

export const defaultTransition: Transition = {
  duration: 0.2,
  ease: easeStandard,
}

export const fastTransition: Transition = {
  duration: 0.12,
  ease: easeStandard,
}

export const springTransition: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 40,
}

export const fadeVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.16, ease: easeStandard } },
  exit:    { opacity: 0, transition: { duration: 0.12, ease: easeIn } },
}

export const overlayVariants: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.24, ease: easeStandard } },
  exit:    { opacity: 0, transition: { duration: 0.16, ease: easeStandard } },
}

export const scaleInVariants: Variants = {
  initial: { opacity: 0, scale: 0.96 },
  animate: { opacity: 1, scale: 1 },
  exit:    { opacity: 0, scale: 0.96 },
}

export const slideUpVariants: Variants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: 8 },
}

/* Rises a few pixels into place; leaves faster than it arrives */
export const dialogContentVariants: Variants = {
  initial: { opacity: 0, y: 12, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.32, ease: easeOut } },
  exit:    { opacity: 0, y: 6, scale: 0.99, transition: { duration: 0.14, ease: easeIn } },
}

export const tooltipVariants: Variants = {
  initial: { opacity: 0, scale: 0.94 },
  animate: { opacity: 1, scale: 1 },
  exit:    { opacity: 0, scale: 0.94 },
}
