import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Testimonial } from '../types';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface TestimonialCardProps {
  item: Testimonial;
}

export default function TestimonialCard({ item }: TestimonialCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={s(5)} color={colors.textInverse} />
        </View>
        <View style={styles.meta}>
          <Text style={styles.name}>{item.name}</Text>
          <Text style={styles.company}>{item.company}</Text>
        </View>
      </View>
      <Text style={styles.quote}>{item.quote}</Text>
      <View style={styles.stars}>
        {Array.from({ length: 5 }).map((_, index) => (
          <Ionicons
            key={`star-${item.id}-${index}`}
            name={index < item.rating ? 'star' : 'star-outline'}
            size={s(4)}
            color={colors.accent}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: s(70),
    padding: s(4),
    borderRadius: s(3),
    backgroundColor: colors.card,
    marginRight: s(3),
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: s(3),
  },
  avatar: {
    width: s(10),
    height: s(10),
    borderRadius: s(5),
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  meta: {
    marginLeft: s(3),
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-Bold',
  },
  company: {
    marginTop: s(1),
    fontSize: 12,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 16,
    fontFamily: 'Inter-Medium',
  },
  quote: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 20,
    fontFamily: 'Inter-Medium',
    marginBottom: s(3),
  },
  stars: {
    flexDirection: 'row',
  },
});
