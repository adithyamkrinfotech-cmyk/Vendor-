import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';
import StatusBadge from './StatusBadge';

/**
 * Reusable verification document row with leading status indicator,
 * title, optional status badge, and right chevron.
 */
export default function VerificationRow({
  title,
  leadingStatus = 'none',
  badgeStatus,
  onPress,
}) {
  const renderLeadingIcon = () => {
    if (leadingStatus === 'completed') {
      return (
        <View style={[styles.circle, { backgroundColor: colors.primary }]}>
          <View style={styles.checkIcon} />
        </View>
      );
    }
    if (leadingStatus === 'approved') {
      return (
        <View style={[styles.circle, { backgroundColor: colors.successText }]}>
          <View style={styles.checkIcon} />
        </View>
      );
    }
    if (leadingStatus === 'rejected') {
      return (
        <View style={[styles.circle, { backgroundColor: colors.rejectedText }]}>
          <Text style={styles.symbolText}>X</Text>
        </View>
      );
    }
    if (leadingStatus === 'pending') {
      return (
        <View style={[styles.circle, { backgroundColor: colors.pendingText }]}>
          <Text style={styles.symbolText}>!</Text>
        </View>
      );
    }
    return null;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : 'text'}
      style={({ pressed }) => [styles.row, pressed && onPress && styles.pressed]}
    >
      <View style={styles.leftGroup}>
        {renderLeadingIcon()}
        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.rightGroup}>
        {badgeStatus ? <StatusBadge status={badgeStatus} /> : null}
        <View style={styles.chevronRight} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: 52,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBg,
    paddingHorizontal: 14,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pressed: {
    opacity: 0.85,
  },
  leftGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  circle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checkIcon: {
    width: 8,
    height: 4.5,
    borderLeftWidth: 1.8,
    borderBottomWidth: 1.8,
    borderColor: colors.white,
    transform: [{ rotate: '-45deg' }, { translateY: -1 }],
  },
  symbolText: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    color: colors.white,
  },
  title: {
    fontSize: typography.sizes.input,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  rightGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  chevronRight: {
    width: 8,
    height: 8,
    borderTopWidth: 1.6,
    borderRightWidth: 1.6,
    borderColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
  },
});
