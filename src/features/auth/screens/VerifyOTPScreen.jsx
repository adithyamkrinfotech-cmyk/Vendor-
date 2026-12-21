import { useCallback, useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../../../shared/constants/colors';
import { typography } from '../../../shared/constants/typography';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import SplashClocheLogo from '../components/SplashClocheLogo';

const OTP_LENGTH = 4;
const INITIAL_SECONDS = 60;
const INITIAL_REQUESTS = 4;

function formatTimer(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function EditIcon() {
  return (
    <View style={styles.editIconBox}>
      <View style={styles.editIconPencil} />
    </View>
  );
}

/**
 * Verify OTP Screen.
 * Supports both full-screen auth mode (with logo) and transparent modal
 * overlay mode (`asModalOverlay={true}`) from RestaurantSetupScreen.
 */
export default function VerifyOTPScreen({
  navigation,
  route,
  phoneNumber,
  asModalOverlay = false,
  submitLabel = 'Login',
  onEditPhone,
  onVerifySuccess,
}) {
  const insets = useSafeAreaInsets();
  const displayContact =
    phoneNumber || route?.params?.identifier || '+91 8943705339';

  const [otpDigits, setOtpDigits] = useState(['', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS);
  const [requestsRemaining, setRequestsRemaining] = useState(INITIAL_REQUESTS);

  const inputRefs = useRef([]);

  useEffect(() => {
    if (secondsLeft <= 0) {
      return undefined;
    }
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [secondsLeft]);

  const isOtpComplete = otpDigits.every((digit) => digit.length === 1);

  const handleOtpChange = useCallback(
    (text, index) => {
      const cleaned = text.replace(/[^0-9]/g, '');

      if (cleaned.length > 1) {
        const nextDigits = [...otpDigits];
        for (let offset = 0; offset < OTP_LENGTH - index; offset += 1) {
          if (cleaned[offset]) {
            nextDigits[index + offset] = cleaned[offset];
          }
        }
        setOtpDigits(nextDigits);
        const targetIndex = Math.min(index + cleaned.length, OTP_LENGTH - 1);
        inputRefs.current[targetIndex]?.focus();
        return;
      }

      const nextDigits = [...otpDigits];
      nextDigits[index] = cleaned;
      setOtpDigits(nextDigits);

      if (cleaned && index < OTP_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    },
    [otpDigits],
  );

  const handleKeyPress = useCallback(
    (event, index) => {
      if (event.nativeEvent.key === 'Backspace' && !otpDigits[index] && index > 0) {
        const nextDigits = [...otpDigits];
        nextDigits[index - 1] = '';
        setOtpDigits(nextDigits);
        inputRefs.current[index - 1]?.focus();
      }
    },
    [otpDigits],
  );

  const handleResend = useCallback(() => {
    if (secondsLeft > 0 || requestsRemaining <= 0) {
      return;
    }
    // TODO: integrate API for OTP resend
    setRequestsRemaining((prev) => Math.max(0, prev - 1));
    setSecondsLeft(INITIAL_SECONDS);
  }, [requestsRemaining, secondsLeft]);

  const handleEditPhone = useCallback(() => {
    if (onEditPhone) {
      onEditPhone();
      return;
    }
    if (navigation?.canGoBack?.()) {
      navigation.goBack();
    } else {
      navigation?.navigate?.('Login');
    }
  }, [navigation, onEditPhone]);

  const handleSubmit = useCallback(() => {
    if (!isOtpComplete) {
      return;
    }
    const otpCode = otpDigits.join('');
    // TODO: integrate API for OTP verification
    onVerifySuccess?.(otpCode);
  }, [isOtpComplete, onVerifySuccess, otpDigits]);

  const cardContent = (
    <View style={styles.card}>
      {!asModalOverlay ? (
        <View style={styles.logoWrapper}>
          <SplashClocheLogo scale={0.94} />
        </View>
      ) : null}

      <Text style={asModalOverlay ? styles.modalHeading : styles.heading}>
        Verify OTP
      </Text>
      <Text style={styles.subheading}>
        We have sent an OTP to the verified email ID
      </Text>

      <View style={styles.contactRow}>
        <Text style={styles.contactText}>{displayContact}</Text>
        <Pressable
          style={styles.editButton}
          onPress={handleEditPhone}
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Edit Phone Number"
        >
          <EditIcon />
          <Text style={styles.editLinkText}>Edit Phone Number</Text>
        </Pressable>
      </View>

      <Text style={styles.otpLabel}>
        OTP <Text style={styles.asterisk}>*</Text>
      </Text>

      <View style={styles.otpRow}>
        {otpDigits.map((digit, index) => (
          <TextInput
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            value={digit}
            onChangeText={(text) => handleOtpChange(text, index)}
            onKeyPress={(event) => handleKeyPress(event, index)}
            keyboardType="number-pad"
            maxLength={index === 0 ? OTP_LENGTH : 1}
            textContentType="oneTimeCode"
            style={styles.otpBox}
            selectTextOnFocus
            accessibilityLabel={`OTP digit ${index + 1}`}
          />
        ))}
      </View>

      <View style={styles.resendRow}>
        <Text style={styles.resendPrompt}>{"Didn't receive OTP?"}</Text>
        <View style={styles.resendRight}>
          {secondsLeft > 0 ? (
            <Text style={styles.resendTimerText}>
              {`Resend in ${formatTimer(secondsLeft)}`}
            </Text>
          ) : (
            <Pressable
              onPress={handleResend}
              disabled={requestsRemaining <= 0}
              hitSlop={8}
              accessibilityRole="button"
              accessibilityLabel="Resend OTP"
            >
              <Text
                style={[
                  styles.resendActiveText,
                  requestsRemaining <= 0 && styles.resendDisabledText,
                ]}
              >
                Resend
              </Text>
            </Pressable>
          )}
          <Text style={styles.requestsRemainingText}>
            {`(${requestsRemaining} Requests Remaining)`}
          </Text>
        </View>
      </View>

      <PrimaryButton
        title={submitLabel}
        onPress={handleSubmit}
        disabled={!isOtpComplete}
        style={styles.submitButton}
      />
    </View>
  );

  if (asModalOverlay) {
    return (
      <KeyboardAvoidingView
        style={styles.modalBackdrop}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {cardContent}
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={colors.peachBg}
        translucent={false}
      />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: Math.max(insets.top + 16, 32),
              paddingBottom: Math.max(insets.bottom + 16, 32),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {cardContent}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.peachBg,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: colors.backdrop,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: colors.cardBg,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 26,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 26,
  },
  heading: {
    fontSize: typography.sizes.welcomeTitle,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    letterSpacing: -0.4,
  },
  modalHeading: {
    fontSize: typography.sizes.title,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  subheading: {
    marginTop: 6,
    fontSize: typography.sizes.subtitle,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  contactRow: {
    marginTop: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  contactText: {
    fontSize: typography.sizes.label,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editIconBox: {
    width: 12,
    height: 12,
    borderWidth: 1.2,
    borderColor: colors.primary,
    borderRadius: 2,
    marginRight: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editIconPencil: {
    width: 7,
    height: 1.5,
    backgroundColor: colors.primary,
    transform: [{ rotate: '-45deg' }, { translateX: 1.5 }, { translateY: -1.5 }],
  },
  editLinkText: {
    fontSize: typography.sizes.caption,
    fontWeight: typography.weights.medium,
    color: colors.primary,
    textDecorationLine: 'underline',
  },
  otpLabel: {
    marginTop: 22,
    marginBottom: 8,
    fontSize: typography.sizes.label,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
  },
  asterisk: {
    color: colors.primary,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
  otpBox: {
    flex: 1,
    height: 46,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.cardBg,
    textAlign: 'center',
    fontSize: typography.sizes.sectionTitle,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
  },
  resendRow: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  resendPrompt: {
    fontSize: typography.sizes.label,
    color: colors.textSecondary,
  },
  resendRight: {
    alignItems: 'flex-end',
  },
  resendTimerText: {
    fontSize: typography.sizes.label,
    color: colors.disabledText,
    fontWeight: typography.weights.medium,
  },
  resendActiveText: {
    fontSize: typography.sizes.label,
    color: colors.textPrimary,
    fontWeight: typography.weights.semibold,
  },
  resendDisabledText: {
    color: colors.disabledText,
  },
  requestsRemainingText: {
    marginTop: 3,
    fontSize: typography.sizes.helper,
    color: colors.textSecondary,
  },
  submitButton: {
    marginTop: 24,
  },
});
