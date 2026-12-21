import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const DEFAULT_ITEMS = [
  { id: '1', name: 'Iced Tall', quantity: 1, price: '$00.00' },
  { id: '2', name: 'Iced Venti', quantity: 1, price: '$00.00' },
  { id: '3', name: 'Iced Grande', quantity: 1, price: '$00.00' },
];

/**
 * Order items list card with optional header/Check Status button and Total row.
 */
export default function OrderItemList({
  items = DEFAULT_ITEMS,
  showHeader = false,
  onPressCheckStatus,
  dropdownVisible = false,
  onSelectPreparationTime,
  onSelectUnavailableItem,
  showTotal = false,
  totalAmount = '$00.00',
}) {
  return (
    <View style={styles.card}>
      {showHeader && (
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Order items</Text>
          <View style={styles.dropdownAnchor}>
            <TouchableOpacity
              style={styles.checkStatusBtn}
              onPress={onPressCheckStatus}
              activeOpacity={0.8}
            >
              <Text style={styles.checkStatusText}>Check Status</Text>
            </TouchableOpacity>

            {dropdownVisible && (
              <View style={styles.dropdownMenu}>
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={onSelectPreparationTime}
                  activeOpacity={0.75}
                >
                  <Text style={styles.dropdownText}>Preparation Time</Text>
                </TouchableOpacity>
                <View style={styles.dropdownDivider} />
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={onSelectUnavailableItem}
                  activeOpacity={0.75}
                >
                  <Text style={styles.dropdownText}>Unavailable Item</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      )}

      {items.map((item, index) => {
        const isLast = index === items.length - 1 && !showTotal;
        return (
          <View
            key={item.id || String(index)}
            style={[styles.itemRow, !isLast && styles.rowDivider]}
          >
            {item.image ? (
              <Image source={item.image} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarInitial}>
                  {item.name?.charAt(0) || 'I'}
                </Text>
              </View>
            )}

            <Text style={styles.itemName}>
              {item.name} x {item.quantity}
            </Text>
            {item.replacementStatus === 'suggested' ? (
              <View style={styles.substituteBadge}>
                <Text style={styles.substituteBadgeText}>
                  Substitute Suggested
                </Text>
              </View>
            ) : item.replacementStatus === 'declined' ? (
              <View style={styles.substituteBadge}>
                <Text style={styles.substituteBadgeText}>Declined</Text>
              </View>
            ) : item.replacementStatus === 'expired' ? (
              <View style={styles.substituteBadge}>
                <Text style={styles.substituteBadgeText}>
                  Session Timed Out
                </Text>
              </View>
            ) : (
              <Text style={styles.itemPrice}>{item.price}</Text>
            )}
          </View>
        );
      })}

      {showTotal && (
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{totalAmount}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
    zIndex: 20,
  },
  dropdownAnchor: {
    position: 'relative',
    zIndex: 20,
  },
  dropdownMenu: {
    position: 'absolute',
    top: 34,
    right: 0,
    width: 155,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 6,
    zIndex: 30,
  },
  dropdownItem: {
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  dropdownDivider: {
    height: 1,
    backgroundColor: '#F0F0F0',
  },
  dropdownText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  substituteBadge: {
    backgroundColor: '#FFF0EE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F7D2CC',
  },
  substituteBadgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#D9534F',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
  },
  checkStatusBtn: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  checkStatusText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 11,
  },
  rowDivider: {
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F5EAE2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarInitial: {
    fontSize: 16,
    fontWeight: '700',
    color: '#B87A56',
  },
  itemName: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111111',
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingBottom: 4,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
  },
});
