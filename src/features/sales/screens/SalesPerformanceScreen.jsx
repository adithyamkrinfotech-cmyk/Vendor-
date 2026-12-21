import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SUMMARY_CARDS = [
  { id: 'rev', title: 'Total Revenue', value: '$00.00', sub: '0 Orders' },
  { id: 'orders', title: 'Total Orders', value: '0', sub: 'Target 0 Min' },
  { id: 'prep', title: 'Avg. Prep Time', value: '0 min', sub: 'Target 0 Min' },
  { id: 'rating', title: 'Customer Rating', value: '0.0', sub: 'Target 0 Min' },
];

const PERIODS = ['Today', 'Past Week', 'Past Month'];

const CHART_DATA = {
  Today: [
    { label: 'Mon', value: '$0.00', height: 42 },
    { label: 'Tue', value: '$0.00', height: 55 },
    { label: 'Wed', value: '$0.00', height: 80 },
    { label: 'Thu', value: '$0.00', height: 38 },
    { label: 'Fri', value: '$0.00', height: 110 },
    { label: 'Sat', value: '$0.00', height: 64 },
    { label: 'Sun', value: '$0.00', height: 74 },
  ],
  'Past Week': [
    { label: 'Mon', value: '$0.00', height: 58 },
    { label: 'Tue', value: '$0.00', height: 72 },
    { label: 'Wed', value: '$0.00', height: 105 },
    { label: 'Thu', value: '$0.00', height: 46 },
    { label: 'Fri', value: '$0.00', height: 145 },
    { label: 'Sat', value: '$0.00', height: 82 },
    { label: 'Sun', value: '$0.00', height: 92 },
  ],
  'Past Month': [
    { label: 'Mon', value: '$0.00', height: 90 },
    { label: 'Tue', value: '$0.00', height: 100 },
    { label: 'Wed', value: '$0.00', height: 120 },
    { label: 'Thu', value: '$0.00', height: 75 },
    { label: 'Fri', value: '$0.00', height: 140 },
    { label: 'Sat', value: '$0.00', height: 110 },
    { label: 'Sun', value: '$0.00', height: 95 },
  ],
};

const TOP_ITEMS = [
  { id: '1', rank: 1, name: 'Item Name', sold: '0 sold', revenue: '$00.00' },
  { id: '2', rank: 2, name: 'Item Name', sold: '0 sold', revenue: '$00.00' },
  { id: '3', rank: 3, name: 'Item Name', sold: '0 sold', revenue: '$00.00' },
  { id: '4', rank: 4, name: 'Item Name', sold: '0 sold', revenue: '$00.00' },
];

/**
 * Sales and Performance screen with summary cards, Daily Sales bar chart, and Top Items.
 */
export default function SalesPerformanceScreen({ navigation }) {
  const [selectedPeriod, setSelectedPeriod] = useState('Past Week');
  const bars = CHART_DATA[selectedPeriod] || CHART_DATA['Past Week'];

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Sales and Performance</Text>
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('NotificationSettings')}
            activeOpacity={0.7}
            style={styles.bellButton}
          >
            <View style={styles.bellBody} />
            <View style={styles.bellClapper} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.summaryRow}
          style={styles.summaryScroll}
        >
          {SUMMARY_CARDS.map((card) => (
            <View key={card.id} style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>{card.title}</Text>
              <Text style={styles.summaryValue}>{card.value}</Text>
              <Text style={styles.summarySub}>{card.sub}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <Text style={styles.chartTitle}>Daily Sales</Text>
            <View style={styles.periodRow}>
              {PERIODS.map((period) => {
                const isActive = period === selectedPeriod;
                return (
                  <TouchableOpacity
                    key={period}
                    style={[
                      styles.periodPill,
                      isActive ? styles.periodActive : styles.periodInactive,
                    ]}
                    onPress={() => setSelectedPeriod(period)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.periodText,
                        isActive && styles.periodTextActive,
                      ]}
                    >
                      {period}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <View style={styles.barsContainer}>
            {bars.map((bar) => (
              <View key={bar.label} style={styles.barCol}>
                <Text style={styles.barValue}>{bar.value}</Text>
                <View style={[styles.bar, { height: bar.height }]} />
                <Text style={styles.barLabel}>{bar.label}</Text>
              </View>
            ))}
          </View>
        </View>

        <Text style={styles.sectionTitle}>Top Items</Text>
        <View style={styles.topItemsCard}>
          {TOP_ITEMS.map((item, index) => {
            const isLast = index === TOP_ITEMS.length - 1;
            return (
              <View
                key={item.id}
                style={[styles.topItemRow, !isLast && styles.rowDivider]}
              >
                <Text style={styles.rankText}>{item.rank}.</Text>
                <Text style={styles.topItemName}>{item.name}</Text>
                <Text style={styles.soldText}>{item.sold}</Text>
                <Text style={styles.revenueText}>{item.revenue}</Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 100 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  bellButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBody: {
    width: 16,
    height: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1.8,
    borderColor: '#1A1A1A',
    borderBottomWidth: 2.5,
  },
  bellClapper: {
    width: 5,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: '#1A1A1A',
    marginTop: 1,
  },
  summaryScroll: { flexGrow: 0, marginBottom: 16 },
  summaryRow: { flexDirection: 'row', gap: 10 },
  summaryCard: {
    width: 120,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  summaryTitle: { fontSize: 12, color: '#4A4A4A', marginBottom: 6 },
  summaryValue: {
    fontSize: 19,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  summarySub: { fontSize: 11, color: '#666666' },
  chartCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  chartTitle: { fontSize: 17, fontWeight: '700', color: '#111111' },
  periodRow: { flexDirection: 'row', gap: 6 },
  periodPill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 6,
    borderWidth: 1,
  },
  periodActive: { backgroundColor: '#F45B49', borderColor: '#F45B49' },
  periodInactive: { backgroundColor: '#FFFFFF', borderColor: '#E5B8B0' },
  periodText: { fontSize: 11, color: '#1A1A1A', fontWeight: '500' },
  periodTextActive: { color: '#FFFFFF', fontWeight: '600' },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 180,
    paddingTop: 16,
  },
  barCol: { alignItems: 'center', flex: 1 },
  barValue: { fontSize: 10, color: '#333333', marginBottom: 6 },
  bar: {
    width: 28,
    backgroundColor: '#F45B49',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  barLabel: { fontSize: 11.5, color: '#777777', marginTop: 8 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
  },
  topItemsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  topItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  rankText: { fontSize: 14, color: '#666666', width: 22 },
  topItemName: {
    flex: 1,
    fontSize: 14.5,
    fontWeight: '600',
    color: '#111111',
  },
  soldText: { fontSize: 13, color: '#666666', marginRight: 14 },
  revenueText: { fontSize: 14.5, fontWeight: '700', color: '#111111' },
});
