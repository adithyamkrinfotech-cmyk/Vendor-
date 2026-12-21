import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DEFAULT_STATS = [
  { id: 'sales', title: 'Sales Today', value: '$00.00', subtitle: '0 Orders' },
  { id: 'prep', title: 'Avg. Prep Time', value: '0 min', subtitle: 'Target 0 Min' },
  { id: 'acceptance', title: 'Acceptance Rate', value: '0%', subtitle: 'Last 0 days' },
  { id: 'rating', title: 'Rating', value: '0.0', subtitle: '0 Ratings' },
];

/**
 * 2x2 grid of restaurant performance summary cards.
 */
export default function OrderSummaryCards({ stats = DEFAULT_STATS }) {
  return (
    <View style={styles.grid}>
      {stats.map((item) => (
        <View key={item.id} style={styles.card}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.value}>{item.value}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  card: {
    width: '48.2%',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0E6DF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  title: {
    fontSize: 13,
    fontWeight: '500',
    color: '#4A4A4A',
    marginBottom: 8,
  },
  value: {
    fontSize: 21,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#666666',
  },
});
