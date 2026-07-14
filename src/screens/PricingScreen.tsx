import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import SectionTitle from '../components/SectionTitle';
import PricingCard from '../components/PricingCard';
import { pricingPlans } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function PricingScreen() {
  const [selectedPlanId, setSelectedPlanId] = useState(pricingPlans[1]?.id ?? '');

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <FlatList
        data={pricingPlans}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <SectionTitle title="Pricing" subtitle="Plans for every stage" />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <PricingCard
              plan={item}
              selected={item.id === selectedPlanId}
              onSelect={() => setSelectedPlanId(item.id)}
            />
          </View>
        )}
        ListFooterComponent={
          <View style={styles.pagination}>
            {pricingPlans.map((plan) => (
              <View
                key={plan.id}
                style={[styles.dot, plan.id === selectedPlanId && styles.dotActive]}
              />
            ))}
          </View>
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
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
  header: {
    marginBottom: s(2),
  },
  cardWrap: {
    marginBottom: s(3),
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: s(2),
    gap: s(2),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
  },
  dotActive: {
    backgroundColor: colors.primary,
  },
});
