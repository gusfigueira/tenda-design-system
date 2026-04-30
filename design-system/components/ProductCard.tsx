/**
 * Tenda Design System — Product Card
 * iFood-style vertical card with image, name, price, add-to-cart CTA
 */

import React, { useCallback, useRef } from 'react';
import {
  Animated,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ImageSourcePropType,
  type ViewStyle,
} from 'react-native';
import { Badge } from './Badge';
import { colors } from '../tokens/colors';
import { radii } from '../tokens/radius';
import { shadows } from '../tokens/shadows';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ProductCardProps {
  name:          string;
  price:         number;
  originalPrice?: number;
  image?:        ImageSourcePropType;
  description?:  string;
  unit?:         string;
  badge?:        string;
  badgeVariant?: 'brand' | 'success' | 'warning' | 'error';
  outOfStock?:   boolean;
  onPress?:      () => void;
  onAddToCart?:  () => void;
  style?:        StyleProp<ViewStyle>;
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// ─── Component ────────────────────────────────────────────────────────────────

export function ProductCard({
  name,
  price,
  originalPrice,
  image,
  description,
  unit,
  badge,
  badgeVariant = 'brand',
  outOfStock   = false,
  onPress,
  onAddToCart,
  style,
}: ProductCardProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = useCallback(() => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true, damping: 20, stiffness: 300 }).start();
  }, [scaleAnim]);

  const handlePressOut = useCallback(() => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true, damping: 20, stiffness: 300 }).start();
  }, [scaleAnim]);

  const hasDiscount = originalPrice !== undefined && originalPrice > price;

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, style]}>
      <Pressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={onPress}
        disabled={outOfStock}
        accessibilityRole="button"
        accessibilityLabel={`${name}, ${formatCurrency(price)}`}
        accessibilityState={{ disabled: outOfStock }}
        style={[styles.card, shadows.sm, outOfStock && styles.cardDisabled]}
      >
        {/* Product image */}
        <View style={styles.imageContainer}>
          {image ? (
            <Image
              source={image}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.imagePlaceholderIcon}>🛒</Text>
            </View>
          )}

          {/* Badge overlay */}
          {badge && (
            <View style={styles.badgeContainer}>
              <Badge label={badge} variant={badgeVariant} size="sm" />
            </View>
          )}

          {/* Out of stock overlay */}
          {outOfStock && (
            <View style={styles.outOfStockOverlay}>
              <Text style={styles.outOfStockText}>Indisponível</Text>
            </View>
          )}
        </View>

        {/* Card body */}
        <View style={styles.body}>
          <Text style={styles.name} numberOfLines={2}>{name}</Text>

          {description && (
            <Text style={styles.description} numberOfLines={2}>{description}</Text>
          )}

          <View style={styles.footer}>
            {/* Pricing */}
            <View style={styles.priceBlock}>
              {hasDiscount && (
                <Text style={styles.originalPrice}>{formatCurrency(originalPrice!)}</Text>
              )}
              <View style={styles.priceRow}>
                <Text style={[styles.price, outOfStock && styles.priceDisabled]}>
                  {formatCurrency(price)}
                </Text>
                {unit && (
                  <Text style={styles.unit}>/{unit}</Text>
                )}
              </View>
            </View>

            {/* Add button */}
            {onAddToCart && !outOfStock && (
              <Pressable
                onPress={(e) => {
                  e.stopPropagation?.();
                  onAddToCart();
                }}
                style={({ pressed }) => [
                  styles.addBtn,
                  pressed && styles.addBtnPressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel={`Adicionar ${name} ao carrinho`}
                hitSlop={4}
              >
                <Text style={styles.addBtnIcon}>+</Text>
              </Pressable>
            )}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.default,
    borderRadius: radii.card,
    overflow: 'hidden',
    width: 160,
  },
  cardDisabled: {
    opacity: 0.7,
  },
  imageContainer: {
    width: '100%',
    height: 140,
    position: 'relative',
    backgroundColor: colors.background.secondary,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagePlaceholderIcon: {
    fontSize: 40,
  },
  badgeContainer: {
    position: 'absolute',
    top: space.insetSm,
    left: space.insetSm,
  },
  outOfStockOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(255,255,255,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outOfStockText: {
    ...typeScale.footnoteSemibold,
    color: colors.text.secondary,
  },
  body: {
    padding: space.insetMd,
    gap: 4,
  },
  name: {
    ...typeScale.subheadlineSemibold,
    color: colors.text.primary,
  },
  description: {
    ...typeScale.caption1,
    color: colors.text.secondary,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: space.stackXs,
  },
  priceBlock: {
    gap: 1,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 2,
  },
  price: {
    ...typeScale.calloutSemibold,
    color: colors.text.primary,
  },
  priceDisabled: {
    color: colors.text.tertiary,
  },
  originalPrice: {
    ...typeScale.caption1,
    color: colors.text.tertiary,
    textDecorationLine: 'line-through',
  },
  unit: {
    ...typeScale.caption1,
    color: colors.text.tertiary,
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnPressed: {
    backgroundColor: colors.brand.primaryPressed,
  },
  addBtnIcon: {
    color: colors.text.inverse,
    fontSize: 20,
    lineHeight: 24,
    fontWeight: '400',
    marginTop: -1,
  },
});
