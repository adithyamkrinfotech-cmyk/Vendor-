import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const SETTINGS_LIST = [
  {
    key: 'newOrders',
    title: 'New Orders',
    subtitle: 'Get notified when a new order is received',
  },
  {
    key: 'orderUpdate',
    title: 'Order Update',
    subtitle: 'Know when orders status changes',
  },
  {
    key: 'replacementRequests',
    title: 'Replacement Requests',
    subtitle: 'Updates on customer responses to substitute suggestions',
  },
  {
    key: 'payoutUpdates',
    title: 'Payout Updates',
    subtitle: 'Get notified about payout processing and completion',
  },
  {
    key: 'customerReviews',
    title: 'Customer Reviews',
    subtitle: 'Receive alerts when a customer leaves a review',
  },
  {
    key: 'pushNotification',
    title: 'Push Notification',
    subtitle: 'Alerts on your Device',
  },
  {
    key: 'emailNotifications',
    title: 'Email Notifications',
    subtitle: 'Updates sent to your registered email',
  },
  {
    key: 'soundVibration',
    title: 'Sound & Vibration',
    subtitle: 'Play an alert for important order events.',
  },
];

/**
 * Notification Settings screen with independent toggles for each preference.
 */
export default function NotificationSettingsScreen({ navigation }) {
  const [prefs, setPrefs] = useState({
    newOrders: true,
    orderUpdate: true,
    replacementRequests: true,
    payoutUpdates: true,
    customerReviews: true,
    pushNotification: true,
    emailNotifications: true,
    soundVibration: true,
  });

  const togglePref = (key) => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backBtn}
          >
            <Text style={styles.backArrow}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Notification Settings</Text>
        </View>

        <View style={styles.card}>
          {SETTINGS_LIST.map((item, index) => {
            const isLast = index === SETTINGS_LIST.length - 1;
            return (
              <View
                key={item.key}
                style={[styles.row, !isLast && styles.rowDivider]}
              >
                <View style={styles.userIcon}>
                  <View style={styles.userHead} />
                  <View style={styles.userBody} />
                </View>

                <View style={styles.textCol}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemSub}>{item.subtitle}</Text>
                </View>

                <Switch
                  value={prefs[item.key]}
                  onValueChange={() => togglePref(item.key)}
                  trackColor={{ false: '#B8B8B8', true: '#1E8449' }}
                  thumbColor="#FFFFFF"
                />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 32 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  backBtn: { width: 32, height: 32, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  title: { fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  userIcon: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  userHead: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1.4,
    borderColor: '#333333',
    marginBottom: 2,
  },
  userBody: {
    width: 13,
    height: 6,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderWidth: 1.4,
    borderBottomWidth: 0,
    borderColor: '#333333',
  },
  textCol: { flex: 1, paddingRight: 10 },
  itemTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#111111',
    marginBottom: 2,
  },
  itemSub: { fontSize: 12, color: '#666666' },
});
