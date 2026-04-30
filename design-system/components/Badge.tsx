/**
 * Tenda Design System — Badge
 * Pill-shaped label for status, categories, tags, counts
 */

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export type BadgeVariant =
  | 'brand'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'neutral'
  | 'outline';

export type BadgeSize = 'lg' | 'md' | 'sm';

export interface BadgeProps {
  label:    string;
  variant?: BadgeVariant;
  size?:    BadgeSize;
  dot?:     boolean;
  style?:   StyleProp<ViewStyle>;
}

// ─── Config ───────────────────────────────────────────────────────────────────

const VARIANT_STYLES: Record<BadgeVariant, { bg: string; text: string; border?: string }> = {
  brand:   { bg: colors.brand.primarySubtle, text: colors.brand.primary },
  success: { bg: colors.feedback.successBg, text: colors.feedback.successText },
  warning: { bg: colors.feedback.warningBg, text: colors.feedback.warningText },
  error:   { bg: colors.feedback.errorBg,   text: colors.feedback.errorText },
  info:    { bg: colors.feedback.infoBg,    text: colors.feedback.infoText },
  neutral: { bg: colors.background.tertiary, text: colors.text.secondary },
  outline: { bg: 'transparent', text: colors.text.secondary, border: colors.border.default },
};

// ─── Component ────────────────────────────────────────────────────────────────

export function Badge({
  label,
  variant = 'neutral',
  size    = 'md',
  dot     = false,
  style,
}: BadgeProps) {
  const cfg = VARIANT_STYLES[variant];

  return (
    <View
      style={[
        styles.base,
        sizeStyles[size],
        {
          backgroundColor: cfg.bg,
          borderWidth: cfg.border ? 1 : 0,
          borderColor: cfg.border ?? 'transparent',
        },
        style,
      ]}
    >
      {dot && (
        <View style={[styles.dot, { backgroundColor: cfg.text }]} />
      )}
      <Text
        style={[labelStyles[size], { color: cfg.text }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderRadius: radii.badge,
    gap: 4,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
});

const sizeStyles = StyleSheet.create({
  lg: { paddingHorizontal: 12, paddingVertical: 5 },
  md: { paddingHorizontal: 8,  paddingVertical: 3 },
  sm: { paddingHorizontal: 6,  paddingVertical: 2 },
});

const labelStyles = {
  lg: typeScale.footnoteSemibold,
  md: typeScale.caption1Medium,
  sm: typeScale.caption2Medium,
};
