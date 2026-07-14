import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Feature } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface FeatureCardProps {
  item: Feature;
}

const iconMap: Record<Feature['icon'], keyof typeof MaterialIcons.glyphMap> = {
  analytics: 'insights',
  groups: 'groups',
  automation: 'auto-fix-high',
};

export default function FeatureCard({ item }: FeatureCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconWrap}>
        <MaterialIcons name={iconMap[item.icon]} size={s(6)} color={colors.primary} />
      </View>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: s(4),
    borderRadius: s(3),
    backgroundColor: colors.card,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: s(2),
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  iconWrap: {
    width: s(12),
    height: s(12),
    borderRadius: s(6),
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: s(3),
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 20,
    fontFamily: 'Inter-Bold',
  },
  description: {
    marginTop: s(2),
    fontSize: 13,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-Medium',
  },
});
