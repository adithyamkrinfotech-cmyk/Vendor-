import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '../constants/colors';
import { typography } from '../constants/typography';

/**
 * Generic form input field with label, optional required asterisk,
 * prefix (e.g. +91), right action link (e.g. Verify), info strip, and error text.
 */
export default function FormField({
  label,
  required = false,
  value,
  onChangeText,
  placeholder,
  prefix,
  rightActionText,
  rightActionActive = false,
  onPressRightAction,
  helperText,
  error,
  keyboardType = 'default',
  autoCapitalize = 'none',
  maxLength,
  multiline = false,
}) {
  const hasError = Boolean(error);

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.asterisk}> *</Text> : null}
        </Text>
      ) : null}

      <View
        style={[
          styles.inputWrapper,
          multiline && styles.multilineWrapper,
          hasError && styles.inputError,
        ]}
      >
        {prefix ? (
          <View style={styles.prefixContainer}>
            <Text style={styles.prefixText}>{prefix}</Text>
            <View style={styles.prefixDivider} />
          </View>
        ) : null}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          maxLength={maxLength}
          multiline={multiline}
          style={[styles.input, multiline && styles.multilineInput]}
        />

        {rightActionText ? (
          <Pressable
            onPress={onPressRightAction}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={rightActionText}
          >
            <Text
              style={[
                styles.rightActionText,
                rightActionActive && styles.rightActionActive,
              ]}
            >
              {rightActionText}
            </Text>
          </Pressable>
        ) : null}
      </View>

      {hasError ? <Text style={styles.errorText}>{error}</Text> : null}

      {!hasError && helperText ? (
        <View style={styles.helperContainer}>
          <View style={styles.infoIconCircle}>
            <Text style={styles.infoIconText}>i</Text>
          </View>
          <Text style={styles.helperText}>{helperText}</Text>
        </View>
      ) : null}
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
    marginBottom: 6,
  },
  asterisk: {
    color: colors.primary,
  },
  inputWrapper: {
    minHeight: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBg,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  multilineWrapper: {
    minHeight: 56,
    paddingVertical: 8,
    alignItems: 'flex-start',
  },
  inputError: {
    borderColor: colors.error,
  },
  prefixContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  prefixText: {
    fontSize: typography.sizes.input,
    color: colors.textMuted,
  },
  prefixDivider: {
    width: 1,
    height: 18,
    backgroundColor: colors.border,
    marginLeft: 10,
  },
  input: {
    flex: 1,
    fontSize: typography.sizes.input,
    color: colors.textPrimary,
    paddingVertical: 8,
  },
  multilineInput: {
    textAlignVertical: 'top',
  },
  rightActionText: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.medium,
    color: colors.textMuted,
    marginLeft: 8,
  },
  rightActionActive: {
    color: colors.primary,
  },
  errorText: {
    marginTop: 5,
    fontSize: typography.sizes.helper,
    color: colors.error,
  },
  helperContainer: {
    marginTop: 6,
    backgroundColor: colors.infoBg,
    borderRadius: 6,
    paddingVertical: 7,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 1.2,
    borderColor: colors.textPrimary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    fontSize: 9.5,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    lineHeight: 11,
  },
  helperText: {
    marginLeft: 8,
    fontSize: typography.sizes.helper,
    color: colors.textPrimary,
    flexShrink: 1,
  },
});
