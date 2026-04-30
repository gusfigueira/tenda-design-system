/**
 * Tenda Design System — Button
 * Variants: primary, secondary | Sizes: lg, md, sm
 * States: default, pressed, disabled, loading
 */

import React, { useCallback, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize    = 'lg' | 'md' | 'sm';

export interface ButtonProps extends Omit<PressableProps, 'style'> {
  label:      string;
  variant?:   ButtonVariant;
  size?:      ButtonSize;
  loading?:   boolean;
  leftIcon?:  React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  style?:     StyleProp<ViewStyle>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function Button({
  label,
  variant   = 'primary',
  size      = 'lg',
  loading   = false,
  disabled  = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  onPress,
  style,
  ...rest
}: ButtonProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      damping: 20,
      stiffness: 300,
    }).start();
  }, [scaleAnim]);

  const isDisabled = disabled || loading;

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, fullWidth && styles.fullWidth]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={!isDisabled ? onPress : undefined}
        disabled={isDisabled}
        accessibilityRole="button"
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        accessibilityLabel={label}
        style={({ pressed }) => [
          styles.base,
          sizeStyles[size],
          variantStyles[variant].container,
          pressed && !isDisabled && variantStyles[variant].pressed,
          isDisabled && variantStyles[variant].disabled,
          fullWidth && styles.fullWidth,
          style,
        ]}
        {...rest}
      >
        {loading ? (
          <ActivityIndicator
            size="small"
            color={variant === 'primary' ? colors.text.inverse : colors.brand.primary}
          />
        ) : (
          <View style={styles.content}>
            {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
            <Text
              style={[
                labelSizeStyles[size],
                variantStyles[variant].label,
                isDisabled && variantStyles[variant].labelDisabled,
              ]}
              numberOfLines={1}
            >
              {label}
            </Text>
            {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radii.button,
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeft:  { marginRight: space.inlineXs },
  iconRight: { marginLeft: space.inlineXs },
  fullWidth: { width: '100%' },
});

const sizeStyles = StyleSheet.create({
  lg: { height: 52, paddingHorizontal: 24 },
  md: { height: 44, paddingHorizontal: 20 },
  sm: { height: 36, paddingHorizontal: 16 },
});

const labelSizeStyles = {
  lg: typeScale.buttonLg,
  md: typeScale.buttonMd,
  sm: typeScale.buttonSm,
};

const variantStyles: Record<ButtonVariant, {
  container: object;
  pressed:   object;
  disabled:  object;
  label:     object;
  labelDisabled: object;
}> = {
  primary: {
    container:    { backgroundColor: colors.brand.primary },
    pressed:      { backgroundColor: colors.brand.primaryPressed },
    disabled:     { backgroundColor: colors.brand.primaryDisabled },
    label:        { color: colors.text.inverse },
    labelDisabled: { color: 'rgba(255,255,255,0.6)' },
  },
  secondary: {
    container:    { backgroundColor: colors.brand.primarySubtle, borderWidth: 1.5, borderColor: colors.brand.primary },
    pressed:      { backgroundColor: colors.brand.primaryMid },
    disabled:     { backgroundColor: colors.surface.disabled, borderColor: colors.border.default },
    label:        { color: colors.brand.primary },
    labelDisabled: { color: colors.text.disabled },
  },
  ghost: {
    container:    { backgroundColor: 'transparent' },
    pressed:      { backgroundColor: colors.background.secondary },
    disabled:     { backgroundColor: 'transparent' },
    label:        { color: colors.brand.primary },
    labelDisabled: { color: colors.text.disabled },
  },
  danger: {
    container:    { backgroundColor: colors.feedback.errorIcon },
    pressed:      { backgroundColor: colors.feedback.errorText },
    disabled:     { backgroundColor: colors.surface.disabled },
    label:        { color: colors.text.inverse },
    labelDisabled: { color: 'rgba(255,255,255,0.6)' },
  },
};
