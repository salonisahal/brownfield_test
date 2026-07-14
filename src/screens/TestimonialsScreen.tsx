import React, { useState } from 'react';
import { View, FlatList, StyleSheet, Platform, useWindowDimensions, Text } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';
import SectionTitle from '../components/SectionTitle';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/mockData';
import { colors } from '../theme/colors';
import { s } from '../theme/spacing';

export default function TestimonialsScreen() {
  const { width } = useWindowDimensions();
  const [activeIndex, setActiveIndex] = useState(0);
  const cardWidth = width - s(8);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <SectionTitle title="Testimonials" subtitle="What leaders say about Circle" />
      </View>
      <View style={styles.tip}>
        <Text style={styles.tipText}>Swipe to explore more stories</Text>
      </View>
      <FlatList
        data={testimonials}
        keyExtractor={(item) => item.id}
        horizontal
        pagingEnabled
        snapToInterval={cardWidth + s(3)}
        decelerationRate="fast"
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.cardWrap, { width: cardWidth }]}
          >
            <TestimonialCard item={item} />
          </View>
        )}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / (cardWidth + s(3)));
          setActiveIndex(index);
        }}
        removeClippedSubviews={Platform.OS === 'android'}
        initialNumToRender={10}
        maxToRenderPerBatch={10}
        windowSize={5}
      />
      <View style={styles.pagination}>
        {testimonials.map((item, index) => (
          <View
            key={item.id}
            style={[styles.dot, index === activeIndex && styles.dotActive]}
          />
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
    ...(Platform.OS === 'web' ? { overflow: 'hidden' as any, maxHeight: '100vh' as any } : {}),
  },
  header: {
    paddingHorizontal: s(4),
    paddingTop: s(4),
    paddingBottom: s(2),
  },
  tip: {
    alignSelf: 'center',
    paddingHorizontal: s(3),
    paddingVertical: s(2),
    borderRadius: s(4),
    backgroundColor: colors.primaryLight,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    marginBottom: s(3),
  },
  tipText: {
    fontSize: s(3),
    lineHeight: s(3) * 1.4,
    fontWeight: '500',
    color: colors.textSecondary,
    letterSpacing: 0.2,
    fontFamily: Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }),
  },
  list: {
    paddingHorizontal: s(4),
    paddingBottom: s(4),
  },
  cardWrap: {
    marginRight: s(3),
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: s(6),
  },
  dot: {
    width: s(2),
    height: s(2),
    borderRadius: s(1),
    backgroundColor: colors.border,
    marginHorizontal: s(1),
  },
  dotActive: {
    width: s(4),
    backgroundColor: colors.primary,
  },
});
