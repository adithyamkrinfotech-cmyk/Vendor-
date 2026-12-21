import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../../../shared/constants/colors';
import { typography } from '../../../shared/constants/typography';

/**
 * Simple vector-free framed picture icon matching the dashed upload box.
 */
function MediaPlaceholderIcon() {
  return (
    <View style={styles.iconFrame}>
      <View style={styles.iconSun} />
      <View style={styles.iconMountainLeft} />
      <View style={styles.iconMountainRight} />
    </View>
  );
}

/**
 * Dashed peach document/photo upload card.
 */
export default function DocumentUploadCard({
  label,
  required = false,
  fileName,
  onPick,
  error,
}) {
  const handlePress = () => {
    // TODO: integrate image picker (e.g. react-native-image-picker or react-native-document-picker)
    onPick?.();
  };

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.asterisk}> *</Text> : null}
        </Text>
      ) : null}

      <Pressable
        onPress={handlePress}
        accessibilityRole="button"
        accessibilityLabel={label || 'Upload document'}
        style={({ pressed }) => [
          styles.dropZone,
          error && styles.dropZoneError,
          pressed && styles.pressed,
        ]}
      >
        <MediaPlaceholderIcon />
        {fileName ? (
          <Text style={styles.selectedText}>
            {`${fileName} · `}
            <Text style={styles.browseText}>Change</Text>
          </Text>
        ) : (
          <Text style={styles.promptText}>
            {'Upload your media here. '}
            <Text style={styles.browseText}>Browse</Text>
          </Text>
        )}
      </Pressable>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },
  label: {
    fontSize: typography.sizes.label,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  asterisk: {
    color: colors.primary,
  },
  dropZone: {
    minHeight: 112,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.uploadBorder,
    backgroundColor: colors.uploadBg,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
  },
  dropZoneError: {
    borderColor: colors.error,
  },
  pressed: {
    opacity: 0.88,
  },
  iconFrame: {
    width: 24,
    height: 20,
    borderRadius: 4,
    borderWidth: 1.4,
    borderColor: colors.textMuted,
    marginBottom: 10,
    overflow: 'hidden',
    position: 'relative',
  },
  iconSun: {
    position: 'absolute',
    top: 3,
    left: 4,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.textMuted,
  },
  iconMountainLeft: {
    position: 'absolute',
    bottom: -3,
    left: 1,
    width: 11,
    height: 11,
    borderTopWidth: 1.4,
    borderLeftWidth: 1.4,
    borderColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
  },
  iconMountainRight: {
    position: 'absolute',
    bottom: -4,
    right: 2,
    width: 13,
    height: 13,
    borderTopWidth: 1.4,
    borderLeftWidth: 1.4,
    borderColor: colors.textMuted,
    transform: [{ rotate: '45deg' }],
  },
  promptText: {
    fontSize: typography.sizes.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  selectedText: {
    fontSize: typography.sizes.caption,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: typography.weights.medium,
  },
  browseText: {
    color: colors.textPrimary,
    fontWeight: typography.weights.semibold,
  },
  errorText: {
    marginTop: 5,
    fontSize: typography.sizes.helper,
    color: colors.error,
  },
});
