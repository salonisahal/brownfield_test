import React from 'react';
import { View, FlatList, StyleSheet, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import SectionTitle from '../components/SectionTitle';
import FeatureCard from '../components/FeatureCard';
import { features } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function FeaturesScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <FlatList
        data={features}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <SectionTitle title="Features" subtitle="Analytics, community, and automation" />
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.cardWrap}>
            <FeatureCard item={item} />
          </View>
        )}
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
});
