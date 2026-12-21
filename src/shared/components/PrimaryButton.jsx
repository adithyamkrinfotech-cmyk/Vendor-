import { Pressable, StyleSheet, Text } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

/**
 * Reusable primary or outlined full-width button.
 */
export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  variant = 'primary',
  style,
}) {
  const isOutlined = variant === 'outlined';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      style={({ pressed }) => [
        styles.base,
        isOutlined
          ? styles.outlined
          : disabled
            ? styles.primaryDisabled
            : styles.primaryEnabled,
        pressed && !disabled && styles.pressed,
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          isOutlined
            ? styles.outlinedText
            : disabled
              ? styles.disabledText
              : styles.enabledText,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  primaryEnabled: {
    backgroundColor: colors.primary,
  },
  primaryDisabled: {
    backgroundColor: colors.disabledBg,
  },
  outlined: {
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  pressed: {
    opacity: 0.88,
  },
  text: {
    fontSize: typography.sizes.button,
    fontWeight: typography.weights.semibold,
  },
  enabledText: {
    color: colors.white,
  },
  disabledText: {
    color: colors.disabledText,
  },
  outlinedText: {
    color: colors.textPrimary,
    fontWeight: typography.weights.medium,
  },
});
