import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DashboardHeader from '../components/DashboardHeader';
import AcceptingOrdersToggle from '../components/AcceptingOrdersToggle';
import OrderSummaryCards from '../components/OrderSummaryCards';
import ActiveOrders from '../components/ActiveOrders';

const MOCK_ACTIVE_ORDERS = [
  { id: '1', number: '#0000', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
  { id: '2', number: '#0000', time: '12:44 PM', itemCount: 3, status: 'Preparing', amount: '$00.00' },
];

const MOCK_ALL_ORDERS = [
  { id: '3', number: '#0000', time: '12:44 PM', itemCount: 3, status: 'New', amount: '$00.00' },
  { id: '4', number: '#0000', time: '12:44 PM', itemCount: 3, status: 'Accepted', amount: '$00.00' },
  { id: '5', number: '#0000', time: '12:44 PM', itemCount: 3, status: 'Ready', amount: '$00.00' },
];

const PAUSE_OPTIONS = ['15 min', '30 min', '1 hr'];

/**
 * Vendor Home Dashboard screen.
 */
export default function HomeScreen({ navigation }) {
  const [isAccepting, setIsAccepting] = useState(true);
  const [pauseIndex, setPauseIndex] = useState(0);

  const handleCyclePause = () => {
    setPauseIndex((prev) => (prev + 1) % PAUSE_OPTIONS.length);
  };

  const handleViewAllOrders = () => {
    navigation?.navigate?.('Orders');
  };

  const handlePressOrder = (order) => {
    navigation?.navigate?.('OrderDetails', { orderId: order.id, order });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <DashboardHeader />

        <AcceptingOrdersToggle
          isAccepting={isAccepting}
          onToggle={setIsAccepting}
          pauseDuration={PAUSE_OPTIONS[pauseIndex]}
          onPressPauseDuration={handleCyclePause}
        />

        <OrderSummaryCards />

        <ActiveOrders
          title="Active Orders"
          orders={MOCK_ACTIVE_ORDERS}
          onPressViewAll={handleViewAllOrders}
          onPressOrder={handlePressOrder}
        />

        <ActiveOrders
          title="All Orders"
          orders={MOCK_ALL_ORDERS}
          onPressViewAll={handleViewAllOrders}
          onPressOrder={handlePressOrder}
        />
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
    paddingTop: 12,
    paddingBottom: 100,
  },
});
