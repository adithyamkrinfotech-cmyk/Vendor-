import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

/**
 * Side-by-side comparison card for Item Unavailable vs Suggested Substitute.
 */
export default function ReplacementRequestCard({
  unavailableItem,
  substituteItem,
}) {
  return (
    <View style={styles.outerCard}>
      <View style={styles.row}>
        {/* Item Unavailable */}
        <View style={[styles.colCard, styles.unavailableCard]}>
          <View style={styles.cardHeader}>
            <View style={styles.redDot}>
              <Text style={styles.dotIcon}>!</Text>
            </View>
            <Text style={styles.unavailableTitle}>Item Unavailable</Text>
          </View>

          {unavailableItem?.image ? (
            <Image source={unavailableItem.image} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>
                {unavailableItem?.name?.charAt(0) || 'I'}
              </Text>
            </View>
          )}

          <Text style={styles.itemName} numberOfLines={1}>
            {unavailableItem?.name || 'Iced Tall'}
          </Text>
          <Text style={styles.itemDesc} numberOfLines={2}>
            {unavailableItem?.description ||
              'few lines describing about the item.'}
          </Text>
          <Text style={styles.price}>{unavailableItem?.price || '$00.00'}</Text>

          <View style={styles.outOfStockBadge}>
            <Text style={styles.outOfStockText}>Out of Stock</Text>
          </View>
        </View>

        {/* Suggested Substitute */}
        <View style={[styles.colCard, styles.substituteCard]}>
          <View style={styles.cardHeader}>
            <View style={styles.greenDot}>
              <Text style={styles.dotIcon}>✓</Text>
            </View>
            <Text style={styles.substituteTitle}>Suggested Substitute</Text>
          </View>

          {substituteItem?.image ? (
            <Image source={substituteItem.image} style={styles.avatar} />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <Text style={styles.avatarInitial}>
                {substituteItem?.name?.charAt(0) || 'I'}
              </Text>
            </View>
          )}

          <Text style={styles.itemName} numberOfLines={1}>
            {substituteItem?.name || 'Iced Americano Tall'}
          </Text>
          <Text style={styles.itemDesc} numberOfLines={2}>
            {substituteItem?.description ||
              'few lines describing about the item.'}
          </Text>
          <Text style={styles.price}>{substituteItem?.price || '$00.00'}</Text>

          <View style={styles.recommendedBadge}>
            <Text style={styles.recommendedText}>Recommended</Text>
          </View>
        </View>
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
  colCard: {
    flex: 1,
    borderRadius: 10,
    padding: 10,
    alignItems: 'center',
  },
  unavailableCard: {
    backgroundColor: '#FDF2F2',
    borderWidth: 1,
    borderColor: '#F8D7DA',
  },
  substituteCard: {
    backgroundColor: '#EFFAF3',
    borderWidth: 1,
    borderColor: '#C8E6C9',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  redDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#D9534F',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  greenDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#2E7D32',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 5,
  },
  dotIcon: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
  },
  unavailableTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#C0392B',
  },
  substituteTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E8449',
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginBottom: 8,
  },
  avatarPlaceholder: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#EBDAD0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  avatarInitial: {
    fontSize: 16,
    fontWeight: '700',
    color: '#8D5B4C',
  },
  itemName: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
    textAlign: 'center',
  },
  itemDesc: {
    fontSize: 10.5,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 6,
  },
  price: {
    fontSize: 13,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 8,
  },
  outOfStockBadge: {
    backgroundColor: '#FADBD8',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  outOfStockText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#C0392B',
  },
  recommendedBadge: {
    backgroundColor: '#C8E6C9',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 8,
  },
  recommendedText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1E8449',
  },
});
