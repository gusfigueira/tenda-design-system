/**
 * Tenda Design System — Empty State
 * Flexible empty/error state with illustration area, title, body, and CTA
 */

import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { Button } from './Button';
import { colors } from '../tokens/colors';
import { space } from '../tokens/spacing';
import { typeScale } from '../tokens/typography';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface EmptyStateAction {
  label:   string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
}

export interface EmptyStateProps {
  illustration?: React.ReactNode;
  emoji?:        string;
  title:         string;
  description?:  string;
  primaryAction?:   EmptyStateAction;
  secondaryAction?: EmptyStateAction;
  size?:         'full' | 'inline';
  style?:        StyleProp<ViewStyle>;
}

// ─── Presets ──────────────────────────────────────────────────────────────────

export const emptyStatePresets = {
  cart: {
    emoji: '🛒',
    title: 'Seu carrinho está vazio',
    description: 'Adicione produtos e volte aqui para finalizar seu pedido.',
  },
  search: {
    emoji: '🔍',
    title: 'Nenhum resultado encontrado',
    description: 'Tente usar outras palavras ou verificar a ortografia.',
  },
  orders: {
    emoji: '📦',
    title: 'Nenhum pedido ainda',
    description: 'Seus pedidos aparecerão aqui assim que você realizar uma compra.',
  },
  favorites: {
    emoji: '❤️',
    title: 'Sem favoritos',
    description: 'Salve seus estabelecimentos favoritos para acessá-los rapidamente.',
  },
  error: {
    emoji: '😕',
    title: 'Algo deu errado',
    description: 'Não conseguimos carregar as informações. Tente novamente.',
  },
  offline: {
    emoji: '📡',
    title: 'Sem conexão',
    description: 'Verifique sua internet e tente novamente.',
  },
} satisfies Record<string, Omit<EmptyStateProps, 'primaryAction' | 'secondaryAction'>>;

// ─── Component ────────────────────────────────────────────────────────────────

export function EmptyState({
  illustration,
  emoji,
  title,
  description,
  primaryAction,
  secondaryAction,
  size  = 'full',
  style,
}: EmptyStateProps) {
  return (
    <View
      style={[
        styles.container,
        size === 'full' && styles.containerFull,
        style,
      ]}
      accessibilityRole="none"
    >
      {/* Illustration area */}
      {(illustration || emoji) && (
        <View style={styles.illustrationArea}>
          {illustration ?? (
            <Text style={[
              styles.emoji,
              size === 'inline' && styles.emojiSmall,
            ]}>
              {emoji}
            </Text>
          )}
        </View>
      )}

      {/* Text */}
      <View style={styles.textArea}>
        <Text
          style={[styles.title, size === 'inline' && styles.titleSmall]}
          accessibilityRole="header"
        >
          {title}
        </Text>

        {description && (
          <Text style={styles.description}>{description}</Text>
        )}
      </View>

      {/* Actions */}
      {(primaryAction || secondaryAction) && (
        <View style={styles.actions}>
          {primaryAction && (
            <Button
              label={primaryAction.label}
              onPress={primaryAction.primaryAction?.onPress ?? primaryAction.onPress}
              variant={primaryAction.variant ?? 'primary'}
              size="md"
              fullWidth
            />
          )}
          {secondaryAction && (
            <Button
              label={secondaryAction.label}
              onPress={secondaryAction.onPress}
              variant={secondaryAction.variant ?? 'ghost'}
              size="md"
              fullWidth
            />
          )}
        </View>
      )}
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingHorizontal: space.insetXl,
    gap: space.stackMd,
  },
  containerFull: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: space.inset2xl,
  },
  illustrationArea: {
    marginBottom: space.stackSm,
  },
  emoji: {
    fontSize: 64,
    lineHeight: 72,
    textAlign: 'center',
  },
  emojiSmall: {
    fontSize: 40,
    lineHeight: 48,
  },
  textArea: {
    alignItems: 'center',
    gap: space.stackXs,
  },
  title: {
    ...typeScale.title3,
    color: colors.text.primary,
    textAlign: 'center',
  },
  titleSmall: {
    ...typeScale.headline,
  },
  description: {
    ...typeScale.body,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: space.stackSm,
    marginTop: space.stackMd,
  },
});
