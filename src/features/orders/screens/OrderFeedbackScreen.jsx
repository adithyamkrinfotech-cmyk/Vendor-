import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReplacementRequestCard from '../components/ReplacementRequestCard';
import UpdatePreparationTimeModal from '../modals/UpdatePreparationTimeModal';

const SUBSTITUTE_OPTIONS = [
  {
    id: 'sub-1',
    name: 'Iced Americano Tall',
    description: 'few lines describing about the item.',
    price: '$00.00',
    badge: 'Recommended',
  },
  {
    id: 'sub-2',
    name: 'Item Name',
    description: 'few lines describing about the item.',
    price: '$00.00',
    badge: 'Save $0.00',
  },
  {
    id: 'sub-3',
    name: 'Item Name',
    description: 'few lines describing about the item.',
    price: '$00.00',
    badge: 'Save $0.00',
  },
  {
    id: 'sub-4',
    name: 'Item Name',
    description: 'few lines describing about the item.',
    price: '$00.00',
    badge: 'Save $0.00',
  },
];

const FIVE_STEP_TRACKER = [
  { key: 'suggested', label: 'Suggested', sub: '12:44 PM' },
  { key: 'awaiting', label: 'Awaiting Response', sub: 'Since 12:44 PM' },
  { key: 'approved', label: 'Approved', sub: 'Will be updated' },
  { key: 'declined', label: 'Declined', sub: 'Next step: Follow policy' },
  { key: 'expired', label: 'Expired', sub: 'Closes in 5 min' },
];

function formatCountdown(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Item Replacement Request screen supporting Suggesting, Awaiting,
 * Customer Accepted, and Customer Declined states.
 */
export default function OrderFeedbackScreen({ route, navigation }) {
  const order = route?.params?.order || {
    number: '#0000',
    status: 'Preparing',
    prepTime: '15 min',
  };
  const selectedItems = route?.params?.selectedItems || [
    { id: '1', name: 'Iced Tall', price: '$00.00' },
  ];
  const initialStatus = route?.params?.replacementStatus || 'suggesting';
  const onSuggestSubstitute = route?.params?.onSuggestSubstitute;
  const onUpdatePrepTime = route?.params?.onUpdatePrepTime;

  const unavailableItem = selectedItems[0];
  const [replacementStatus, setReplacementStatus] = useState(initialStatus);
  const [selectedSubstitute, setSelectedSubstitute] = useState(
    route?.params?.substituteItem || SUBSTITUTE_OPTIONS[0]
  );
  const [notificationCount, setNotificationCount] = useState(1);
  const [updateTimeVisible, setUpdateTimeVisible] = useState(false);

  const [remainingSeconds, setRemainingSeconds] = useState(() => {
    if (route?.params?.expiresAt) {
      return Math.max(
        0,
        Math.floor((route.params.expiresAt - Date.now()) / 1000)
      );
    }
    return 300;
  });

  useEffect(() => {
    if (
      replacementStatus !== 'awaiting' &&
      replacementStatus !== 'approved'
    ) {
      return undefined;
    }
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (replacementStatus === 'awaiting') {
            setReplacementStatus('expired');
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [replacementStatus]);

  const handleSuggest = (sub) => {
    setSelectedSubstitute(sub);
    setReplacementStatus('awaiting');
    onSuggestSubstitute?.(selectedItems, sub, 'awaiting');
  };

  const handleContinuePreparing = () => {
    onSuggestSubstitute?.(selectedItems, selectedSubstitute, replacementStatus);
    navigation?.goBack?.();
  };

  const handleCheckStatus = () => {
    navigation?.goBack?.();
  };

  const handleNotifyAgain = () => {
    setNotificationCount((c) => c + 1);
  };

  const handleConfirmUpdateTime = (newTime) => {
    onUpdatePrepTime?.(newTime);
    setUpdateTimeVisible(false);
  };

  const renderHeaderTop = (showTimer) => (
    <View style={styles.topBar}>
      <TouchableOpacity
        onPress={() => navigation?.goBack?.()}
        style={styles.backBtn}
        activeOpacity={0.7}
      >
        <Text style={styles.backArrow}>{'<'}</Text>
      </TouchableOpacity>

      {showTimer && (
        <View style={styles.timerBadge}>
          <Text style={styles.timerText}>
            {formatCountdown(remainingSeconds)}
          </Text>
        </View>
      )}
    </View>
  );

  // 1. Customer Declined Screen
  if (replacementStatus === 'declined') {
    const declinedSteps = [
      { key: 'suggested', label: 'Suggested', sub: '12:44 PM', icon: '✓' },
      {
        key: 'awaiting',
        label: 'Awaiting Response',
        sub: 'Since 12:44 PM',
        icon: '⏱',
      },
      {
        key: 'declined',
        label: 'Declined',
        sub: 'Next step. Follow policy',
        icon: '✕',
      },
    ];

    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {renderHeaderTop(false)}

          <View style={styles.orderPill}>
            <Text style={styles.orderPillText}>
              Order {order.number || '#0000'} • Preparing
            </Text>
          </View>

          <Text style={styles.title}>Customer Declined</Text>
          <Text style={styles.subtitle}>
            Customer Declined the substitute item.
          </Text>

          <View style={styles.outcomeOuterCard}>
            <View style={styles.declinedInnerCard}>
              {selectedSubstitute?.image ? (
                <Image
                  source={selectedSubstitute.image}
                  style={styles.outcomeAvatar}
                />
              ) : (
                <View style={styles.outcomeAvatarPlaceholder}>
                  <Text style={styles.outcomeAvatarInitial}>
                    {selectedSubstitute?.name?.charAt(0) || 'I'}
                  </Text>
                </View>
              )}
              <Text style={styles.outcomeName}>{selectedSubstitute?.name}</Text>
              <Text style={styles.outcomeDesc}>
                {selectedSubstitute?.description}
              </Text>
              <Text style={styles.outcomePrice}>
                {selectedSubstitute?.price}
              </Text>
            </View>
          </View>

          <View style={styles.trackerCard}>
            <View style={styles.threeStepRow}>
              {declinedSteps.map((step, index) => (
                <React.Fragment key={step.key}>
                  <View style={styles.threeStepItem}>
                    <View style={[styles.stepCircle, styles.stepCircleActive]}>
                      <Text style={styles.stepIconTextActive}>{step.icon}</Text>
                    </View>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                    <Text style={styles.stepSub}>{step.sub}</Text>
                  </View>
                  {index < declinedSteps.length - 1 && (
                    <View style={[styles.connector, styles.connectorActive]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleCheckStatus}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Check Status</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // 2. Session Timed Out Screen
  if (replacementStatus === 'expired') {
    const expiredSteps = [
      { key: 'suggested', label: 'Suggested', sub: '12:44 PM', icon: '✓' },
      {
        key: 'awaiting',
        label: 'Awaiting Response',
        sub: 'Since 12:44 PM',
        icon: '⏱',
      },
      {
        key: 'expired',
        label: 'Expired',
        sub: 'Session timed out',
        icon: '⏳',
      },
    ];

    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {renderHeaderTop(false)}

          <View style={styles.orderPill}>
            <Text style={styles.orderPillText}>
              Order {order.number || '#0000'} • Preparing
            </Text>
          </View>

          <Text style={styles.title}>Session Timed Out</Text>
          <Text style={styles.subtitle}>
            Suggested substitute session timed out
          </Text>

          <ReplacementRequestCard
            unavailableItem={unavailableItem}
            substituteItem={selectedSubstitute}
          />

          <View style={styles.trackerCard}>
            <View style={styles.threeStepRow}>
              {expiredSteps.map((step, index) => (
                <React.Fragment key={step.key}>
                  <View style={styles.threeStepItem}>
                    <View style={[styles.stepCircle, styles.stepCircleActive]}>
                      <Text style={styles.stepIconTextActive}>{step.icon}</Text>
                    </View>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                    <Text style={styles.stepSub}>{step.sub}</Text>
                  </View>
                  {index < expiredSteps.length - 1 && (
                    <View style={[styles.connector, styles.connectorActive]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleCheckStatus}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Check Status</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  // 3. Customer Accepted Screen
  if (replacementStatus === 'approved') {
    const approvedSteps = [
      { key: 'suggested', label: 'Suggested', sub: '12:44 PM', icon: '✓' },
      {
        key: 'awaiting',
        label: 'Awaiting Response',
        sub: 'Since 12:44 PM',
        icon: '⏱',
      },
      {
        key: 'approved',
        label: 'Approved',
        sub: 'Customer has approved',
        icon: '♡',
      },
    ];

    return (
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {renderHeaderTop(true)}

          <View style={styles.orderPill}>
            <Text style={styles.orderPillText}>
              Order {order.number || '#0000'} • Preparing
            </Text>
          </View>

          <Text style={styles.title}>Customer Accepted</Text>
          <Text style={styles.subtitle}>
            Customer has accepted the substitute item.
          </Text>

          <View style={styles.outcomeOuterCard}>
            <View style={styles.acceptedInnerCard}>
              {selectedSubstitute?.image ? (
                <Image
                  source={selectedSubstitute.image}
                  style={styles.outcomeAvatar}
                />
              ) : (
                <View style={styles.outcomeAvatarPlaceholder}>
                  <Text style={styles.outcomeAvatarInitial}>
                    {selectedSubstitute?.name?.charAt(0) || 'I'}
                  </Text>
                </View>
              )}
              <Text style={styles.outcomeName}>{selectedSubstitute?.name}</Text>
              <Text style={styles.outcomeDesc}>
                {selectedSubstitute?.description}
              </Text>
              <Text style={styles.outcomePrice}>
                {selectedSubstitute?.price}
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={() => setUpdateTimeVisible(true)}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Update Time</Text>
          </TouchableOpacity>

          <View style={styles.trackerCard}>
            <View style={styles.threeStepRow}>
              {approvedSteps.map((step, index) => (
                <React.Fragment key={step.key}>
                  <View style={styles.threeStepItem}>
                    <View style={[styles.stepCircle, styles.stepCircleActive]}>
                      <Text style={styles.stepIconTextActive}>{step.icon}</Text>
                    </View>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                    <Text style={styles.stepSub}>{step.sub}</Text>
                  </View>
                  {index < approvedSteps.length - 1 && (
                    <View style={[styles.connector, styles.connectorActive]} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>

          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleContinuePreparing}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Continue Preparing</Text>
          </TouchableOpacity>
        </ScrollView>

        <UpdatePreparationTimeModal
          visible={updateTimeVisible}
          orderNumber={order.number || '#0000'}
          mode="update"
          initialTime={order.prepTime || '15 min'}
          onClose={() => setUpdateTimeVisible(false)}
          onConfirmAccept={handleConfirmUpdateTime}
        />
      </SafeAreaView>
    );
  }

  // 3. Suggesting / Awaiting Response Screen
  const isAwaiting = replacementStatus === 'awaiting';

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {renderHeaderTop(isAwaiting)}

        <View style={styles.orderPill}>
          <Text style={styles.orderPillText}>
            Order {order.number || '#0000'} • Preparing
          </Text>
        </View>

        <Text style={styles.title}>Item Replacement Request</Text>
        <Text style={styles.subtitle}>
          The selected item is unavailable. Suggest a substitute and wait for
          the customer&apos;s response.
        </Text>

        <ReplacementRequestCard
          unavailableItem={unavailableItem}
          substituteItem={selectedSubstitute}
        />

        {!isAwaiting && (
          <View style={styles.optionsCard}>
            {SUBSTITUTE_OPTIONS.map((item) => {
              const isSelected = selectedSubstitute?.id === item.id;
              return (
                <View
                  key={item.id}
                  style={[
                    styles.optionRowCard,
                    isSelected && styles.optionRowSelected,
                  ]}
                >
                  <View style={styles.iconCircle}>
                    <View style={styles.receiptIcon}>
                      <View style={styles.receiptLine} />
                      <View style={styles.receiptLine} />
                      <View style={[styles.receiptLine, styles.receiptShort]} />
                    </View>
                  </View>

                  <View style={styles.optionInfo}>
                    <View style={styles.optionTop}>
                      <Text style={styles.optionName}>{item.name}</Text>
                      <View style={styles.greenBadge}>
                        <Text style={styles.greenBadgeText}>{item.badge}</Text>
                      </View>
                    </View>
                    <Text style={styles.optionDesc}>{item.description}</Text>
                    <View style={styles.optionBottom}>
                      <Text style={styles.optionPrice}>{item.price}</Text>
                      <TouchableOpacity
                        style={styles.suggestBtn}
                        onPress={() => handleSuggest(item)}
                        activeOpacity={0.8}
                      >
                        <Text style={styles.suggestBtnText}>Suggest</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        <View style={styles.trackerCard}>
          <View style={styles.trackerRow}>
            {FIVE_STEP_TRACKER.map((step, index) => {
              const isActive = index <= 1;
              const isLineActive = index === 0;
              const isLast = index === FIVE_STEP_TRACKER.length - 1;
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
                        {index === 0 ? '✓' : index + 1}
                      </Text>
                    </View>
                    <Text style={styles.stepLabel}>{step.label}</Text>
                    <Text style={styles.stepSub}>{step.sub}</Text>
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

        <View style={styles.notificationBox}>
          <View style={styles.notifIconCircle}>
            <Text style={styles.notifIconText}>💬</Text>
          </View>
          <View style={styles.notifTextCol}>
            <Text style={styles.notifTitle}>
              Customer Notification Sent
              {notificationCount > 1 ? ` (${notificationCount})` : ''}
            </Text>
            <Text style={styles.notifDesc}>
              The customer has been notified about the substitute option and
              will be asked to confirm.
            </Text>
          </View>
        </View>

        {isAwaiting ? (
          <TouchableOpacity
            style={styles.primaryBtn}
            onPress={handleNotifyAgain}
            activeOpacity={0.85}
          >
            <Text style={styles.primaryBtnText}>Notify Customer Again</Text>
          </TouchableOpacity>
        ) : (
          <>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={handleContinuePreparing}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>
                Continue preparing other items
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.outlineBtn}
              onPress={handleNotifyAgain}
              activeOpacity={0.85}
            >
              <Text style={styles.outlineBtnText}>Notify customer again</Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  backBtn: {
    width: 32,
    height: 32,
    justifyContent: 'center',
  },
  backArrow: {
    fontSize: 22,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  timerBadge: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 16,
  },
  timerText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '600',
  },
  orderPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FADBD8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    marginBottom: 8,
  },
  orderPillText: {
    fontSize: 11.5,
    fontWeight: '600',
    color: '#D9534F',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 12.5,
    color: '#555555',
    lineHeight: 18,
    marginBottom: 14,
  },
  outcomeOuterCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  declinedInnerCard: {
    backgroundColor: '#FDF2F2',
    borderRadius: 10,
    padding: 16,
  },
  acceptedInnerCard: {
    backgroundColor: '#EFFAF3',
    borderRadius: 10,
    padding: 16,
  },
  outcomeAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignSelf: 'center',
    marginBottom: 12,
  },
  outcomeAvatarPlaceholder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EBDAD0',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 12,
  },
  outcomeAvatarInitial: {
    fontSize: 20,
    fontWeight: '700',
    color: '#8D5B4C',
  },
  outcomeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 4,
  },
  outcomeDesc: {
    fontSize: 12.5,
    color: '#666666',
    marginBottom: 10,
  },
  outcomePrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
  },
  optionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 12,
    marginBottom: 14,
    gap: 10,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  optionRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    backgroundColor: '#FFFFFF',
  },
  optionRowSelected: {
    borderColor: '#F2B8B0',
    backgroundColor: '#FFF8F6',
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
    width: 15,
    height: 17,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
    borderRadius: 2,
    padding: 2,
    justifyContent: 'space-between',
  },
  receiptLine: {
    height: 1.5,
    backgroundColor: '#FFFFFF',
  },
  receiptShort: {
    width: '65%',
  },
  optionInfo: {
    flex: 1,
  },
  optionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  optionName: {
    fontSize: 14.5,
    fontWeight: '700',
    color: '#111111',
  },
  greenBadge: {
    backgroundColor: '#D5F5E3',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  greenBadgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#1E8449',
  },
  optionDesc: {
    fontSize: 11,
    color: '#666666',
    marginBottom: 6,
  },
  optionBottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionPrice: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#111111',
  },
  suggestBtn: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  suggestBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  trackerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 8,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  trackerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  threeStepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  threeStepItem: {
    alignItems: 'center',
    width: 86,
  },
  stepItem: {
    alignItems: 'center',
    width: 56,
  },
  stepCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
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
    fontSize: 11,
    fontWeight: '600',
    color: '#999999',
  },
  stepIconTextActive: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  stepLabel: {
    fontSize: 9.5,
    fontWeight: '600',
    color: '#111111',
    textAlign: 'center',
  },
  stepSub: {
    fontSize: 8,
    color: '#777777',
    textAlign: 'center',
    marginTop: 2,
  },
  connector: {
    flex: 1,
    height: 1.5,
    backgroundColor: '#DCDCDC',
    marginTop: 14,
  },
  connectorActive: {
    backgroundColor: '#F45B49',
  },
  notificationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF5F3',
    borderWidth: 1,
    borderColor: '#F2B8B0',
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  notifIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F45B49',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  notifIconText: {
    fontSize: 14,
  },
  notifTextCol: {
    flex: 1,
  },
  notifTitle: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#D9534F',
    marginBottom: 2,
  },
  notifDesc: {
    fontSize: 11,
    color: '#D9534F',
    lineHeight: 15,
  },
  primaryBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14.5,
    fontWeight: '600',
  },
  outlineBtn: {
    backgroundColor: '#FFF5EE',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5B8B0',
  },
  outlineBtnText: {
    color: '#1A1A1A',
    fontSize: 14.5,
    fontWeight: '600',
  },
});
