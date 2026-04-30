/**
 * Tenda Design System — Establishment Card
 * iFood-style restaurant/store card with hero image, logo, rating, tags
 */

import React from 'react';
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Badge } from './Badge';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { shadows } from '../tokens/shadows';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface EstablishmentCardProps {
  name:          string;
  heroImage?:    ImageSourcePropType;
  logoImage?:    ImageSourcePropType;
  rating?:       number;
  reviewCount?:  number;
  deliveryTime?: string;
  deliveryFee?:  string | number;
  distance?:     string;
  tags?:         string[];
  isOpen?:       boolean;
  promoted?:     boolean;
  onPress?:      () => void;
  style?:        StyleProp<ViewStyle>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function EstablishmentCard({
  name,
  heroImage,
  logoImage,
  rating,
  reviewCount,
  deliveryTime,
  deliveryFee,
  distance,
  tags = [],
  isOpen     = true,
  promoted   = false,
  onPress,
  style,
}: EstablishmentCardProps) {
  const feeLabel = typeof deliveryFee === 'number'
    ? deliveryFee === 0 ? 'Grátis' : deliveryFee.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    : deliveryFee;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        shadows.sm,
        pressed && styles.cardPressed,
        style,
      ]}
      accessibilityRole="button"
      accessibilityLabel={name}
      accessibilityState={{ disabled: !isOpen }}
    >
      {/* Hero image */}
      <View style={styles.heroContainer}>
        {heroImage ? (
          <Image source={heroImage} style={styles.heroImage} resizeMode="cover" />
        ) : (
          <View style={styles.heroPlaceholder} />
        )}

        {/* Promoted badge */}
        {promoted && (
          <View style={styles.promotedBadge}>
            <Badge label="Patrocinado" variant="brand" size="sm" />
          </View>
        )}

        {/* Closed overlay */}
        {!isOpen && (
          <View style={styles.closedOverlay}>
            <Text style={styles.closedText}>Fechado</Text>
          </View>
        )}
      </View>

      {/* Body */}
      <View style={styles.body}>
        {/* Logo + Name row */}
        <View style={styles.headerRow}>
          {logoImage && (
            <Image
              source={logoImage}
              style={styles.logo}
              resizeMode="cover"
            />
          )}
          <View style={styles.nameBlock}>
            <Text style={styles.name} numberOfLines={1}>{name}</Text>

            {/* Rating */}
            {rating !== undefined && (
              <View style={styles.ratingRow}>
                <Text style={styles.star}>★</Text>
                <Text style={styles.ratingText}>
                  {rating.toFixed(1)}
                </Text>
                {reviewCount !== undefined && (
                  <Text style={styles.reviewCount}>({reviewCount.toLocaleString('pt-BR')})</Text>
                )}
              </View>
            )}
          </View>
        </View>

        {/* Meta row */}
        <View style={styles.metaRow}>
          {deliveryTime && (
            <Text style={styles.metaText}>⏱ {deliveryTime}</Text>
          )}
          {feeLabel && (
            <Text style={[
              styles.metaText,
              feeLabel === 'Grátis' && styles.freeDelivery,
            ]}>
              🛵 {feeLabel}
            </Text>
          )}
          {distance && (
            <Text style={styles.metaText}>📍 {distance}</Text>
          )}
        </View>

        {/* Tags */}
        {tags.length > 0 && (
          <View style={styles.tagsRow}>
            {tags.slice(0, 3).map((tag) => (
              <Badge key={tag} label={tag} variant="neutral" size="sm" />
            ))}
          </View>
        )}
      </View>
    </Pressable>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.default,
    borderRadius: radii.card,
    overflow: 'hidden',
  },
  cardPressed: {
    opacity: 0.92,
  },
  heroContainer: {
    height: 140,
    backgroundColor: colors.background.secondary,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroPlaceholder: {
    flex: 1,
    backgroundColor: colors.background.tertiary,
  },
  promotedBadge: {
    position: 'absolute',
    top: space.insetSm,
    left: space.insetSm,
  },
  closedOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closedText: {
    ...typeScale.headline,
    color: colors.text.inverse,
  },
  body: {
    padding: space.insetMd,
    gap: space.stackSm,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.inlineSm,
  },
  logo: {
    width: 44,
    height: 44,
    borderRadius: radii.sm,
    backgroundColor: colors.background.secondary,
  },
  nameBlock: {
    flex: 1,
    gap: 2,
  },
  name: {
    ...typeScale.headline,
    color: colors.text.primary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  star: {
    color: '#F59E0B',
    fontSize: 12,
  },
  ratingText: {
    ...typeScale.footnoteSemibold,
    color: colors.text.primary,
  },
  reviewCount: {
    ...typeScale.footnote,
    color: colors.text.tertiary,
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.inlineMd,
  },
  metaText: {
    ...typeScale.footnote,
    color: colors.text.secondary,
  },
  freeDelivery: {
    color: colors.feedback.successText,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.inlineSm,
  },
});
