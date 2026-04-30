/**
 * Tenda Design System — Tab Bar
 * iOS bottom tab bar with brand-colored active indicator
 */

import React from 'react';
import {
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

export interface TabItem {
  key:         string;
  label:       string;
  icon:        React.ReactNode;
  activeIcon?: React.ReactNode;
  badge?:      number | boolean;
}

export interface TabBarProps {
  tabs:          TabItem[];
  activeTab:     string;
  onTabPress:    (key: string) => void;
  style?:        StyleProp<ViewStyle>;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function TabBar({ tabs, activeTab, onTabPress, style }: TabBarProps) {
  return (
    <View style={[styles.container, style]}>
      {/* Top hairline */}
      <View style={styles.topBorder} />

      <View style={styles.row}>
        {tabs.map((tab) => {
          const isActive = tab.key === activeTab;

          return (
            <Pressable
              key={tab.key}
              onPress={() => onTabPress(tab.key)}
              style={({ pressed }) => [
                styles.tab,
                pressed && styles.tabPressed,
              ]}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={tab.label}
            >
              {/* Icon wrapper with optional badge */}
              <View style={styles.iconWrapper}>
                {isActive ? (tab.activeIcon ?? tab.icon) : tab.icon}

                {tab.badge !== undefined && tab.badge !== false && (
                  <View style={styles.badge}>
                    {typeof tab.badge === 'number' && tab.badge > 0 && (
                      <Text style={styles.badgeText}>
                        {tab.badge > 99 ? '99+' : tab.badge}
                      </Text>
                    )}
                  </View>
                )}
              </View>

              <Text
                style={[
                  styles.label,
                  isActive && styles.labelActive,
                ]}
                numberOfLines={1}
              >
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.primary,
    paddingBottom: space.insetLg, // safe area consumed here — wrap with SafeAreaView
  },
  topBorder: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border.subtle,
  },
  row: {
    flexDirection: 'row',
    paddingTop: space.insetSm,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.stackXxs,
    minHeight: 44,
  },
  tabPressed: {
    opacity: 0.6,
  },
  iconWrapper: {
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -6,
    minWidth: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.brand.primary,
    borderWidth: 1.5,
    borderColor: colors.background.primary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  badgeText: {
    ...typeScale.caption2,
    color: colors.text.inverse,
    lineHeight: 12,
  },
  label: {
    ...typeScale.caption2Medium,
    color: colors.text.tertiary,
  },
  labelActive: {
    color: colors.brand.primary,
  },
});
