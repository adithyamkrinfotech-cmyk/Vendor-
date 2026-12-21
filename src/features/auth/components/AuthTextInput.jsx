import { StyleSheet, Text, TextInput, View } from 'react-native';

const CORAL = '#FF5543';
const CHARCOAL = '#28282B';
const MUTED_GREY = '#777777';
const BORDER_DEFAULT = '#E5E5E5';
const BORDER_ERROR = '#D9534F';
const HELPER_BG = '#F1F5FB';

/**
 * Reusable authentication text input with required asterisk label,
 * optional info helper banner, and error/link support.
 */
export default function AuthTextInput({
  label,
  required = false,
  value,
  onChangeText,
  placeholder,
  helperText,
  showHelper = false,
  errorText,
  actionLinkText,
  onPressActionLink,
  onFocus,
  onBlur,
  keyboardType = 'default',
  autoCapitalize = 'none',
}) {
  const hasError = Boolean(errorText);

  return (
    <View style={styles.container}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required ? <Text style={styles.asterisk}> *</Text> : null}
        </Text>
      ) : null}

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={MUTED_GREY}
        onFocus={onFocus}
        onBlur={onBlur}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        style={[styles.input, hasError && styles.inputError]}
      />

      {hasError ? (
        <View style={styles.errorWrapper}>
          <Text style={styles.errorText}>{errorText}</Text>
          {actionLinkText ? (
            <Text
              style={styles.actionLink}
              onPress={onPressActionLink}
              accessibilityRole="link"
            >
              {actionLinkText}
            </Text>
          ) : null}
        </View>
      ) : showHelper && helperText ? (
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
    width: '100%',
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    color: CHARCOAL,
    marginBottom: 8,
  },
  asterisk: {
    color: CORAL,
  },
  input: {
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: BORDER_DEFAULT,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    fontSize: 14,
    color: CHARCOAL,
  },
  inputError: {
    borderColor: BORDER_ERROR,
  },
  helperContainer: {
    marginTop: 8,
    backgroundColor: HELPER_BG,
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoIconCircle: {
    width: 15,
    height: 15,
    borderRadius: 7.5,
    borderWidth: 1.2,
    borderColor: CHARCOAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoIconText: {
    fontSize: 10,
    fontWeight: '700',
    color: CHARCOAL,
    lineHeight: 12,
  },
  helperText: {
    marginLeft: 8,
    fontSize: 12,
    color: CHARCOAL,
    flexShrink: 1,
  },
  errorWrapper: {
    marginTop: 8,
  },
  errorText: {
    fontSize: 12.5,
    lineHeight: 17,
    color: BORDER_ERROR,
  },
  actionLink: {
    marginTop: 4,
    fontSize: 12.5,
    fontWeight: '500',
    color: CHARCOAL,
    textDecorationLine: 'underline',
  },
});
