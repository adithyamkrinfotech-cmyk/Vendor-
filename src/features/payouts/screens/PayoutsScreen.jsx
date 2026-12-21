import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Modal,
  TouchableOpacity,
  Alert,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const RECENT_PAYOUTS = [
  { id: '1', ref: 'Pay 10001', date: '24 Oct 2026', amount: '$00.00', status: 'Completed' },
  { id: '2', ref: 'Pay 10001', date: '24 Oct 2026', amount: '$00.00', status: 'Failed' },
  { id: '3', ref: 'Pay 10001', date: '24 Oct 2026', amount: '$00.00', status: 'Completed' },
  { id: '4', ref: 'Pay 10001', date: '24 Oct 2026', amount: '$00.00', status: 'Completed' },
];

/**
 * Payouts & Bank Details screen with summary card, linked bank account, and payout history.
 */
export default function PayoutsScreen() {
  const [bank, setBank] = useState({
    name: 'Bank Name',
    accountNumber: '1234565423',
    routingCode: 'IFSC0001',
    verified: true,
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [modalMode, setModalMode] = useState('edit');
  const [formBankName, setFormBankName] = useState('');
  const [formAccountNumber, setFormAccountNumber] = useState('');
  const [formRoutingCode, setFormRoutingCode] = useState('');

  const maskedAccount = `******${bank.accountNumber.slice(-4)}`;

  const openModal = (mode) => {
    setModalMode(mode);
    if (mode === 'edit') {
      setFormBankName(bank.name);
      setFormAccountNumber(bank.accountNumber);
      setFormRoutingCode(bank.routingCode);
    } else {
      setFormBankName('');
      setFormAccountNumber('');
      setFormRoutingCode('');
    }
    setModalVisible(true);
  };

  const handleSaveBank = () => {
    if (
      !formBankName.trim() ||
      formAccountNumber.trim().length < 4 ||
      !formRoutingCode.trim()
    ) {
      Alert.alert(
        'Validation Error',
        'Please enter a valid Bank Name, Account Number (min 4 digits), and Routing/IFSC Code.'
      );
      return;
    }
    setBank({
      name: formBankName.trim(),
      accountNumber: formAccountNumber.trim(),
      routingCode: formRoutingCode.trim(),
      verified: true,
    });
    setModalVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Payout Summary Card */}
        <View style={styles.card}>
          <Text style={styles.summaryLabel}>Available for Payout</Text>
          <Text style={styles.availableAmount}>$ 00.00</Text>

          <View style={styles.nextPayoutPill}>
            <Text style={styles.nextPayoutText}>
              🎧  Next Payout  •  28 Oct 2026
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.earningsRow}>
            <View style={styles.earningCol}>
              <Text style={styles.earningLabel}>Total Earnings</Text>
              <Text style={styles.earningValue}>$ 00.00</Text>
            </View>
            <View style={styles.earningCol}>
              <Text style={styles.earningLabel}>Paid Out</Text>
              <Text style={styles.earningValue}>$ 00.00</Text>
            </View>
          </View>
        </View>

        {/* 2. Linked Bank Account */}
        <Text style={styles.sectionTitle}>Linked Bank Account</Text>
        <View style={styles.card}>
          <View style={styles.bankTopRow}>
            <View style={styles.bankIconCircle}>
              <Text style={styles.bankIconText}>🏛</Text>
            </View>

            <View style={styles.bankInfo}>
              <Text style={styles.bankLabel}>Bank Account</Text>
              <Text style={styles.bankValue}>
                {bank.name} {maskedAccount}
              </Text>
            </View>

            {bank.verified && (
              <View style={styles.verifiedBadge}>
                <Text style={styles.verifiedText}>Verified</Text>
              </View>
            )}
          </View>

          <View style={styles.divider} />

          <View style={styles.bankActions}>
            <TouchableOpacity
              style={styles.editBtn}
              onPress={() => openModal('edit')}
              activeOpacity={0.8}
            >
              <Text style={styles.editBtnText}>Edit Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.addBtn}
              onPress={() => openModal('add')}
              activeOpacity={0.8}
            >
              <Text style={styles.addBtnText}>Add New</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* 3. Recent Payouts */}
        <Text style={styles.sectionTitle}>Recent Payouts</Text>
        <View style={styles.card}>
          {RECENT_PAYOUTS.map((item, index) => {
            const isCompleted = item.status === 'Completed';
            const isLast = index === RECENT_PAYOUTS.length - 1;
            return (
              <View
                key={item.id}
                style={[styles.payoutRow, !isLast && styles.rowDivider]}
              >
                <View
                  style={[
                    styles.userIcon,
                    isCompleted ? styles.iconGreen : styles.iconRed,
                  ]}
                >
                  <Text style={styles.userGlyph}>👤</Text>
                </View>

                <View style={styles.payoutInfo}>
                  <Text style={styles.payoutRef}>{item.ref}</Text>
                  <Text style={styles.payoutDate}>{item.date}</Text>
                </View>

                <View style={styles.payoutRight}>
                  <Text style={styles.payoutAmount}>{item.amount}</Text>
                  <Text
                    style={[
                      styles.payoutStatus,
                      isCompleted ? styles.statusGreen : styles.statusRed,
                    ]}
                  >
                    {item.status}
                  </Text>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {modalMode === 'edit' ? 'Edit Bank Details' : 'Add New Bank Account'}
              </Text>
              <TouchableOpacity
                onPress={() => setModalVisible(false)}
                style={styles.closeBtn}
              >
                <Text style={styles.closeText}>×</Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.inputLabel}>Bank Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Bank Name"
              value={formBankName}
              onChangeText={setFormBankName}
            />

            <Text style={styles.inputLabel}>Account Number *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Account Number"
              value={formAccountNumber}
              onChangeText={setFormAccountNumber}
              keyboardType="numeric"
            />

            <Text style={styles.inputLabel}>Routing / IFSC Code *</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter Routing or IFSC Code"
              value={formRoutingCode}
              onChangeText={setFormRoutingCode}
            />

            <TouchableOpacity
              style={styles.saveBtn}
              onPress={handleSaveBank}
              activeOpacity={0.85}
            >
              <Text style={styles.saveBtnText}>Save Bank Details</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF5EE' },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 14, paddingBottom: 32 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  summaryLabel: { fontSize: 13.5, color: '#111111', marginBottom: 6 },
  availableAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 12,
  },
  nextPayoutPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF5F3',
    borderWidth: 1,
    borderColor: '#F2B8B0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  nextPayoutText: { fontSize: 12.5, fontWeight: '500', color: '#F45B49' },
  divider: { height: 1, backgroundColor: '#F2F2F2', marginVertical: 14 },
  earningsRow: { flexDirection: 'row' },
  earningCol: { flex: 1 },
  earningLabel: { fontSize: 13, color: '#111111', marginBottom: 4 },
  earningValue: { fontSize: 18, fontWeight: '700', color: '#111111' },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 10,
  },
  bankTopRow: { flexDirection: 'row', alignItems: 'center' },
  bankIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F2F4F8',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  bankIconText: { fontSize: 20 },
  bankInfo: { flex: 1 },
  bankLabel: { fontSize: 12, color: '#666666', marginBottom: 3 },
  bankValue: { fontSize: 14.5, fontWeight: '600', color: '#111111' },
  verifiedBadge: {
    backgroundColor: '#D5F5E3',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  verifiedText: { fontSize: 11.5, fontWeight: '600', color: '#1E8449' },
  bankActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  editBtn: {
    borderWidth: 1,
    borderColor: '#F45B49',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  editBtnText: { fontSize: 13, fontWeight: '600', color: '#F45B49' },
  addBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },
  addBtnText: { fontSize: 13, fontWeight: '600', color: '#FFFFFF' },
  payoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  userIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  iconGreen: { backgroundColor: '#EAFAF1' },
  iconRed: { backgroundColor: '#FDEDEC' },
  userGlyph: { fontSize: 14 },
  payoutInfo: { flex: 1 },
  payoutRef: { fontSize: 14.5, fontWeight: '600', color: '#111111' },
  payoutDate: { fontSize: 12, color: '#777777', marginTop: 2 },
  payoutRight: { alignItems: 'flex-end' },
  payoutAmount: { fontSize: 14.5, fontWeight: '700', color: '#111111' },
  payoutStatus: { fontSize: 12, fontWeight: '500', marginTop: 2 },
  statusGreen: { color: '#1E8449' },
  statusRed: { color: '#E74C3C' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  modalTitle: { fontSize: 17, fontWeight: '700', color: '#111111' },
  closeBtn: {
    width: 26,
    height: 26,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeText: { fontSize: 16, color: '#666666', lineHeight: 18 },
  inputLabel: {
    fontSize: 12.5,
    fontWeight: '600',
    color: '#111111',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    marginBottom: 12,
    color: '#111111',
  },
  saveBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
    marginTop: 4,
  },
  saveBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '600' },
});
