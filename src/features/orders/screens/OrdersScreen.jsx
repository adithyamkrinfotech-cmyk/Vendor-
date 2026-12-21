import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import OrderStatusTabs from '../components/OrderStatusTabs';
import OrderCard from '../components/OrderCard';

const INITIAL_ORDERS = [
  { id: '1', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'new' },
  { id: '2', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'new' },
  { id: '3', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'new' },
  { id: '4', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'new' },
  { id: '5', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'new' },
  { id: '6', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'accepted' },
  { id: '7', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'accepted' },
  { id: '8', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'preparing' },
  { id: '9', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'preparing' },
  { id: '10', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'preparing' },
  { id: '11', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'preparing' },
  { id: '12', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'ready' },
  { id: '13', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'ready' },
  { id: '14', number: '#0000', time: '12:44 PM', itemCount: 3, amount: '$00.00', status: 'ready' },
];

/**
 * Orders management screen with New, Accepted, Preparing, and Ready tabs.
 */
export default function OrdersScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('new');
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  const tabs = useMemo(() => {
    const counts = orders.reduce(
      (acc, o) => {
        acc[o.status] = (acc[o.status] || 0) + 1;
        return acc;
      },
      { new: 0, accepted: 0, preparing: 0, ready: 0 }
    );
    return [
      { key: 'new', label: 'New', count: counts.new },
      { key: 'accepted', label: 'Accepted', count: counts.accepted },
      { key: 'preparing', label: 'Preparing', count: counts.preparing },
      { key: 'ready', label: 'Ready', count: counts.ready },
    ];
  }, [orders]);

  const filteredOrders = useMemo(
    () => orders.filter((o) => o.status === activeTab),
    [orders, activeTab]
  );

  const updateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
  };

  const handleDecline = (order) => {
    setOrders((prev) => prev.filter((o) => o.id !== order.id));
  };

  const handlePressDetails = (order) => {
    navigation?.navigate?.('OrderDetails', {
      orderId: order.id,
      order,
      onUpdateOrder: (updatedOrder) => {
        if (updatedOrder.status === 'declined' || updatedOrder.status === 'picked_up') {
          setOrders((prev) => prev.filter((o) => o.id !== updatedOrder.id));
        } else {
          setOrders((prev) =>
            prev.map((o) => (o.id === updatedOrder.id ? updatedOrder : o))
          );
        }
      },
    });
  };

  const handlePressNotifications = () => {
    navigation?.navigate?.('NotificationSettings');
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Orders</Text>
          <TouchableOpacity
            onPress={handlePressNotifications}
            activeOpacity={0.7}
            style={styles.bellButton}
          >
            <View style={styles.bellBody} />
            <View style={styles.bellClapper} />
          </TouchableOpacity>
        </View>

        <OrderStatusTabs
          tabs={tabs}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        <FlatList
          data={filteredOrders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <OrderCard
              order={item}
              activeTab={activeTab}
              onPressDetails={handlePressDetails}
              onDecline={handleDecline}
              onAccept={(o) => updateOrderStatus(o.id, 'accepted')}
              onMarkPrepared={(o) => updateOrderStatus(o.id, 'preparing')}
              onMarkReady={(o) => updateOrderStatus(o.id, 'ready')}
              onOrderComplete={(o) =>
                setOrders((prev) => prev.filter((item) => item.id !== o.id))
              }
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No orders in this tab.</Text>
            </View>
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF5EE',
  },
  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  bellButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bellBody: {
    width: 16,
    height: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderWidth: 1.8,
    borderColor: '#1A1A1A',
    borderBottomWidth: 2.5,
  },
  bellClapper: {
    width: 5,
    height: 3,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
    backgroundColor: '#1A1A1A',
    marginTop: 1,
  },
  listContent: {
    paddingBottom: 100,
  },
  emptyState: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#777777',
  },
});
