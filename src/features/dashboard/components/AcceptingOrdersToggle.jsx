import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Toggle for accepting orders with optional pause duration pill when OFF.
 */
export default function AcceptingOrdersToggle({
  isAccepting,
  onToggle,
  pauseDuration = '15 min',
  onPressPauseDuration,
}) {
  return (
    <View style={styles.wrapper}>
      <View style={styles.row}>
        <Text style={[styles.label, isAccepting && styles.labelActive]}>
          Accepting Orders
        </Text>
        <Switch
          value={isAccepting}
          onValueChange={onToggle}
          trackColor={{ false: '#B8B8B8', true: '#1E8449' }}
          thumbColor="#FFFFFF"
          ios_backgroundColor="#B8B8B8"
        />
      </View>

      {!isAccepting && (
        <View style={styles.pauseRow}>
          <Text style={styles.pauseLabel}>Pause for:</Text>
          <TouchableOpacity
            style={styles.pausePill}
            onPress={onPressPauseDuration}
            activeOpacity={0.8}
          >
            <Text style={styles.pausePillText}>{pauseDuration}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  labelActive: {
    color: '#F45B49',
  },
  pauseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  pauseLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  pausePill: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
  },
  pausePillText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
});
