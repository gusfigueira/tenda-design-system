/**
 * Tenda Design System — Input Field
 * States: default, focused, error, disabled
 */

import React, { forwardRef, useCallback, useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
  type TextInputProps,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface InputFieldProps extends TextInputProps {
  label:         string;
  hint?:         string;
  error?:        string;
  leftIcon?:     React.ReactNode;
  rightElement?: React.ReactNode;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const InputField = forwardRef<TextInput, InputFieldProps>(
  function InputField(
    { label, hint, error, leftIcon, rightElement, editable = true, value, ...rest },
    ref,
  ) {
    const [focused, setFocused] = useState(false);
    const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;

    const hasValue = Boolean(value || rest.defaultValue);

    const floatLabel = useCallback(() => {
      Animated.timing(labelAnim, {
        toValue: 1,
        duration: 180,
        useNativeDriver: false,
      }).start();
    }, [labelAnim]);

    const sinkLabel = useCallback(() => {
      if (!hasValue) {
        Animated.timing(labelAnim, {
          toValue: 0,
          duration: 180,
          useNativeDriver: false,
        }).start();
      }
    }, [labelAnim, hasValue]);

    const handleFocus = useCallback((e: any) => {
      setFocused(true);
      floatLabel();
      rest.onFocus?.(e);
    }, [floatLabel, rest]);

    const handleBlur = useCallback((e: any) => {
      setFocused(false);
      sinkLabel();
      rest.onBlur?.(e);
    }, [sinkLabel, rest]);

    const isError    = Boolean(error);
    const isDisabled = editable === false;

    const borderColor = isError
      ? colors.border.error
      : focused
      ? colors.border.focus
      : colors.border.default;

    const labelTop = labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [17, 8],
    });
    const labelFontSize = labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [typeScale.body.fontSize, typeScale.caption1.fontSize],
    });
    const labelColor = labelAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [colors.text.tertiary, isError ? colors.feedback.errorText : focused ? colors.brand.primary : colors.text.secondary],
    });

    return (
      <View style={styles.wrapper}>
        <TouchableWithoutFeedback
          onPress={() => (ref as any)?.current?.focus?.()}
          accessible={false}
        >
          <View
            style={[
              styles.container,
              { borderColor },
              focused  && styles.containerFocused,
              isError  && styles.containerError,
              isDisabled && styles.containerDisabled,
            ]}
          >
            {leftIcon && (
              <View style={styles.leftIcon}>{leftIcon}</View>
            )}

            <View style={styles.inputArea}>
              {/* Floating label */}
              <Animated.Text
                style={[
                  styles.floatingLabel,
                  { top: labelTop, fontSize: labelFontSize, color: labelColor },
                ]}
                numberOfLines={1}
              >
                {label}
              </Animated.Text>

              <TextInput
                ref={ref}
                value={value}
                editable={editable}
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={[
                  styles.input,
                  isDisabled && styles.inputDisabled,
                ]}
                placeholderTextColor={colors.text.tertiary}
                accessibilityLabel={label}
                accessibilityState={{ disabled: isDisabled }}
                {...rest}
              />
            </View>

            {rightElement && (
              <View style={styles.rightElement}>{rightElement}</View>
            )}
          </View>
        </TouchableWithoutFeedback>

        {/* Helper row */}
        {(error || hint) && (
          <Text
            style={[styles.helperText, isError && styles.helperError]}
            accessibilityRole={isError ? 'alert' : 'text'}
          >
            {error ?? hint}
          </Text>
        )}
      </View>
    );
  },
);

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  wrapper: {
    gap: space.stackXs,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 56,
    borderWidth: 1.5,
    borderColor: colors.border.default,
    borderRadius: radii.input,
    backgroundColor: colors.surface.default,
    paddingHorizontal: space.insetLg,
  },
  containerFocused: {},
  containerError:   { borderColor: colors.border.error },
  containerDisabled: {
    backgroundColor: colors.surface.disabled,
    borderColor: colors.border.subtle,
  },
  leftIcon: {
    marginRight: space.inlineSm,
  },
  inputArea: {
    flex: 1,
    justifyContent: 'center',
    paddingTop: 18,
    paddingBottom: 4,
    minHeight: 56,
  },
  floatingLabel: {
    position: 'absolute',
    left: 0,
    ...typeScale.caption1,
  },
  input: {
    ...typeScale.body,
    color: colors.text.primary,
    padding: 0,
    margin: 0,
  },
  inputDisabled: {
    color: colors.text.disabled,
  },
  rightElement: {
    marginLeft: space.inlineSm,
  },
  helperText: {
    ...typeScale.caption1,
    color: colors.text.secondary,
    marginTop: space.stackXxs,
    marginLeft: space.insetLg,
  },
  helperError: {
    color: colors.feedback.errorText,
  },
});
