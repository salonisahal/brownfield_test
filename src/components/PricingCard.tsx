import React from 'react';
import { View, Text, StyleSheet, Platform, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { PricingPlan } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface PricingCardProps {
  plan: PricingPlan;
  selected: boolean;
  onSelect: () => void;
}

export default function PricingCard({ plan, selected, onSelect }: PricingCardProps) {
  return (
    <Pressable
      onPress={onSelect}
      android_ripple={{ color: 'rgba(0,0,0,0.08)' }}
      style={({ pressed }) => [
        styles.card,
        plan.highlight && styles.highlight,
        selected && styles.selected,
        pressed && Platform.OS === 'ios' && { opacity: 0.9 },
      ]}
    >
      <Text style={styles.name}>{plan.name}</Text>
      <Text style={styles.price}>{plan.price}</Text>
      <View style={styles.featureList}>
        {plan.features.map((feature) => (
          <View key={feature} style={styles.featureRow}>
            <Ionicons name="checkmark-circle" size={s(5)} color={colors.primary} />
            <Text style={styles.featureText}>{feature}</Text>
          </View>
        ))}
      </View>
      <View style={styles.cta}>
        <Text style={styles.ctaText}>{plan.highlight ? 'Start Professional' : 'Choose Plan'}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: s(4),
    borderRadius: s(3),
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    backgroundColor: colors.card,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: s(2),
      },
      android: { elevation: 3 },
      default: {},
    }),
  },
  highlight: {
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  selected: {
    borderColor: colors.primaryDark,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 20,
    fontFamily: 'Inter-Bold',
  },
  price: {
    marginTop: s(2),
    fontSize: 20,
    fontWeight: '700',
    color: colors.primaryDark,
    letterSpacing: -0.5,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
  },
  featureList: {
    marginTop: s(3),
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: s(2),
  },
  featureText: {
    marginLeft: s(2),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-Medium',
    flex: 1,
  },
  cta: {
    marginTop: s(3),
    paddingVertical: s(2),
    borderRadius: s(2),
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  ctaText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textInverse,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
});
