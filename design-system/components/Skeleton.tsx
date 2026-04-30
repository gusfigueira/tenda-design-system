/**
 * Tenda Design System — Skeleton Screen
 * Shimmer animation for content loading states
 */

import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';

const SCREEN_WIDTH = Dimensions.get('window').width;

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SkeletonProps {
  width?:   number | string;
  height?:  number;
  radius?:  number;
  style?:   StyleProp<ViewStyle>;
}

export interface SkeletonCardProps {
  style?: StyleProp<ViewStyle>;
}

// ─── Primitive ────────────────────────────────────────────────────────────────

export function Skeleton({
  width  = '100%',
  height = 16,
  radius = radii.skeleton,
  style,
}: SkeletonProps) {
  const shimmer = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const anim = Animated.loop(
      Animated.sequence([
        Animated.timing(shimmer, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(shimmer, {
          toValue: 0,
          duration: 900,
          useNativeDriver: true,
        }),
      ]),
    );
    anim.start();
    return () => anim.stop();
  }, [shimmer]);

  const opacity = shimmer.interpolate({
    inputRange: [0, 1],
    outputRange: [0.6, 1],
  });

  return (
    <Animated.View
      style={[
        {
          width: width as any,
          height,
          borderRadius: radius,
          backgroundColor: colors.skeleton.base,
          opacity,
        },
        style,
      ]}
    />
  );
}

// ─── Preset: Product Card Skeleton ───────────────────────────────────────────

export function SkeletonProductCard({ style }: SkeletonCardProps) {
  return (
    <View style={[styles.productCard, style]}>
      <Skeleton height={140} radius={radii.image} />
      <View style={styles.cardBody}>
        <Skeleton width="70%" height={14} />
        <Skeleton width="40%" height={12} style={{ marginTop: 6 }} />
        <Skeleton width="30%" height={16} style={{ marginTop: 8 }} />
      </View>
    </View>
  );
}

// ─── Preset: Establishment Card Skeleton ─────────────────────────────────────

export function SkeletonEstablishmentCard({ style }: SkeletonCardProps) {
  return (
    <View style={[styles.establishmentCard, style]}>
      <Skeleton height={120} radius={radii.cardSm} />
      <View style={styles.estBody}>
        <View style={styles.estRow}>
          <Skeleton width={44} height={44} radius={radii.avatar} />
          <View style={styles.estText}>
            <Skeleton width="60%" height={14} />
            <Skeleton width="80%" height={12} style={{ marginTop: 4 }} />
          </View>
        </View>
        <View style={styles.tagsRow}>
          <Skeleton width={64} height={20} radius={radii.badge} />
          <Skeleton width={56} height={20} radius={radii.badge} />
          <Skeleton width={72} height={20} radius={radii.badge} />
        </View>
      </View>
    </View>
  );
}

// ─── Preset: List Item Skeleton ───────────────────────────────────────────────

export function SkeletonListItem({ style }: SkeletonCardProps) {
  return (
    <View style={[styles.listItem, style]}>
      <Skeleton width={48} height={48} radius={radii.image} />
      <View style={styles.listText}>
        <Skeleton width="65%" height={14} />
        <Skeleton width="45%" height={12} style={{ marginTop: 6 }} />
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  productCard: {
    gap: 10,
  },
  cardBody: {
    gap: 4,
  },
  establishmentCard: {},
  estBody: {
    paddingVertical: 10,
    gap: 10,
  },
  estRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  estText: {
    flex: 1,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },
  listText: {
    flex: 1,
  },
});
