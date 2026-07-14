import React from 'react';
import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

interface HeaderBarProps {
  title: string;
  onMenuPress: () => void;
}

export default function HeaderBar({ title, onMenuPress }: HeaderBarProps) {
  return (
    <View style={styles.container}>
      <Pressable
        onPress={onMenuPress}
        android_ripple={{ color: 'rgba(0,0,0,0.08)', borderless: true }}
        style={({ pressed }) => [styles.menuButton, pressed && Platform.OS === 'ios' && { opacity: 0.7 }]}
        hitSlop={{ top: s(2), bottom: s(2), left: s(2), right: s(2) }}
      >
        <MaterialIcons name="menu" size={s(6)} color={colors.textPrimary} />
      </Pressable>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.spacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: s(14),
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: s(4),
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: s(2),
      },
      android: { elevation: 4 },
      default: {},
    }),
  },
  menuButton: {
    width: s(10),
    height: s(10),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: s(5),
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 22,
    fontFamily: 'Inter-Bold',
  },
  spacer: {
    width: s(10),
  },
});
