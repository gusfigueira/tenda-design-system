/**
 * Tenda Design System — Color Tokens
 * Brand primary: #DF2A23 | Inspired by Apple HIG + iFood
 */

export const palette = {
  // Brand Red Scale
  red50:  '#FEF2F2',
  red100: '#FDE8E7',
  red200: '#FBCFCE',
  red300: '#F7A8A5',
  red400: '#F17370',
  red500: '#E84743',
  red600: '#DF2A23', // brand.primary
  red700: '#BC1D17',
  red800: '#9B1B16',
  red900: '#7F1D1A',

  // Neutrals
  white:   '#FFFFFF',
  gray50:  '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray600: '#4B5563',
  gray700: '#374151',
  gray800: '#1F2937',
  gray900: '#111827',
  black:   '#000000',

  // Feedback
  green50:  '#F0FDF4',
  green500: '#22C55E',
  green700: '#15803D',

  yellow50:  '#FEFCE8',
  yellow500: '#EAB308',
  yellow700: '#A16207',

  blue50:  '#EFF6FF',
  blue500: '#3B82F6',
  blue700: '#1D4ED8',

  orange50:  '#FFF7ED',
  orange500: '#F97316',
  orange700: '#C2410C',
} as const;

export const colors = {
  // Brand
  brand: {
    primary:    palette.red600,
    primaryHover:   palette.red700,
    primaryPressed: palette.red800,
    primaryDisabled: palette.red200,
    primarySubtle:  palette.red50,
    primaryMid:     palette.red100,
  },

  // Background
  background: {
    primary:   palette.white,
    secondary: palette.gray50,
    tertiary:  palette.gray100,
    inverse:   palette.gray900,
    overlay:   'rgba(0,0,0,0.48)',
  },

  // Surface (cards, sheets)
  surface: {
    default:  palette.white,
    raised:   palette.white,
    overlay:  palette.white,
    sunken:   palette.gray50,
    disabled: palette.gray100,
  },

  // Text
  text: {
    primary:    palette.gray900,
    secondary:  palette.gray600,
    tertiary:   palette.gray400,
    disabled:   palette.gray300,
    inverse:    palette.white,
    brand:      palette.red600,
    onBrand:    palette.white,
  },

  // Border
  border: {
    default:   palette.gray200,
    subtle:    palette.gray100,
    strong:    palette.gray300,
    brand:     palette.red600,
    focus:     palette.red600,
    error:     '#E84747',
  },

  // Icon
  icon: {
    default:   palette.gray700,
    secondary: palette.gray500,
    tertiary:  palette.gray400,
    disabled:  palette.gray300,
    inverse:   palette.white,
    brand:     palette.red600,
  },

  // Feedback — Success
  feedback: {
    successBg:   palette.green50,
    successText: palette.green700,
    successIcon: palette.green500,

    warningBg:   palette.yellow50,
    warningText: palette.yellow700,
    warningIcon: palette.yellow500,

    errorBg:   '#FEF2F2',
    errorText: '#B91C1C',
    errorIcon: '#EF4444',

    infoBg:   palette.blue50,
    infoText: palette.blue700,
    infoIcon: palette.blue500,
  },

  // Skeleton / shimmer
  skeleton: {
    base:      palette.gray100,
    highlight: palette.gray200,
  },
} as const;

export type ColorToken = typeof colors;
