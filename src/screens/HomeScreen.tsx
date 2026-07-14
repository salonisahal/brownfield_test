import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeInDown, FadeInUp, useAnimatedStyle, useSharedValue, withRepeat, withTiming } from 'react-native-reanimated';
import { useNavigation } from '@react-navigation/native';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import HeaderBar from '../components/HeaderBar';
import PrimaryButton from '../components/PrimaryButton';
import SectionTitle from '../components/SectionTitle';
import CollaborationCard from '../components/CollaborationCard';
import StatusBadge from '../components/StatusBadge';
import { DrawerParamList } from '../navigation';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';
import { collaborationCards, features } from '../data/mockData';
import FeatureCard from '../components/FeatureCard';
import { SafeAreaView } from 'react-native-safe-area-context';

const floatDistance = -s(2);

export default function HomeScreen() {
  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();
  const float = useSharedValue(0);

  useEffect(() => {
    float.value = withRepeat(withTiming(1, { duration: 2800 }), -1, true);
  }, [float]);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: float.value * floatDistance }],
  }));

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <HeaderBar title="Circle" onMenuPress={() => navigation.openDrawer()} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(500)} style={styles.hero}>
          <StatusBadge label="AI SaaS" />
          <Text style={styles.heroTitle}>A powerful online engagement tool that's intuitive and simple to use.</Text>
          <Text style={styles.heroText}>
            With stellar one-click reports and unmatched support, see how Circle can make a difference in your business.
          </Text>
          <PrimaryButton label="Get Started Free" onPress={() => navigation.navigate('Pricing')} fullWidth />
        </Animated.View>
        <Animated.View entering={FadeInUp.duration(600)} style={styles.glowWrap}>
          <View style={styles.glowBase} pointerEvents="none" />
          <Animated.View style={[styles.floatingCard, floatStyle]}>
            <Text style={styles.floatingTitle}>Realtime Engagement</Text>
            <Text style={styles.floatingValue}>+42% lift</Text>
          </Animated.View>
        </Animated.View>
        <SectionTitle title="Collaboration" subtitle="Premium teamwork experiences" />
        <ScrollView
          horizontal
          directionalLockEnabled
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {collaborationCards.map((item) => (
            <CollaborationCard key={item.id} item={item} />
          ))}
        </ScrollView>
        <SectionTitle title="Core features" subtitle="Everything teams need to scale" />
        <View style={styles.featureGrid}>
          {features.map((item) => (
            <View key={item.id} style={styles.featureItem}>
              <FeatureCard item={item} />
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  content: {
    padding: s(4),
    paddingBottom: s(8),
  },
  hero: {
    backgroundColor: colors.surface,
    borderRadius: s(3),
    padding: s(4),
    marginBottom: s(6),
    ...Platform.select({
      ios: {
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.12,
        shadowRadius: s(3),
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  heroTitle: {
    marginTop: s(3),
    fontSize: 22,
    fontWeight: '700',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    lineHeight: 26,
    fontFamily: 'Inter-Bold',
  },
  heroText: {
    marginTop: s(3),
    marginBottom: s(4),
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 20,
    fontFamily: 'Inter-Medium',
  },
  glowWrap: {
    marginBottom: s(6),
    minHeight: s(22),
    justifyContent: 'center',
  },
  glowBase: {
    position: 'absolute',
    top: s(4),
    left: s(6),
    right: s(6),
    bottom: s(4),
    borderRadius: s(4),
    backgroundColor: colors.primaryLight,
    opacity: 0.6,
  },
  floatingCard: {
    backgroundColor: colors.card,
    borderRadius: s(3),
    padding: s(4),
    alignItems: 'flex-start',
    ...Platform.select({
      ios: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: s(3),
      },
      android: { elevation: 6 },
      default: {},
    }),
  },
  floatingTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    lineHeight: 18,
    fontFamily: 'Inter-SemiBold',
  },
  floatingValue: {
    marginTop: s(2),
    fontSize: 20,
    fontWeight: '700',
    color: colors.primaryDark,
    letterSpacing: -0.5,
    lineHeight: 24,
    fontFamily: 'Inter-Bold',
  },
  horizontalList: {
    paddingBottom: s(2),
    paddingRight: s(2),
  },
  featureGrid: {
    marginTop: s(2),
  },
  featureItem: {
    marginBottom: s(3),
  },
});
