import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HISTORY_ORDERS = [
  { id: '1', number: '#0000', customerName: 'Customer Name', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
  { id: '2', number: '#0000', customerName: 'Customer Name', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
  { id: '3', number: '#0000', customerName: 'Customer Name', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
  { id: '4', number: '#0000', customerName: 'Customer Name', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
  { id: '5', number: '#0000', customerName: 'Customer Name', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
];

const DATE_RANGES = ['Last 30 days', 'Last 7 days', 'Today'];
const STATUS_FILTERS = ['All', 'Preparing', 'Completed', 'Cancelled'];

/**
 * Order History screen with summary cards, Export Excel, search, and filters.
 */
export default function OrderHistoryScreen({ navigation }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [dateIndex, setDateIndex] = useState(0);
  const [statusIndex, setStatusIndex] = useState(1);

  const selectedStatus = STATUS_FILTERS[statusIndex];

  const filteredOrders = useMemo(() => {
    return HISTORY_ORDERS.filter((o) => {
      const matchesStatus =
        selectedStatus === 'All' || o.status === selectedStatus;
      const matchesSearch = o.number
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
  }, [searchQuery, selectedStatus]);

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backBtn}
          >
            <Text style={styles.backArrow}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Order History</Text>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Total Orders</Text>
            <Text style={styles.summaryValue}>00</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Gross Sales</Text>
            <Text style={styles.summaryValue}>$00.00</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryLabel}>Net Payout</Text>
            <Text style={styles.summaryValue}>$00.00</Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.exportBtn}
          onPress={() => {}}
          activeOpacity={0.85}
        >
          <Text style={styles.exportBtnText}>Export Excel</Text>
        </TouchableOpacity>

        <View style={styles.filterRow}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search Order Number"
              placeholderTextColor="#888888"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <TouchableOpacity
            style={styles.filterPill}
            onPress={() => setDateIndex((p) => (p + 1) % DATE_RANGES.length)}
          >
            <Text style={styles.filterText}>{DATE_RANGES[dateIndex]} ⌄</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.filterPill}
            onPress={() =>
              setStatusIndex((p) => (p + 1) % STATUS_FILTERS.length)
            }
          >
            <Text style={styles.filterText}>{selectedStatus} ⌄</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listCard}>
          <FlatList
            data={filteredOrders}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => {
              const isLast = index === filteredOrders.length - 1;
              return (
                <TouchableOpacity
                  style={[styles.orderRow, !isLast && styles.rowDivider]}
                  onPress={() =>
                    navigation?.navigate?.('OrderDetails', {
                      orderId: item.id,
                      order: item,
                    })
                  }
                  activeOpacity={0.75}
                >
                  <View style={styles.iconCircle}>
                    <View style={styles.receiptIcon}>
                      <View style={styles.receiptLine} />
                      <View style={styles.receiptLine} />
                      <View style={[styles.receiptLine, styles.receiptShort]} />
                    </View>
                  </View>

                  <View style={styles.infoCol}>
                    <Text style={styles.orderNumber}>{item.number}</Text>
                    <Text style={styles.customerName}>{item.customerName}</Text>
                    <View style={styles.metaRow}>
                      <Text style={styles.metaText}>{item.time}</Text>
                      <View style={styles.dot} />
                      <Text style={styles.metaText}>{item.itemCount} items</Text>
                    </View>
                  </View>

                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{item.status}</Text>
                  </View>

                  <Text style={styles.amount}>{item.amount}</Text>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 10 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  backBtn: { width: 32, height: 32, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  summaryRow: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  summaryLabel: { fontSize: 11.5, color: '#555555', marginBottom: 6 },
  summaryValue: { fontSize: 18, fontWeight: '700', color: '#111111' },
  exportBtn: {
    alignSelf: 'flex-end',
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  exportBtnText: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '600' },
  filterRow: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5D8CE',
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  searchIcon: { fontSize: 12, marginRight: 6 },
  searchInput: { flex: 1, fontSize: 12, color: '#111111', padding: 0 },
  filterPill: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5D8CE',
    paddingHorizontal: 10,
    justifyContent: 'center',
  },
  filterText: { fontSize: 12, color: '#1A1A1A', fontWeight: '500' },
  listCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
    marginBottom: 16,
  },
  orderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  receiptIcon: {
    width: 15,
    height: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    padding: 2,
    justifyContent: 'space-between',
  },
  receiptLine: { height: 1.5, backgroundColor: '#FFFFFF' },
  receiptShort: { width: '65%' },
  infoCol: { flex: 1 },
  orderNumber: { fontSize: 15, fontWeight: '700', color: '#111111' },
  customerName: { fontSize: 12.5, color: '#333333', marginVertical: 2 },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 11.5, color: '#777777' },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F45B49',
    marginHorizontal: 6,
  },
  statusBadge: {
    backgroundColor: '#FDEBD0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 10,
  },
  statusText: { fontSize: 11.5, fontWeight: '600', color: '#B9770E' },
  amount: { fontSize: 14, fontWeight: '700', color: '#111111' },
});
