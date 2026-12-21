import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * Preparation time and optional Rider assigned card for Accepted/Preparing orders.
 */
export default function RiderDetails({
  prepTime = '15 min',
  showRider = false,
  riderName = 'Rider Name',
  vehicleType = 'Vehicle Type',
  vehicleNumber = 'Vehicle Number',
}) {
  return (
    <View style={styles.outerCard}>
      <View style={styles.row}>
        <View style={[styles.innerBox, showRider && styles.innerBoxHalf]}>
          <View style={styles.timerCircle}>
            <View style={styles.timerRing} />
          </View>
          <View style={styles.boxTextCol}>
            <Text style={styles.boxLabel}>Current Preparation Time</Text>
            <Text style={styles.boxValue}>{prepTime}</Text>
            <Text style={styles.boxSub}>Estimated for all items</Text>
          </View>
        </View>

        {showRider && (
          <View style={[styles.innerBox, styles.innerBoxHalf]}>
            <View style={styles.boxTextCol}>
              <Text style={styles.boxLabel}>Rider assigned</Text>
              <Text style={styles.boxValue}>{riderName}</Text>
              <Text style={styles.boxSub}>
                {vehicleType} • {vehicleNumber}
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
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
    gap: 10,
  },
  innerBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F3',
    borderWidth: 1,
    borderColor: '#F2B8B0',
    borderRadius: 10,
    padding: 12,
  },
  innerBoxHalf: {
    paddingHorizontal: 10,
  },
  timerCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  timerRing: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.8,
    borderColor: '#FFFFFF',
  },
  boxTextCol: {
    flex: 1,
  },
  boxLabel: {
    fontSize: 11.5,
    color: '#D9534F',
    marginBottom: 3,
  },
  boxValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#F45B49',
    marginBottom: 2,
  },
  boxSub: {
    fontSize: 10.5,
    color: '#D9534F',
  },
});
