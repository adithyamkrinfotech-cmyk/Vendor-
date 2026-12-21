import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const FAQ_ITEMS = [
  {
    id: '1',
    question: 'How do I complete my verification?',
    answer:
      'Go to Accounts > Account Verification and upload your business license, tax ID, and bank details.',
  },
  {
    id: '2',
    question: 'When will I receive my earnings?',
    answer:
      'Your earnings and payout status are available in the Earnings section. Actual payout timing depends on the platform payout schedule and bank processing.',
  },
  {
    id: '3',
    question: 'What if a customer is unavailable?',
    answer:
      'Follow the platform delivery policy or contact support from the order details screen.',
  },
  {
    id: '4',
    question: 'What if I have an issue with an order?',
    answer:
      'Open the order details screen and tap Check Status or Help & Support to report an issue.',
  },
];

/**
 * Support & FAQ screen with searchable expandable questions and Contact Support action.
 */
export default function SupportFAQScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState('2');

  const filteredFaqs = useMemo(() => {
    if (!query.trim()) {
      return FAQ_ITEMS;
    }
    const q = query.toLowerCase();
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [query]);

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
          <Text style={styles.title}>Support &amp; FAQ</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardHeading}>How can we help you?</Text>
          <Text style={styles.cardSub}>
            Find answers or get help from our support team.
          </Text>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search your Query..."
              placeholderTextColor="#888888"
              value={query}
              onChangeText={setQuery}
            />
          </View>
        </View>

        <View style={styles.card}>
          {filteredFaqs.map((item, index) => {
            const isOpen = expandedId === item.id;
            const isLast = index === filteredFaqs.length - 1;
            return (
              <View
                key={item.id}
                style={[styles.faqRow, !isLast && styles.rowDivider]}
              >
                <TouchableOpacity
                  style={styles.faqHeader}
                  onPress={() => setExpandedId(isOpen ? null : item.id)}
                  activeOpacity={0.75}
                >
                  <Text style={styles.faqQuestion}>{item.question}</Text>
                  <Text style={styles.chevron}>{isOpen ? '⌃' : '⌄'}</Text>
                </TouchableOpacity>
                {isOpen && <Text style={styles.faqAnswer}>{item.answer}</Text>}
              </View>
            );
          })}
        </View>

        <View style={styles.card}>
          <Text style={styles.stillHelpTitle}>🎧 Still need help?</Text>
          <Text style={styles.stillHelpSub}>
            Our support team is here to help with account, payment and delivery
            issues.
          </Text>
          <TouchableOpacity
            style={styles.contactBtn}
            onPress={() => navigation?.navigate?.('HelpSupport')}
            activeOpacity={0.85}
          >
            <Text style={styles.contactBtnText}>Contact Support</Text>
          </TouchableOpacity>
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
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  cardSub: { fontSize: 12.5, color: '#666666', marginBottom: 12 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: { fontSize: 14, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 13.5, color: '#111111', padding: 0 },
  faqRow: { paddingVertical: 12 },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestion: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#111111',
    paddingRight: 8,
  },
  chevron: { fontSize: 16, color: '#666666' },
  faqAnswer: {
    marginTop: 8,
    fontSize: 12.5,
    color: '#555555',
    lineHeight: 18,
  },
  stillHelpTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 4,
  },
  stillHelpSub: { fontSize: 12.5, color: '#666666', marginBottom: 14 },
  contactBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 13,
    alignItems: 'center',
  },
  contactBtnText: { color: '#FFFFFF', fontSize: 14.5, fontWeight: '600' },
});
