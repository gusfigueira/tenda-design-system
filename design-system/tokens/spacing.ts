/**
 * Tenda Design System — Spacing Tokens
 * Base unit: 4pt | Grid: 8pt
 * All values are multiples of 4 for flexibility, with 8pt as the primary grid unit.
 */

export const spacing = {
  px:   1,
  0.5:  2,
  1:    4,
  1.5:  6,
  2:    8,   // base grid unit
  2.5:  10,
  3:    12,
  3.5:  14,
  4:    16,
  5:    20,
  6:    24,
  7:    28,
  8:    32,
  9:    36,
  10:   40,
  11:   44,  // iOS minimum touch target
  12:   48,
  14:   56,
  16:   64,
  18:   72,
  20:   80,
  24:   96,
  28:   112,
  32:   128,
} as const;

/**
 * Semantic spacing aliases — use these in components for clarity
 */
export const space = {
  // Inset (padding within a component)
  insetXs:  spacing[1],    // 4
  insetSm:  spacing[2],    // 8
  insetMd:  spacing[3],    // 12
  insetLg:  spacing[4],    // 16
  insetXl:  spacing[6],    // 24
  inset2xl: spacing[8],    // 32

  // Stack (vertical gap between elements)
  stackXxs: spacing[0.5],  // 2
  stackXs:  spacing[1],    // 4
  stackSm:  spacing[2],    // 8
  stackMd:  spacing[3],    // 12
  stackLg:  spacing[4],    // 16
  stackXl:  spacing[6],    // 24
  stack2xl: spacing[8],    // 32

  // Inline (horizontal gap between elements)
  inlineXs: spacing[1],    // 4
  inlineSm: spacing[2],    // 8
  inlineMd: spacing[3],    // 12
  inlineLg: spacing[4],    // 16
  inlineXl: spacing[6],    // 24

  // Screen
  screenHorizontal:   spacing[4],   // 16 — safe horizontal margin
  screenHorizontalLg: spacing[6],   // 24 — wider screens
  screenTop:          spacing[2],   // 8
  screenBottom:       spacing[6],   // 24

  // Component specific
  touchTarget: spacing[11],  // 44 — iOS minimum
  cardPadding: spacing[4],   // 16
  sectionGap:  spacing[6],   // 24
  listItemGap: spacing[3],   // 12
} as const;

export type Spacing = typeof spacing;
export type Space = typeof space;
