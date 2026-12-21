import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const STATUS_STYLES = {
  Preparing: { bg: '#FDEBD0', text: '#B9770E' },
  New: { bg: '#FADBD8', text: '#C0392B' },
  Accepted: { bg: '#E8EAF6', text: '#3F51B5' },
  Ready: { bg: '#D5F5E3', text: '#1E8449' },
};

/**
 * Reusable dashboard order list section (Active Orders / All Orders).
 */
export default function ActiveOrders({
  title = 'Active Orders',
  orders = [],
  onPressViewAll,
  onPressOrder,
}) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={onPressViewAll} activeOpacity={0.7}>
          <Text style={styles.viewAll}>View all</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        {orders.map((order, index) => {
          const badge = STATUS_STYLES[order.status] || STATUS_STYLES.Preparing;
          const isLast = index === orders.length - 1;

          return (
            <TouchableOpacity
              key={`${order.id}-${index}`}
              style={[styles.row, !isLast && styles.rowDivider]}
              onPress={() => onPressOrder?.(order)}
              activeOpacity={0.75}
            >
              <View style={styles.iconCircle}>
                <View style={styles.receiptIcon}>
                  <View style={styles.receiptLine} />
                  <View style={styles.receiptLine} />
                  <View style={[styles.receiptLine, styles.receiptLineShort]} />
                </View>
              </View>

              <View style={styles.orderInfo}>
                <Text style={styles.orderNumber}>{order.number}</Text>
                <View style={styles.metaRow}>
                  <Text style={styles.metaText}>{order.time}</Text>
                  <View style={styles.dot} />
                  <Text style={styles.metaText}>{order.itemCount} items</Text>
                </View>
              </View>

              <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
                <Text style={[styles.statusText, { color: badge.text }]}>
                  {order.status}
                </Text>
              </View>

              <Text style={styles.amount}>{order.amount}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 10,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  viewAll: {
    fontSize: 14,
    fontWeight: '500',
    color: '#F45B49',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  receiptIcon: {
    width: 16,
    height: 18,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    padding: 2.5,
    justifyContent: 'space-between',
  },
  receiptLine: {
    height: 1.5,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  receiptLineShort: {
    width: '65%',
  },
  orderInfo: {
    flex: 1,
  },
  orderNumber: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 3,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 12.5,
    color: '#777777',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F45B49',
    marginHorizontal: 6,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginRight: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  amount: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111111',
  },
});
