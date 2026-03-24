// Animation variants for Framer Motion

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export const fadeInDown = {
  initial: { opacity: 0, y: -20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
}

export const fadeInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5 },
}

export const containerVariants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
}

export const itemVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
}

// Stagger animation helpers
export const getStaggeredDelay = (index: number, baseDelay = 0.1) => {
  return baseDelay + index * 0.05
}

// Glow pulse animation
export const glowPulse = {
  animate: { opacity: [0.5, 1, 0.5] },
  transition: { duration: 3, repeat: Infinity },
}

// Scan line animation (for tech aesthetic)
export const scanLine = {
  animate: { top: ['0%', '100%'] },
  transition: { duration: 3, repeat: Infinity, ease: 'linear' },
}

// Float animation for subtle movement
export const floatAnimation = {
  animate: { y: [-5, 5, -5] },
  transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
}

// Shimmer effect
export const shimmer = {
  animate: { backgroundPosition: ['200% 0', '-200% 0'] },
  transition: { duration: 2, repeat: Infinity },
}

// Bounce animation for CTAs
export const bounceIn = {
  initial: { opacity: 0, y: 30, scale: 0.8 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { type: 'spring', stiffness: 100, damping: 20 },
}

// Rotate animation
export const rotateIn = {
  initial: { opacity: 0, rotate: -10 },
  animate: { opacity: 1, rotate: 0 },
  transition: { duration: 0.6 },
}

// Slide animation for modals/sidebars
export const slideInRight = {
  initial: { x: 400, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: 400, opacity: 0 },
  transition: { type: 'spring', stiffness: 300, damping: 30 },
}

export const slideInLeft = {
  initial: { x: -400, opacity: 0 },
  animate: { x: 0, opacity: 1 },
  exit: { x: -400, opacity: 0 },
  transition: { type: 'spring', stiffness: 300, damping: 30 },
}

// Page transition
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: 0.4 },
}
