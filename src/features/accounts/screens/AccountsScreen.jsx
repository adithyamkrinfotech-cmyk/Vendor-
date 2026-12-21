import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MENU_ITEMS = [
  {
    id: 'business',
    title: 'Business Details',
    subtitle: 'Profile, working hours and registration',
    route: 'BusinessDetails',
  },
  {
    id: 'reviews',
    title: 'Ratings & Reviews',
    subtitle: 'Customer Feedback',
    route: 'Reviews',
  },
  {
    id: 'payouts',
    title: 'Payouts & Bank Details',
    subtitle: 'Balances, settlements and bank account',
    route: 'Payouts',
  },
  {
    id: 'notifications',
    title: 'Notification Settings',
    route: 'NotificationSettings',
  },
  {
    id: 'history',
    title: 'Order History',
    route: 'OrderHistory',
  },
  {
    id: 'sales',
    title: 'Sales & Performance',
    route: 'SalesPerformance',
  },
  {
    id: 'support',
    title: 'Help & Support',
    route: 'HelpSupport',
  },
];

/**
 * Accounts screen with restaurant profile card and navigation menu.
 */
export default function AccountsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Accounts</Text>

        <View style={styles.profileCard}>
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitial}>R</Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.restaurantName}>Restaurant Name</Text>
            <Text style={styles.cuisine}>Cuisine</Text>
            <View style={styles.onlineBadge}>
              <Text style={styles.onlineText}>Online</Text>
            </View>
          </View>

          <View style={styles.ratingBox}>
            <Text style={styles.ratingText}>4.5 ⭐</Text>
          </View>
        </View>

        <View style={styles.menuCard}>
          {MENU_ITEMS.map((item, index) => {
            const isLast = index === MENU_ITEMS.length - 1;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.menuRow, !isLast && styles.rowDivider]}
                onPress={() => navigation?.navigate?.(item.route)}
                activeOpacity={0.75}
              >
                <View style={styles.userIcon}>
                  <View style={styles.userHead} />
                  <View style={styles.userBody} />
                </View>

                <View style={styles.menuTextCol}>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  {item.subtitle && (
                    <Text style={styles.menuSub}>{item.subtitle}</Text>
                  )}
                </View>

                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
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
  content: { paddingHorizontal: 18, paddingTop: 12, paddingBottom: 100 },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  avatarPlaceholder: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#E5DDD5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarInitial: { fontSize: 22, fontWeight: '700', color: '#555555' },
  profileInfo: { flex: 1 },
  restaurantName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 2,
  },
  cuisine: { fontSize: 13, color: '#666666', marginBottom: 6 },
  onlineBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#D5F5E3',
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
  },
  onlineText: { fontSize: 11.5, fontWeight: '600', color: '#1E8449' },
  ratingBox: {
    borderWidth: 1,
    borderColor: '#EAEAEA',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    alignSelf: 'flex-start',
  },
  ratingText: { fontSize: 13.5, fontWeight: '600', color: '#111111' },
  menuCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  menuRow: {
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
  menuTextCol: { flex: 1 },
  menuTitle: { fontSize: 15, fontWeight: '500', color: '#111111' },
  menuSub: { fontSize: 12, color: '#666666', marginTop: 2 },
  chevron: { fontSize: 22, color: '#888888' },
});
