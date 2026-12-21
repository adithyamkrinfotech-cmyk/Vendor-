import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * Customer and delivery address card for New order details.
 */
export default function CustomerDetails({
  customerName = 'Jordan M.',
  deliveryAddress = '418 Elizabeth St. Apt 3B',
}) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.iconCircle}>
          <View style={styles.personHead} />
          <View style={styles.personBody} />
        </View>
        <View style={styles.textCol}>
          <Text style={styles.label}>Customer</Text>
          <Text style={styles.value}>{customerName}</Text>
        </View>
      </View>

      <View style={[styles.row, styles.addressRow]}>
        <View style={styles.iconCircle}>
          <View style={styles.pinOuter}>
            <View style={styles.pinInner} />
          </View>
        </View>
        <View style={styles.textCol}>
          <Text style={styles.label}>Delivery Address</Text>
          <Text style={styles.value}>{deliveryAddress}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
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
  },
  addressRow: {
    marginTop: 14,
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  personHead: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    marginBottom: 2,
  },
  personBody: {
    width: 13,
    height: 6,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderWidth: 1.5,
    borderBottomWidth: 0,
    borderColor: '#FFFFFF',
  },
  pinOuter: {
    width: 13,
    height: 15,
    borderRadius: 7,
    borderWidth: 1.6,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pinInner: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#FFFFFF',
  },
  textCol: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#666666',
    marginBottom: 2,
  },
  value: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#111111',
  },
});
