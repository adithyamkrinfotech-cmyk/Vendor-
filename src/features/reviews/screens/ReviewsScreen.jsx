import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const INITIAL_REVIEWS = [
  {
    id: '1',
    customerName: 'Customer Name',
    date: 'Today',
    rating: 3,
    comment: 'Great flavour, best staff',
    reply: 'Thank you for the review :)',
  },
  {
    id: '2',
    customerName: 'Customer Name',
    date: 'Today',
    rating: 3,
    comment: 'Great flavour, best staff',
    reply: '',
  },
  {
    id: '3',
    customerName: 'Customer Name',
    date: 'Today',
    rating: 3,
    comment: 'Great flavour, best staff',
    reply: '',
  },
];

/**
 * Ratings & Reviews screen with overall rating summary and reply support.
 */
export default function ReviewsScreen({ navigation }) {
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [replyingId, setReplyingId] = useState(null);
  const [replyText, setReplyText] = useState('');

  const handleSendReply = (id) => {
    if (!replyText.trim()) {
      return;
    }
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, reply: replyText.trim() } : r))
    );
    setReplyingId(null);
    setReplyText('');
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
          <Text style={styles.title}>Review</Text>
        </View>

        <View style={styles.summaryCard}>
          <View style={styles.ratingRow}>
            <Text style={styles.bigStar}>⭐</Text>
            <Text style={styles.bigRating}>4.5</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>212 Ratings</Text>
            <View style={styles.dot} />
            <Text style={styles.metaText}>last 90 days</Text>
          </View>
        </View>

        {reviews.map((item) => (
          <View key={item.id} style={styles.reviewCard}>
            <View style={styles.reviewTop}>
              <Text style={styles.customerName}>{item.customerName}</Text>
              <Text style={styles.dateText}>{item.date}</Text>
            </View>

            <View style={styles.starsRow}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Text
                  key={star}
                  style={[
                    styles.star,
                    star <= item.rating
                      ? styles.starFilled
                      : styles.starEmpty,
                  ]}
                >
                  ★
                </Text>
              ))}
            </View>

            <Text style={styles.comment}>{item.comment}</Text>

            {item.reply ? (
              <View style={styles.replyPill}>
                <Text style={styles.replyPillText}>You: {item.reply}</Text>
              </View>
            ) : null}

            {replyingId === item.id && (
              <View style={styles.replyInputRow}>
                <TextInput
                  style={styles.replyInput}
                  placeholder="Write a reply..."
                  value={replyText}
                  onChangeText={setReplyText}
                />
                <TouchableOpacity
                  style={styles.sendBtn}
                  onPress={() => handleSendReply(item.id)}
                >
                  <Text style={styles.sendBtnText}>Send</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.divider} />

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.replyBtn}
                onPress={() => {
                  setReplyingId(replyingId === item.id ? null : item.id);
                  setReplyText('');
                }}
                activeOpacity={0.85}
              >
                <Text style={styles.replyBtnText}>Reply</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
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
  summaryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  bigStar: { fontSize: 32, marginRight: 10 },
  bigRating: { fontSize: 34, fontWeight: '700', color: '#111111' },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 13.5, color: '#555555' },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#F45B49',
    marginHorizontal: 8,
  },
  reviewCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  reviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  customerName: { fontSize: 15, fontWeight: '700', color: '#111111' },
  dateText: { fontSize: 13.5, fontWeight: '600', color: '#111111' },
  starsRow: { flexDirection: 'row', gap: 4, marginBottom: 8 },
  star: { fontSize: 16 },
  starFilled: { color: '#F5B041' },
  starEmpty: { color: '#4A5568' },
  comment: { fontSize: 13.5, color: '#4A4A4A', marginBottom: 10 },
  replyPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0EE',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
    marginBottom: 8,
  },
  replyPillText: { fontSize: 12.5, color: '#F45B49', fontWeight: '500' },
  replyInputRow: { flexDirection: 'row', gap: 8, marginBottom: 8 },
  replyInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 13,
  },
  sendBtn: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 12,
    justifyContent: 'center',
    borderRadius: 8,
  },
  sendBtnText: { color: '#FFFFFF', fontSize: 12.5, fontWeight: '600' },
  divider: { height: 1, backgroundColor: '#F2F2F2', marginVertical: 10 },
  actionsRow: { alignItems: 'flex-end' },
  replyBtn: {
    backgroundColor: '#F45B49',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 8,
  },
  replyBtnText: { color: '#FFFFFF', fontSize: 13.5, fontWeight: '600' },
});
