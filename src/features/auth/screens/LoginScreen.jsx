import { useCallback, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AuthTextInput from '../components/AuthTextInput';
import SplashClocheLogo from '../components/SplashClocheLogo';

const PEACH_BG = '#FCEDE4';
const CARD_BG = '#FFFFFF';
const CORAL = '#FF5543';
const CHARCOAL = '#28282B';
const SECONDARY_TEXT = '#6E7175';
const DISABLED_BG = '#EEEEEE';
const DISABLED_TEXT = '#C5C5C5';

const UNRECOGNISED_EMAIL_ERROR =
  'Email ID is not recognised. Use a registered email / phone number to login.';

/**
 * Welcome / Login Screen (States 1, 2, and 3).
 *
 * State 1: Empty input -> Proceed button disabled.
 * State 2: Focused input -> Helper banner displayed, Proceed enabled on input.
 * State 3: Unrecognised account -> Error border, message, and Register Now link.
 *
 * Pending API integration:
 * - Account lookup is currently mocked locally for UI verification.
 */
export default function LoginScreen({
  navigation,
  onProceed,
  onRegister,
  initialIdentifier = '',
}) {
  const insets = useSafeAreaInsets();
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [isFocused, setIsFocused] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const trimmedValue = identifier.trim();
  const isProceedEnabled = trimmedValue.length > 0;

  const handleChangeText = useCallback((text) => {
    setIdentifier(text);
    setErrorMessage('');
  }, []);

  const handleRegister = useCallback(() => {
    if (onRegister) {
      onRegister();
      return;
    }
    navigation?.navigate?.('RestaurantSetup');
  }, [navigation, onRegister]);

  const handleProceed = useCallback(() => {
    if (!isProceedEnabled) {
      return;
    }

    // Pending API integration: simulate unrecognised email check locally
    const looksLikeUnregisteredEmail =
      trimmedValue.toLowerCase() === 'ayush@gmail.com' ||
      (trimmedValue.includes('@') && !trimmedValue.includes('.'));

    if (looksLikeUnregisteredEmail) {
      setErrorMessage(UNRECOGNISED_EMAIL_ERROR);
      return;
    }

    setErrorMessage('');
    if (onProceed) {
      onProceed(trimmedValue);
      return;
    }
    navigation?.navigate?.('VerifyOTP', { identifier: trimmedValue });
  }, [isProceedEnabled, navigation, onProceed, trimmedValue]);

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor={PEACH_BG}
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
          <View style={styles.card}>
            <View style={styles.logoWrapper}>
              <SplashClocheLogo scale={0.94} />
            </View>

            <Text style={styles.heading}>Welcome!</Text>
            <Text style={styles.subheading}>
              Login and start exploring your location
            </Text>

            <AuthTextInput
              label="Email ID / Phone Number"
              required
              value={identifier}
              onChangeText={handleChangeText}
              placeholder="Enter Email or Phone Number"
              helperText="Enter registered Email ID / Phone Number"
              showHelper={isFocused && !errorMessage}
              errorText={errorMessage}
              actionLinkText={errorMessage ? 'Click here to Register Now' : ''}
              onPressActionLink={handleRegister}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              keyboardType="email-address"
            />

            <Pressable
              style={({ pressed }) => [
                styles.proceedButton,
                isProceedEnabled
                  ? styles.proceedButtonEnabled
                  : styles.proceedButtonDisabled,
                pressed && isProceedEnabled && styles.buttonPressed,
              ]}
              onPress={handleProceed}
              disabled={!isProceedEnabled}
              accessibilityRole="button"
              accessibilityLabel="Proceed"
            >
              <Text
                style={[
                  styles.proceedButtonText,
                  isProceedEnabled
                    ? styles.proceedTextEnabled
                    : styles.proceedTextDisabled,
                ]}
              >
                Proceed
              </Text>
            </Pressable>

            <Text style={styles.noAccountText}>Do not have an account?</Text>

            <Pressable
              style={({ pressed }) => [
                styles.registerButton,
                pressed && styles.buttonPressed,
              ]}
              onPress={handleRegister}
              accessibilityRole="button"
              accessibilityLabel="Register Now"
            >
              <Text style={styles.registerButtonText}>Register Now</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: PEACH_BG,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  card: {
    backgroundColor: CARD_BG,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingTop: 32,
    paddingBottom: 28,
  },
  logoWrapper: {
    alignItems: 'center',
    marginBottom: 26,
  },
  heading: {
    fontSize: 28,
    fontWeight: '600',
    color: CHARCOAL,
    letterSpacing: -0.4,
  },
  subheading: {
    marginTop: 6,
    marginBottom: 22,
    fontSize: 14,
    lineHeight: 20,
    color: SECONDARY_TEXT,
  },
  proceedButton: {
    marginTop: 22,
    height: 46,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  proceedButtonDisabled: {
    backgroundColor: DISABLED_BG,
  },
  proceedButtonEnabled: {
    backgroundColor: CORAL,
  },
  proceedButtonText: {
    fontSize: 15,
    fontWeight: '600',
  },
  proceedTextDisabled: {
    color: DISABLED_TEXT,
  },
  proceedTextEnabled: {
    color: '#FFFFFF',
  },
  noAccountText: {
    marginTop: 22,
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  registerButton: {
    height: 46,
    borderRadius: 10,
    backgroundColor: CARD_BG,
    borderWidth: 1,
    borderColor: CORAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  registerButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: CHARCOAL,
  },
  buttonPressed: {
    opacity: 0.88,
  },
});
