/**
 * Tenda Design System — Motion Tokens
 * Based on iOS spring/easing conventions
 */

export const duration = {
  instant:  0,
  fast:     100,
  normal:   200,
  slow:     300,
  slower:   400,
  slowest:  500,
} as const;

export const easing = {
  // iOS standard curves
  standard:    'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
  decelerate:  'cubic-bezier(0.0, 0.0, 0.2, 1)',
  accelerate:  'cubic-bezier(0.4, 0.0, 1, 1)',
  sharp:       'cubic-bezier(0.4, 0.0, 0.6, 1)',
  // Spring (use with Animated.spring in RN)
  spring: {
    damping:   20,
    stiffness: 300,
    mass:      1,
  },
  // For bottom sheet / modals
  sheetSpring: {
    damping:   28,
    stiffness: 350,
    mass:      0.8,
  },
} as const;

export const transition = {
  // Common presets
  buttonPress:   { duration: duration.fast,   easing: easing.standard },
  screenEnter:   { duration: duration.normal, easing: easing.decelerate },
  screenExit:    { duration: duration.fast,   easing: easing.accelerate },
  sheetOpen:     { duration: duration.slow,   easing: easing.decelerate },
  toastEnter:    { duration: duration.normal, easing: easing.decelerate },
  toastExit:     { duration: duration.fast,   easing: easing.accelerate },
  skeletonPulse: { duration: 1000, repeat: true },
} as const;
