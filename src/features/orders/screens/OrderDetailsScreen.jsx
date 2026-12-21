import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomerDetails from '../components/CustomerDetails';
import RiderDetails from '../components/RiderDetails';
import OrderItemList from '../components/OrderItemList';
import UpdatePreparationTimeModal from '../modals/UpdatePreparationTimeModal';
import UnavailableItemModal from '../modals/UnavailableItemModal';

const DEFAULT_ORDER_ITEMS = [
  { id: '1', name: 'Iced Tall', quantity: 1, price: '$00.00' },
  { id: '2', name: 'Iced Venti', quantity: 1, price: '$00.00' },
  { id: '3', name: 'Iced Grande', quantity: 1, price: '$00.00' },
];

const PROGRESS_STEPS = [
  { key: 'new', label: 'New' },
  { key: 'accepted', label: 'Accepted' },
  { key: 'preparing', label: 'Preparing' },
  { key: 'ready', label: 'Ready' },
  { key: 'picked_up', label: 'Picked up' },
];

const STATUS_LABELS = {
  new: 'New',
  accepted: 'Accepted',
  preparing: 'Preparing',
  ready: 'Ready',
  picked_up: 'Completed',
  completed: 'Completed',
};

/**
 * Order Details screen with 5-step progress tracker and status-specific actions.
 */
export default function OrderDetailsScreen({ route, navigation }) {
  const initialOrder = route?.params?.order || {
    id: '1',
    number: '#0000',
    time: '12:44 PM',
    itemCount: 3,
    amount: '$00.00',
    status: 'new',
  };
  const onUpdateOrder = route?.params?.onUpdateOrder;

  const [order, setOrder] = useState({
    ...initialOrder,
    items: initialOrder.items || DEFAULT_ORDER_ITEMS,
  });
  const [prepModalVisible, setPrepModalVisible] = useState(false);
  const [prepModalMode, setPrepModalMode] = useState('accept');
  const [checkStatusOpen, setCheckStatusOpen] = useState(false);
  const [unavailableModalVisible, setUnavailableModalVisible] = useState(false);
  const [bagSealed, setBagSealed] = useState(false);
  const [codeMatches, setCodeMatches] = useState(false);

  const normalizedStatus = (order.status || 'new').toLowerCase();
  const isCompleted =
    normalizedStatus === 'completed' || normalizedStatus === 'picked_up';
  const currentStepIndex = isCompleted
    ? PROGRESS_STEPS.length - 1
    : Math.max(
        0,
        PROGRESS_STEPS.findIndex((s) => s.key === normalizedStatus)
      );
  const checklistCount = (bagSealed ? 1 : 0) + (codeMatches ? 1 : 0);

  const handleConfirmAccept = (selectedTime) => {
    const nextStatus =
      prepModalMode === 'update' ? order.status : 'accepted';
    const updated = { ...order, status: nextStatus, prepTime: selectedTime };
    setOrder(updated);
    onUpdateOrder?.(updated);
    setPrepModalVisible(false);
  };

  const handleProceedUnavailable = (selectedItems) => {
    setUnavailableModalVisible(false);
    navigation?.navigate?.('OrderFeedback', {
      order,
      selectedItems,
      onSuggestSubstitute: (unavailableList) => {
        const ids = unavailableList.map((i) => i.id);
        const updatedItems = (order.items || []).map((item) =>
          ids.includes(item.id)
            ? { ...item, replacementStatus: 'suggested' }
            : item
        );
        const updated = { ...order, items: updatedItems };
        setOrder(updated);
        onUpdateOrder?.(updated);
      },
    });
  };

  const handleDecline = () => {
    onUpdateOrder?.({ ...order, status: 'declined' });
    navigation?.goBack?.();
  };

  const handleMarkReady = () => {
    const updated = { ...order, status: 'ready' };
    setOrder(updated);
    onUpdateOrder?.(updated);
    navigation?.goBack?.();
  };

  const handleOrderComplete = () => {
    if (checklistCount < 2) {
      return;
    }
    const updated = { ...order, status: 'completed' };
    setOrder(updated);
    onUpdateOrder?.(updated);
  };

  const handleGoToOrders = () => {
    navigation?.navigate?.('Orders');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topNavRow}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backBtn}
            activeOpacity={0.7}
          >
            <Text style={styles.backArrow}>{'<'}</Text>
          </TouchableOpacity>

          {isCompleted && (
            <TouchableOpacity
              onPress={() => navigation?.navigate?.('HelpSupport')}
              style={styles.helpBtn}
              activeOpacity={0.7}
            >
              <Text style={styles.helpText}>🎧 Help & Support</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.headerRow}>
          <View>
            <Text style={styles.orderNumber}>{order.number}</Text>
            <View style={styles.metaRow}>
              <Text style={styles.metaText}>{order.time}</Text>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{order.itemCount} items</Text>
              <View style={styles.dot} />
              <Text style={styles.metaText}>{order.amount}</Text>
            </View>
          </View>

          <View style={styles.statusBadge}>
            <Text style={styles.statusBadgeText}>
              {STATUS_LABELS[normalizedStatus] || 'New'}
            </Text>
          </View>
        </View>

        {/* 5-Step Order Progress Tracker */}
        <View style={styles.trackerCard}>
          <View style={styles.trackerRow}>
            {PROGRESS_STEPS.map((step, index) => {
              const isActive = index <= currentStepIndex;
              const isLineActive = index < currentStepIndex;
              const isLast = index === PROGRESS_STEPS.length - 1;

              return (
                <React.Fragment key={step.key}>
                  <View style={styles.stepItem}>
                    <View
                      style={[
                        styles.stepCircle,
                        isActive
                          ? styles.stepCircleActive
                          : styles.stepCircleInactive,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stepIconText,
                          isActive && styles.stepIconTextActive,
                        ]}
                      >
                        {index === 4 ? '✓' : index + 1}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.stepLabel,
                        isActive && styles.stepLabelActive,
                      ]}
                    >
                      {step.label}
                    </Text>
                  </View>

                  {!isLast && (
                    <View
                      style={[
                        styles.connector,
                        isLineActive && styles.connectorActive,
                      ]}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </View>
        </View>

        {normalizedStatus === 'new' && (
          <CustomerDetails
            customerName={order.customerName}
            deliveryAddress={order.deliveryAddress}
          />
        )}

        {(normalizedStatus === 'accepted' ||
          normalizedStatus === 'preparing') && (
          <RiderDetails
            prepTime={order.prepTime || '15 min'}
            showRider={normalizedStatus === 'preparing'}
            riderName={order.riderName}
            vehicleType={order.vehicleType}
            vehicleNumber={order.vehicleNumber}
          />
        )}

        {normalizedStatus === 'ready' && (
          <>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>Driver Details</Text>
              <Text style={styles.riderName}>
                {order.riderName || 'Rider Name'}
              </Text>
              <View style={styles.metaRow}>
                <Text style={styles.metaText}>
                  {order.vehicleType || 'Vehicle Type'}
                </Text>
                <View style={styles.dot} />
                <Text style={styles.metaText}>
                  {order.vehicleNumber || 'Vehicle Number'}
                </Text>
              </View>

              <View style={styles.coralBanner}>
                <View>
                  <Text style={styles.bannerLabel}>Order</Text>
                  <Text style={styles.bannerValue}>{order.number}</Text>
                </View>
                <View style={styles.bannerRight}>
                  <Text style={styles.bannerLabel}>Customer</Text>
                  <Text style={styles.bannerValue}>
                    {order.customerName || 'Jordan M.'}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>Before handing off</Text>
              <Text style={styles.checklistCount}>
                {checklistCount} of 2 selected
              </Text>

              <TouchableOpacity
                style={styles.checkRow}
                onPress={() => setBagSealed((prev) => !prev)}
                activeOpacity={0.75}
              >
                <Text style={styles.checkLabel}>Bag is sealed</Text>
                <View
                  style={[styles.checkbox, bagSealed && styles.checkboxActive]}
                >
                  {bagSealed && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.checkRow}
                onPress={() => setCodeMatches((prev) => !prev)}
                activeOpacity={0.75}
              >
                <Text style={styles.checkLabel}>
                  Order code matches the rider
                </Text>
                <View
                  style={[
                    styles.checkbox,
                    codeMatches && styles.checkboxActive,
                  ]}
                >
                  {codeMatches && <Text style={styles.checkmark}>✓</Text>}
                </View>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.primaryBtn,
                checklistCount < 2 && styles.primaryBtnDisabled,
              ]}
              onPress={handleOrderComplete}
              disabled={checklistCount < 2}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Order Complete</Text>
            </TouchableOpacity>
          </>
        )}

        {isCompleted && (
          <>
            <TouchableOpacity
              style={styles.downloadInvoiceBtn}
              onPress={() => {}}
              activeOpacity={0.8}
            >
              <Text style={styles.downloadInvoiceText}>Download Invoice</Text>
            </TouchableOpacity>

            <View style={styles.card}>
              <View style={styles.successRing}>
                <View style={styles.successCircle}>
                  <Text style={styles.successCheck}>✓</Text>
                </View>
              </View>
              <Text style={styles.completedTitle}>Order Completed!</Text>
              <Text style={styles.completedSub}>
                Payment has been received (prepaid).
              </Text>

              <OrderItemList
                items={order.items}
                showHeader={false}
                showTotal
                totalAmount={order.amount}
              />
            </View>

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={handleGoToOrders}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Go to Orders</Text>
            </TouchableOpacity>
          </>
        )}

        {!isCompleted && normalizedStatus !== 'ready' && (
          <OrderItemList
            items={order.items}
            showHeader={normalizedStatus !== 'new'}
            showTotal={normalizedStatus === 'new'}
            totalAmount={order.amount}
            dropdownVisible={checkStatusOpen}
            onPressCheckStatus={() => setCheckStatusOpen((prev) => !prev)}
            onSelectPreparationTime={() => {
              setCheckStatusOpen(false);
              setPrepModalMode('update');
              setPrepModalVisible(true);
            }}
            onSelectUnavailableItem={() => {
              setCheckStatusOpen(false);
              setUnavailableModalVisible(true);
            }}
          />
        )}

        {normalizedStatus === 'new' && (
          <View style={styles.actionsColumn}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                setPrepModalMode('accept');
                setPrepModalVisible(true);
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Accept</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={handleDecline}
              activeOpacity={0.85}
            >
              <Text style={styles.outlineBtnText}>Decline</Text>
            </TouchableOpacity>
          </View>
        )}

        {(normalizedStatus === 'accepted' ||
          normalizedStatus === 'preparing') && (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleMarkReady}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Mark as Ready</Text>
          </TouchableOpacity>
        )}
      </ScrollView>

      <UpdatePreparationTimeModal
        visible={prepModalVisible}
        orderNumber={order.number}
        mode={prepModalMode}
        initialTime={order.prepTime || '15 min'}
        onClose={() => setPrepModalVisible(false)}
        onConfirmAccept={handleConfirmAccept}
      />

      <UnavailableItemModal
        visible={unavailableModalVisible}
        items={order.items}
        onClose={() => setUnavailableModalVisible(false)}
        onProceed={handleProceedUnavailable}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 32,
  },
  backBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    marginBottom: 10,
  },
  backArrow: {
    fontSize: 22,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  orderNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaText: {
    fontSize: 13,
    color: '#555555',
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F45B49',
    marginHorizontal: 6,
  },
  statusBadge: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusBadgeText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  trackerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  trackerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  stepItem: {
    alignItems: 'center',
    width: 52,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  stepCircleActive: {
    backgroundColor: '#F45B49',
  },
  stepCircleInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CCCCCC',
  },
  stepIconText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999999',
  },
  stepIconTextActive: {
    color: '#FFFFFF',
  },
  stepLabel: {
    fontSize: 10.5,
    color: '#777777',
    textAlign: 'center',
  },
  stepLabelActive: {
    color: '#111111',
    fontWeight: '600',
  },
  connector: {
    flex: 1,
    height: 1.5,
    backgroundColor: '#DCDCDC',
    marginTop: 15,
  },
  connectorActive: {
    backgroundColor: '#F45B49',
  },
  actionsColumn: {
    gap: 10,
  },
  primaryBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  outlineBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#D4D4D4',
  },
  outlineBtnText: {
    color: '#1A1A1A',
    fontSize: 15,
    fontWeight: '600',
  },
  topNavRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  helpBtn: {
    paddingVertical: 4,
    paddingHorizontal: 8,
  },
  helpText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1A1A1A',
  },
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
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 8,
  },
  riderName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  coralBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F45B49',
    borderRadius: 10,
    padding: 14,
    marginTop: 14,
  },
  bannerRight: {
    alignItems: 'flex-end',
  },
  bannerLabel: {
    fontSize: 11.5,
    color: '#FFE5E0',
    marginBottom: 2,
  },
  bannerValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  checklistCount: {
    fontSize: 12.5,
    color: '#666666',
    marginBottom: 12,
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 8,
  },
  checkLabel: {
    fontSize: 14,
    color: '#111111',
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.5,
    borderColor: '#CCCCCC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#F45B49',
    borderColor: '#F45B49',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  primaryBtnDisabled: {
    opacity: 0.5,
  },
  downloadInvoiceBtn: {
    alignSelf: 'flex-end',
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    marginBottom: 12,
  },
  downloadInvoiceText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '600',
  },
  successRing: {
    width: 78,
    height: 78,
    borderRadius: 39,
    backgroundColor: '#FADBD8',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 14,
  },
  successCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
  },
  successCheck: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
  },
  completedTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111111',
    textAlign: 'center',
    marginBottom: 4,
  },
  completedSub: {
    fontSize: 13,
    color: '#555555',
    textAlign: 'center',
    marginBottom: 14,
  },
});
