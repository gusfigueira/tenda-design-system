/**
 * Tenda Design System — Bottom Sheet
 * Animated from bottom with backdrop overlay
 * Supports snap points and swipe-to-dismiss
 */

import React, { useCallback, useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Modal,
  PanResponder,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const DISMISS_THRESHOLD = 120;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BottomSheetProps {
  visible:      boolean;
  onDismiss:    () => void;
  title?:       string;
  children:     React.ReactNode;
  showHandle?:  boolean;
  maxHeight?:   number;
  style?:       StyleProp<ViewStyle>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function BottomSheet({
  visible,
  onDismiss,
  title,
  children,
  showHandle = true,
  maxHeight  = SCREEN_HEIGHT * 0.9,
  style,
}: BottomSheetProps) {
  const translateY = useRef(new Animated.Value(SCREEN_HEIGHT)).current;
  const backdropOpacity = useRef(new Animated.Value(0)).current;
  const dragY = useRef(new Animated.Value(0)).current;

  const open = useCallback(() => {
    Animated.parallel([
      Animated.spring(translateY, {
        toValue: 0,
        useNativeDriver: true,
        damping: 28,
        stiffness: 350,
        mass: 0.8,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start();
  }, [translateY, backdropOpacity]);

  const close = useCallback(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: SCREEN_HEIGHT,
        duration: 260,
        useNativeDriver: true,
      }),
      Animated.timing(backdropOpacity, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start(() => onDismiss());
  }, [translateY, backdropOpacity, onDismiss]);

  useEffect(() => {
    if (visible) {
      translateY.setValue(SCREEN_HEIGHT);
      open();
    }
  }, [visible, open, translateY]);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dy }) => dy > 8,
      onPanResponderMove: (_, { dy }) => {
        if (dy > 0) dragY.setValue(dy);
      },
      onPanResponderRelease: (_, { dy, vy }) => {
        if (dy > DISMISS_THRESHOLD || vy > 1.5) {
          close();
        } else {
          Animated.spring(dragY, {
            toValue: 0,
            useNativeDriver: true,
            damping: 20,
            stiffness: 300,
          }).start();
        }
      },
    }),
  ).current;

  if (!visible) return null;

  const combinedTranslate = Animated.add(translateY, dragY);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      statusBarTranslucent
      onRequestClose={close}
    >
      {/* Backdrop */}
      <Animated.View
        style={[styles.backdrop, { opacity: backdropOpacity }]}
        pointerEvents="box-none"
      >
        <Pressable style={StyleSheet.absoluteFillObject} onPress={close} accessibilityLabel="Fechar" />
      </Animated.View>

      {/* Sheet */}
      <Animated.View
        style={[
          styles.sheet,
          { maxHeight, transform: [{ translateY: combinedTranslate }] },
          style,
        ]}
        {...panResponder.panHandlers}
      >
        {/* Drag handle */}
        {showHandle && <View style={styles.handle} />}

        {/* Header */}
        {title && (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>{title}</Text>
          </View>
        )}

        {children}
      </Animated.View>
    </Modal>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.background.overlay,
  },
  sheet: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface.overlay,
    borderTopLeftRadius:  radii.sheet,
    borderTopRightRadius: radii.sheet,
    paddingBottom: space.insetXl,
  },
  handle: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border.default,
    marginTop: space.insetMd,
    marginBottom: space.insetSm,
  },
  header: {
    paddingHorizontal: space.insetLg,
    paddingBottom: space.insetMd,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border.subtle,
  },
  headerTitle: {
    ...typeScale.title3,
    color: colors.text.primary,
    textAlign: 'center',
  },
});
