import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CREAM = '#FFF8F0';
const CORAL = '#FF563F';
const CHARCOAL = '#222226';
const MUTED_GREY = '#5C5A5E';
const WHITE = '#FFFFFF';

const STOREFRONT_IMAGE = require('./onboarding_storefront.png');
const STOREFRONT_ASPECT = 583 / 404;

/**
 * Screen 4 — Restaurant Welcome / Get Started.
 * Displays heading, storefront illustration resting above the bottom white
 * rounded panel, "Get Started" CTA, and "Sign Up" link.
 */
export default function WelcomeStartView({ onGetStarted, onSignUp }) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isCompact = height < 700;
  const headingSize = width < 360 ? 29 : 34;
  const topPadding = Math.max(
    insets.top + (isCompact ? 24 : 32),
    Math.round(height * 0.11),
  );

  const targetImageWidth = Math.round(width * 0.9);
  const maxImageHeight = Math.round(height * (isCompact ? 0.35 : 0.39));
  const rawImageHeight = Math.round(targetImageWidth / STOREFRONT_ASPECT);
  const finalImageHeight = Math.min(rawImageHeight, maxImageHeight);
  const finalImageWidth =
    finalImageHeight < rawImageHeight
      ? Math.round(finalImageHeight * STOREFRONT_ASPECT)
      : targetImageWidth;

  return (
    <View style={[styles.container, { width, paddingTop: topPadding }]}>
      <View style={styles.textSection}>
        <Text
          style={[
            styles.heading,
            { fontSize: headingSize, lineHeight: headingSize + 9 },
          ]}
        >
          {'Your Restaurant\njourney starts here!'}
        </Text>
        <Text style={styles.subtitle}>
          {'Lets get you set up and ready to\nreceive orders'}
        </Text>
      </View>

      <View style={styles.illustrationWrapper}>
        <Image
          source={STOREFRONT_IMAGE}
          style={{ width: finalImageWidth, height: finalImageHeight }}
          resizeMode="contain"
        />
      </View>

      <View
        style={[
          styles.bottomPanel,
          { paddingBottom: Math.max(insets.bottom + 18, 28) },
        ]}
      >
        <Pressable
          style={({ pressed }) => [
            styles.primaryButton,
            pressed && styles.primaryButtonPressed,
          ]}
          onPress={onGetStarted}
          accessibilityRole="button"
          accessibilityLabel="Get Started"
        >
          <Text style={styles.primaryButtonText}>Get Started</Text>
        </Pressable>

        <View style={styles.signUpRow}>
          <Text style={styles.signUpPrompt}>{"Don't have an account? "}</Text>
          <Pressable
            onPress={onSignUp}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Sign Up"
          >
            <Text style={styles.signUpLink}>Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: CREAM,
    justifyContent: 'space-between',
  },
  textSection: {
    paddingHorizontal: 28,
  },
  heading: {
    fontWeight: '700',
    color: CHARCOAL,
    letterSpacing: -0.6,
  },
  subtitle: {
    marginTop: 14,
    fontSize: 16,
    lineHeight: 23,
    color: MUTED_GREY,
    fontWeight: '400',
  },
  illustrationWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 10,
  },
  bottomPanel: {
    backgroundColor: WHITE,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 24,
    paddingTop: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButton: {
    height: 52,
    borderRadius: 12,
    backgroundColor: CORAL,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonPressed: {
    opacity: 0.9,
  },
  primaryButtonText: {
    color: WHITE,
    fontSize: 16,
    fontWeight: '600',
  },
  signUpRow: {
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  signUpPrompt: {
    fontSize: 14.5,
    color: CHARCOAL,
    fontWeight: '400',
  },
  signUpLink: {
    fontSize: 14.5,
    color: CORAL,
    fontWeight: '600',
  },
});
