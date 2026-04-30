/**
 * Tenda Design System — Toast
 * Auto-dismissing notification snackbar
 * Variants: success, error, warning, info
 */

import React, { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { shadows } from '../tokens/shadows';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ToastVariant = 'success' | 'error' | 'warning' | 'info' | 'default';

export interface ToastProps {
  visible:    boolean;
  message:    string;
  description?: string;
  variant?:   ToastVariant;
  duration?:  number;
  action?:    { label: string; onPress: () => void };
  onDismiss?: () => void;
  position?:  'top' | 'bottom';
}

// ─── Config ───────────────────────────────────────────────────────────────────

const VARIANT_CONFIG: Record<ToastVariant, {
  bg: string;
  text: string;
  icon: string;
}> = {
  success: { bg: colors.feedback.successBg, text: colors.feedback.successText, icon: '✓' },
  error:   { bg: colors.feedback.errorBg,   text: colors.feedback.errorText,   icon: '✕' },
  warning: { bg: colors.feedback.warningBg, text: colors.feedback.warningText, icon: '!' },
  info:    { bg: colors.feedback.infoBg,    text: colors.feedback.infoText,    icon: 'i' },
  default: { bg: colors.surface.overlay,   text: colors.text.primary,         icon: '' },
};

// ─── Component ────────────────────────────────────────────────────────────────

export function Toast({
  visible,
  message,
  description,
  variant  = 'default',
  duration = 3500,
  action,
  onDismiss,
  position = 'bottom',
}: ToastProps) {
  const opacity   = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(position === 'top' ? -20 : 20)).current;
  const timerRef  = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: position === 'top' ? -20 : 20,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start(() => onDismiss?.());
  }, [opacity, translateY, onDismiss, position]);

  useEffect(() => {
    if (visible) {
      if (timerRef.current) clearTimeout(timerRef.current);

      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 220,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
          damping: 20,
          stiffness: 300,
        }),
      ]).start();

      if (duration > 0) {
        timerRef.current = setTimeout(dismiss, duration);
      }
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [visible, dismiss, duration, opacity, translateY]);

  if (!visible) return null;

  const config = VARIANT_CONFIG[variant];

  return (
    <Animated.View
      style={[
        styles.container,
        position === 'top' ? styles.positionTop : styles.positionBottom,
        { opacity, transform: [{ translateY }] },
      ]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Pressable onPress={dismiss} style={[styles.toast, { backgroundColor: config.bg }, shadows.md]}>
        {/* Icon */}
        {config.icon ? (
          <View style={[styles.iconContainer, { backgroundColor: config.text + '22' }]}>
            <Text style={[styles.icon, { color: config.text }]}>{config.icon}</Text>
          </View>
        ) : null}

        {/* Text */}
        <View style={styles.textArea}>
          <Text style={[styles.message, { color: config.text }]} numberOfLines={2}>
            {message}
          </Text>
          {description && (
            <Text style={[styles.description, { color: config.text + 'CC' }]} numberOfLines={2}>
              {description}
            </Text>
          )}
        </View>

        {/* Action */}
        {action && (
          <Pressable
            onPress={() => { action.onPress(); dismiss(); }}
            hitSlop={8}
            style={styles.action}
          >
            <Text style={[styles.actionLabel, { color: config.text }]}>{action.label}</Text>
          </Pressable>
        )}
      </Pressable>
    </Animated.View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: space.insetLg,
    right: space.insetLg,
    zIndex: 9999,
  },
  positionTop:    { top: 56 },
  positionBottom: { bottom: 100 },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.toast,
    padding: space.insetMd,
    gap: space.inlineMd,
    overflow: 'hidden',
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    ...typeScale.footnoteSemibold,
  },
  textArea: {
    flex: 1,
    gap: 2,
  },
  message: {
    ...typeScale.subheadlineSemibold,
  },
  description: {
    ...typeScale.footnote,
  },
  action: {
    paddingLeft: space.inlineSm,
  },
  actionLabel: {
    ...typeScale.subheadlineSemibold,
  },
});
