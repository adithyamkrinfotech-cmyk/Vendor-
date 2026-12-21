import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';

/**
 * Horizontal status filter tabs for OrdersScreen.
 */
export default function OrderStatusTabs({ tabs, activeTab, onSelectTab }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={styles.scroll}
    >
      {tabs.map((tab) => {
        const isActive = tab.key === activeTab;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, isActive ? styles.tabActive : styles.tabInactive]}
            onPress={() => onSelectTab(tab.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.tabText, isActive && styles.tabTextActive]}>
              {tab.label} ({tab.count})
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
    marginBottom: 16,
  },
  container: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 2,
  },
  tab: {
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    borderWidth: 1,
  },
  tabActive: {
    backgroundColor: '#F45B49',
    borderColor: '#F45B49',
  },
  tabInactive: {
    backgroundColor: 'transparent',
    borderColor: '#E5B8B0',
  },
  tabText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  tabTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
