import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface StatusBadgeProps {
  label: string;
}

export default function StatusBadge({ label }: StatusBadgeProps) {
  return (
    <View style={styles.badge}>
      <Text style={styles.text}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: s(3),
    paddingVertical: s(1),
    borderRadius: s(3),
    backgroundColor: colors.primaryLight,
  },
  text: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryDark,
    letterSpacing: 1.2,
    lineHeight: 16,
    textTransform: 'uppercase',
    fontFamily: 'Inter-SemiBold',
  },
});
