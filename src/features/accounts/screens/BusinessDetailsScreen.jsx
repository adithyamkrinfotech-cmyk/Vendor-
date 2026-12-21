import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ROWS = [
  { id: 'info', title: 'Business Info', route: 'PersonalInformation' },
  { id: 'hours', title: 'Working Hours', route: 'WorkingHours' },
  {
    id: 'licenses',
    title: 'Licenses & Registrations',
    route: 'AccountVerification',
  },
];

/**
 * Business Details screen with Business Info, Working Hours, and Licenses & Registrations.
 */
export default function BusinessDetailsScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => navigation?.goBack?.()}
            style={styles.backBtn}
          >
            <Text style={styles.backArrow}>{'<'}</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Business Details</Text>
        </View>

        <View style={styles.card}>
          {ROWS.map((row, index) => {
            const isLast = index === ROWS.length - 1;
            return (
              <TouchableOpacity
                key={row.id}
                style={[styles.row, !isLast && styles.rowDivider]}
                onPress={() => navigation?.navigate?.(row.route)}
                activeOpacity={0.75}
              >
                <View style={styles.userIcon}>
                  <View style={styles.userHead} />
                  <View style={styles.userBody} />
                </View>
                <Text style={styles.rowTitle}>{row.title}</Text>
                <Text style={styles.chevron}>›</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  container: { flex: 1, paddingHorizontal: 18, paddingTop: 10 },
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
    paddingVertical: 18,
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
  rowTitle: { flex: 1, fontSize: 15, fontWeight: '500', color: '#111111' },
  chevron: { fontSize: 22, color: '#888888' },
});
