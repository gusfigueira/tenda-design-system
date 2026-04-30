/**
 * Tenda Design System — Typography Tokens
 * Font family: SF Pro (iOS system font)
 * Scale based on Apple HIG type system
 */

export const fontFamily = {
  regular:    'SF Pro Text',
  medium:     'SF Pro Text',
  semibold:   'SF Pro Text',
  bold:       'SF Pro Display',
  display:    'SF Pro Display',
  rounded:    'SF Pro Rounded',
} as const;

export const fontWeight = {
  regular:  '400' as const,
  medium:   '500' as const,
  semibold: '600' as const,
  bold:     '700' as const,
  heavy:    '800' as const,
} as const;

/**
 * Apple HIG type scale
 * format: { fontSize, lineHeight, letterSpacing, fontWeight }
 */
export const typeScale = {
  // Display — hero moments, splash screens
  largeTitle: {
    fontSize: 34,
    lineHeight: 41,
    letterSpacing: 0.37,
    fontWeight: fontWeight.bold,
  },

  // Titles
  title1: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: 0.36,
    fontWeight: fontWeight.bold,
  },
  title2: {
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: 0.35,
    fontWeight: fontWeight.bold,
  },
  title3: {
    fontSize: 20,
    lineHeight: 25,
    letterSpacing: 0.38,
    fontWeight: fontWeight.semibold,
  },

  // Content
  headline: {
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.41,
    fontWeight: fontWeight.semibold,
  },
  body: {
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.41,
    fontWeight: fontWeight.regular,
  },
  callout: {
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.32,
    fontWeight: fontWeight.regular,
  },
  calloutSemibold: {
    fontSize: 16,
    lineHeight: 21,
    letterSpacing: -0.32,
    fontWeight: fontWeight.semibold,
  },
  subheadline: {
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.24,
    fontWeight: fontWeight.regular,
  },
  subheadlineSemibold: {
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.24,
    fontWeight: fontWeight.semibold,
  },

  // Small / metadata
  footnote: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    fontWeight: fontWeight.regular,
  },
  footnoteSemibold: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    fontWeight: fontWeight.semibold,
  },
  caption1: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: fontWeight.regular,
  },
  caption1Medium: {
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0,
    fontWeight: fontWeight.medium,
  },
  caption2: {
    fontSize: 11,
    lineHeight: 13,
    letterSpacing: 0.07,
    fontWeight: fontWeight.regular,
  },
  caption2Medium: {
    fontSize: 11,
    lineHeight: 13,
    letterSpacing: 0.07,
    fontWeight: fontWeight.medium,
  },

  // Button labels
  buttonLg: {
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: -0.41,
    fontWeight: fontWeight.semibold,
  },
  buttonMd: {
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: -0.24,
    fontWeight: fontWeight.semibold,
  },
  buttonSm: {
    fontSize: 13,
    lineHeight: 18,
    letterSpacing: -0.08,
    fontWeight: fontWeight.semibold,
  },
} as const;

export type TypeScale = typeof typeScale;
