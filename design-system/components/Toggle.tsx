/**
 * Tenda Design System — Toggle / Switch
 * iOS-native feel with brand color thumb track
 */

import React, { useCallback, useRef } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ToggleProps {
  value:       boolean;
  onValueChange: (value: boolean) => void;
  disabled?:   boolean;
  size?:       'sm' | 'md';
  style?:      StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const SIZE = {
  md: { trackW: 51, trackH: 31, thumbSize: 27, thumbOff: 2, thumbOn: 22 },
  sm: { trackW: 40, trackH: 24, thumbSize: 20, thumbOff: 2, thumbOn: 17 },
} as const;

// ─── Component ────────────────────────────────────────────────────────────────

export function Toggle({
  value,
  onValueChange,
  disabled = false,
  size = 'md',
  style,
  accessibilityLabel = 'Toggle',
}: ToggleProps) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;
  const dim  = SIZE[size];

  const handlePress = useCallback(() => {
    if (disabled) return;
    const next = !value;
    Animated.spring(anim, {
      toValue: next ? 1 : 0,
      useNativeDriver: false,
      damping: 20,
      stiffness: 300,
    }).start();
    onValueChange(next);
  }, [anim, disabled, onValueChange, value]);

  const trackColor = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.border.default, colors.brand.primary],
  });
  const thumbLeft = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [dim.thumbOff, dim.thumbOn],
  });

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked: value, disabled }}
      accessibilityLabel={accessibilityLabel}
      style={[style, disabled && styles.disabled]}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width: dim.trackW,
            height: dim.trackH,
            borderRadius: dim.trackH / 2,
            backgroundColor: trackColor,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              width:  dim.thumbSize,
              height: dim.thumbSize,
              borderRadius: dim.thumbSize / 2,
              left: thumbLeft,
              top: (dim.trackH - dim.thumbSize) / 2,
            },
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  disabled: { opacity: 0.4 },
  track: {
    justifyContent: 'center',
  },
  thumb: {
    position: 'absolute',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
});
