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

const PAUSE_DURATIONS = ['15 min', '30 min', '1 hour', 'Rest of today'];
const REASONS = [
  'Kitchen is busy',
  'Short staffed',
  'Closing early',
  'Other',
];

const INITIAL_HOURS = [
  { day: 'Monday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Tuesday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Wednesday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Thursday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Friday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Saturday', hours: '11:00 AM-10:00 PM', closed: false },
  { day: 'Sunday', hours: 'Closed', closed: true },
];

/**
 * Working Hours and Pause Status screen.
 */
export default function WorkingHoursScreen({ navigation }) {
  const [isAccepting, setIsAccepting] = useState(true);
  const [selectedDuration, setSelectedDuration] = useState('15 min');
  const [reasonIndex, setReasonIndex] = useState(-1);
  const [weeklyHours, setWeeklyHours] = useState(INITIAL_HOURS);

  const handleToggleDay = (dayName) => {
    setWeeklyHours((prev) =>
      prev.map((d) =>
        d.day === dayName
          ? {
              ...d,
              closed: !d.closed,
              hours: d.closed ? '11:00 AM-10:00 PM' : 'Closed',
            }
          : d
      )
    );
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
          <Text style={styles.title}>Working hours</Text>
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('NotificationSettings')}
            style={styles.bellButton}
          >
            <View style={styles.bellBody} />
            <View style={styles.bellClapper} />
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={styles.acceptingLabel}>Accepting Orders</Text>
            <Switch
              value={isAccepting}
              onValueChange={setIsAccepting}
              trackColor={{ false: '#B8B8B8', true: '#1E8449' }}
              thumbColor="#FFFFFF"
            />
          </View>

          <Text style={styles.sectionLabel}>Pause for</Text>
          <View style={styles.durationRow}>
            {PAUSE_DURATIONS.map((dur) => {
              const isSelected = dur === selectedDuration;
              return (
                <TouchableOpacity
                  key={dur}
                  style={[
                    styles.durationPill,
                    isSelected
                      ? styles.durationSelected
                      : styles.durationUnselected,
                  ]}
                  onPress={() => setSelectedDuration(dur)}
                  activeOpacity={0.8}
                >
                  <Text
                    style={[
                      styles.durationText,
                      isSelected && styles.durationTextSelected,
                    ]}
                  >
                    {dur}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={styles.sectionLabel}>Reason</Text>
          <TouchableOpacity
            style={styles.selectBox}
            onPress={() =>
              setReasonIndex((prev) => (prev + 1) % REASONS.length)
            }
            activeOpacity={0.8}
          >
            <Text style={styles.selectText}>
              {reasonIndex >= 0
                ? REASONS[reasonIndex]
                : 'Select Reason for pausing'}
            </Text>
            <Text style={styles.chevron}>⌄</Text>
          </TouchableOpacity>

          <Text style={styles.hintText}>
            Orders already in the queue continue as normal.
          </Text>

          <TouchableOpacity
            style={styles.pauseBtn}
            onPress={() => setIsAccepting(false)}
            activeOpacity={0.85}
          >
            <Text style={styles.pauseBtnText}>Pause Orders</Text>
          </TouchableOpacity>

          {weeklyHours.map((item, index) => {
            const isLast = index === weeklyHours.length - 1;
            return (
              <View
                key={item.day}
                style={[styles.dayRow, !isLast && styles.rowDivider]}
              >
                <Text style={styles.dayName}>{item.day}</Text>
                <Text
                  style={[
                    styles.dayHours,
                    item.closed && styles.closedText,
                  ]}
                >
                  {item.hours}
                </Text>
                <TouchableOpacity
                  onPress={() => handleToggleDay(item.day)}
                  style={styles.editBtn}
                >
                  <Text style={styles.editIcon}>✎</Text>
                </TouchableOpacity>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  backBtn: { width: 32, height: 32, justifyContent: 'center' },
  backArrow: { fontSize: 22, color: '#1A1A1A' },
  title: { flex: 1, fontSize: 22, fontWeight: '700', color: '#1A1A1A' },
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
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6DF',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  acceptingLabel: { fontSize: 15, fontWeight: '600', color: '#F45B49' },
  sectionLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#111111',
    marginBottom: 10,
  },
  durationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  durationPill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  durationSelected: { backgroundColor: '#F45B49', borderColor: '#F45B49' },
  durationUnselected: { backgroundColor: '#FFFFFF', borderColor: '#E5B8B0' },
  durationText: { fontSize: 13, fontWeight: '500', color: '#111111' },
  durationTextSelected: { color: '#FFFFFF', fontWeight: '600' },
  selectBox: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 8,
  },
  selectText: { fontSize: 13.5, color: '#333333' },
  chevron: { fontSize: 14, color: '#555555' },
  hintText: { fontSize: 12, color: '#555555', marginBottom: 14 },
  pauseBtn: {
    backgroundColor: '#F45B49',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 16,
  },
  pauseBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '600' },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
  },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: '#F2F2F2' },
  dayName: { width: 105, fontSize: 14.5, fontWeight: '700', color: '#111111' },
  dayHours: { flex: 1, fontSize: 14, color: '#111111' },
  closedText: { color: '#F45B49' },
  editBtn: { padding: 4 },
  editIcon: { fontSize: 16, color: '#F45B49' },
});
