/**
 * Tenda Design System — Border Radius Tokens
 * Follows Apple's rounded aesthetic; iFood-inspired pill shapes for CTAs.
 */

export const radius = {
  none:  0,
  xs:    4,
  sm:    8,
  md:    12,
  lg:    16,
  xl:    20,
  '2xl': 24,
  '3xl': 32,
  full:  9999,
} as const;

/**
 * Semantic radius aliases — map to component families
 */
export const radii = {
  // Interactive
  button:   radius.full,   // pill shape — iFood style
  input:    radius.md,     // 12
  badge:    radius.full,   // pill
  chip:     radius.full,

  // Containers
  card:     radius.lg,     // 16
  cardSm:   radius.md,     // 12
  sheet:    radius['2xl'], // 24 — bottom sheet top corners
  modal:    radius['2xl'],
  tooltip:  radius.sm,     // 8

  // Navigation
  tabBar:   radius.none,
  navBar:   radius.none,

  // Media
  avatar:   radius.full,
  image:    radius.md,
  thumbnail: radius.sm,

  // Feedback
  toast:    radius.md,     // 12
  skeleton: radius.sm,     // 8
} as const;

export type Radius = typeof radius;
export type Radii = typeof radii;
