import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

/**
 * Top greeting header with restaurant logo badge.
 */
export default function DashboardHeader({
  vendorName = 'Vendor name',
  subtitle = "Here is what's happening with your restaurant today.",
}) {
  return (
    <View style={styles.container}>
      <View style={styles.textContainer}>
        <Text style={styles.greeting}>Good Morning, {vendorName}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={styles.logoBadge}>
        <Text style={styles.logoText}>BK</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  textContainer: {
    flex: 1,
    paddingRight: 12,
  },
  greeting: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13.5,
    color: '#666666',
    lineHeight: 19,
  },
  logoBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#1E5AA8',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
  },
  logoText: {
    fontSize: 13,
    fontWeight: '800',
    color: '#D62300',
  },
});
