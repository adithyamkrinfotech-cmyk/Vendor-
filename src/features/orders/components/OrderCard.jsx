import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

/**
 * Order card supporting New, Accepted, Preparing, and Ready states.
 */
export default function OrderCard({
  order,
  activeTab,
  onPressDetails,
  onDecline,
  onAccept,
  onMarkPrepared,
  onMarkReady,
  onOrderComplete,
}) {
  const renderRightStatus = () => {
    if (activeTab === 'new') {
      return <Text style={styles.rightValue}>{order.amount}</Text>;
    }
    if (activeTab === 'accepted') {
      return <Text style={styles.rightValue}>In queue</Text>;
    }
    if (activeTab === 'preparing') {
      return <Text style={styles.rightValue}>Ready in 10 min</Text>;
    }
    return <Text style={styles.rightValue}>Waiting for rider</Text>;
  };

  const renderActions = () => {
    if (activeTab === 'new') {
      return (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.declineButton}
            onPress={() => onDecline?.(order)}
            activeOpacity={0.8}
          >
            <Text style={styles.declineText}>Decline</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => onAccept?.(order)}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Accept</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (activeTab === 'accepted') {
      return (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => onMarkPrepared?.(order)}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Mark as Prepared</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (activeTab === 'preparing') {
      return (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => onMarkReady?.(order)}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Mark as Ready</Text>
          </TouchableOpacity>
        </View>
      );
    }

    if (activeTab === 'ready') {
      return (
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.primaryButton}
            onPress={() => onOrderComplete?.(order)}
            activeOpacity={0.8}
          >
            <Text style={styles.primaryButtonText}>Order Complete</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return null;
  };

  const actions = renderActions();

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.iconCircle}>
          <View style={styles.receiptIcon}>
            <View style={styles.receiptLine} />
            <View style={styles.receiptLine} />
            <View style={[styles.receiptLine, styles.receiptLineShort]} />
          </View>
        </View>

        <View style={styles.infoColumn}>
          <View style={styles.titleRow}>
            <Text style={styles.orderNumber}>{order.number}</Text>
            {renderRightStatus()}
          </View>

          <View style={styles.metaRow}>
            <Text style={styles.metaText}>{order.time}</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>{order.itemCount} items</Text>
          </View>

          <TouchableOpacity
            onPress={() => onPressDetails?.(order)}
            activeOpacity={0.7}
            style={styles.detailsLink}
          >
            <Text style={styles.detailsText}>See full details</Text>
          </TouchableOpacity>
        </View>
      </View>

      {actions && (
        <>
          <View style={styles.divider} />
          {actions}
        </>
      )}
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
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  receiptIcon: {
    width: 17,
    height: 19,
    borderWidth: 1.6,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    padding: 2.5,
    justifyContent: 'space-between',
  },
  receiptLine: {
    height: 1.6,
    backgroundColor: '#FFFFFF',
    borderRadius: 1,
  },
  receiptLineShort: {
    width: '65%',
  },
  infoColumn: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  orderNumber: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111111',
  },
  rightValue: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  metaText: {
    fontSize: 13,
    color: '#777777',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F45B49',
    marginHorizontal: 6,
  },
  detailsLink: {
    alignSelf: 'flex-start',
  },
  detailsText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#F45B49',
  },
  divider: {
    height: 1,
    backgroundColor: '#F2F2F2',
    marginVertical: 12,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  declineButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D4D4D4',
    backgroundColor: '#FFFFFF',
  },
  declineText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  primaryButton: {
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#F45B49',
  },
  primaryButtonText: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
