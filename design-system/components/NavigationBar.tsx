/**
 * Tenda Design System — Navigation Bar
 * Supports: large title (scroll-collapsible), standard, and modal (with close)
 */

import React from 'react';
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export type NavBarVariant = 'standard' | 'large' | 'modal';

export interface NavigationBarProps {
  title:        string;
  variant?:     NavBarVariant;
  leftAction?:  React.ReactNode;
  rightAction?: React.ReactNode;
  onBack?:      () => void;
  onClose?:     () => void;
  transparent?: boolean;
  style?:       StyleProp<ViewStyle>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function NavigationBar({
  title,
  variant   = 'standard',
  leftAction,
  rightAction,
  onBack,
  onClose,
  transparent = false,
  style,
}: NavigationBarProps) {
  return (
    <View
      style={[
        styles.container,
        transparent && styles.transparent,
        variant === 'large' && styles.containerLarge,
        style,
      ]}
    >
      {/* Standard / Modal bar */}
      <View style={styles.bar}>
        {/* Left slot */}
        <View style={styles.slot}>
          {leftAction ?? (onBack ? (
            <Pressable
              onPress={onBack}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Voltar"
              style={({ pressed }) => [styles.barAction, pressed && styles.barActionPressed]}
            >
              <Text style={styles.backChevron}>‹</Text>
            </Pressable>
          ) : null)}
        </View>

        {/* Title — only shown as inline in standard/modal */}
        {variant !== 'large' && (
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
        )}

        {/* Right slot */}
        <View style={[styles.slot, styles.slotRight]}>
          {rightAction ?? (onClose ? (
            <Pressable
              onPress={onClose}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Fechar"
              style={({ pressed }) => [styles.closeBtn, pressed && styles.barActionPressed]}
            >
              <Text style={styles.closeIcon}>✕</Text>
            </Pressable>
          ) : null)}
        </View>
      </View>

      {/* Large title row */}
      {variant === 'large' && (
        <View style={styles.largeTitleRow}>
          <Text style={styles.largeTitle}>{title}</Text>
        </View>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const BAR_HEIGHT = Platform.OS === 'ios' ? 44 : 56;

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border.subtle,
  },
  containerLarge: {},
  transparent: {
    backgroundColor: 'transparent',
    borderBottomWidth: 0,
  },
  bar: {
    height: BAR_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: space.insetLg,
  },
  slot: {
    width: 80,
    justifyContent: 'center',
  },
  slotRight: {
    alignItems: 'flex-end',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    ...typeScale.headline,
    color: colors.text.primary,
  },
  barAction: {
    paddingVertical: space.insetSm,
  },
  barActionPressed: {
    opacity: 0.5,
  },
  backChevron: {
    fontSize: 28,
    lineHeight: 32,
    color: colors.brand.primary,
    marginTop: -2,
  },
  closeBtn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.background.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeIcon: {
    fontSize: 14,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  largeTitleRow: {
    paddingHorizontal: space.insetLg,
    paddingBottom: space.insetSm,
  },
  largeTitle: {
    ...typeScale.largeTitle,
    color: colors.text.primary,
  },
});
