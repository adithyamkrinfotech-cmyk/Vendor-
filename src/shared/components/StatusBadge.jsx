import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

const BADGE_CONFIG = {
  approved: {
    label: 'Approved',
    bg: colors.successBg,
    text: colors.successText,
  },
  rejected: {
    label: 'Rejected',
    bg: colors.rejectedBg,
    text: colors.rejectedText,
  },
  pending: {
    label: 'Verification Pending',
    bg: colors.pendingBg,
    text: colors.pendingText,
  },
};

/**
 * Status pill badge for verification rows (Approved / Rejected / Verification Pending).
 */
export default function StatusBadge({ status }) {
  const config = BADGE_CONFIG[status] || BADGE_CONFIG.pending;

  return (
    <View style={[styles.badge, { backgroundColor: config.bg }]}>
      <Text style={[styles.text, { color: config.text }]}>{config.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
  },
  text: {
    fontSize: typography.sizes.badge,
    fontWeight: typography.weights.medium,
  },
});
