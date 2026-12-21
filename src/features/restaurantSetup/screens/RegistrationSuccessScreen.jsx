import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import ScreenCardLayout from '../../../shared/components/ScreenCardLayout';
import VerificationRow from '../../../shared/components/VerificationRow';
import { colors } from '../../../shared/constants/colors';
import { typography } from '../../../shared/constants/typography';

/**
 * "Your All Set!" Registration Success Screen.
 */
export default function RegistrationSuccessScreen({
  navigation,
  onBack,
  onGoToDashboard,
}) {
  const handleGoBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigation?.goBack?.();
  };

  return (
    <ScreenCardLayout onBack={handleGoBack}>
      <View style={styles.heroContainer}>
        <View style={styles.outerRing}>
          <View style={styles.innerCircle}>
            <View style={styles.checkIcon} />
          </View>
        </View>

        <Text style={styles.title}>Your All Set!</Text>
        <Text style={styles.subtitle}>
          Your vendor account has been created successfully
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Verification Documents</Text>

      <VerificationRow
        title="Personal Information"
        leadingStatus="approved"
        badgeStatus="approved"
      />
      <VerificationRow
        title="Upload Document"
        leadingStatus="approved"
        badgeStatus="approved"
      />
      <VerificationRow
        title="Bank Detail"
        leadingStatus="approved"
        badgeStatus="approved"
      />

      <PrimaryButton
        title="Go to Dashboard"
        onPress={() => {
          // TODO: navigate to MainTabNavigator once RootNavigator integration is wired
          onGoToDashboard?.();
        }}
        style={styles.ctaButton}
      />
    </ScreenCardLayout>
  );
}

const styles = StyleSheet.create({
  heroContainer: {
    alignItems: 'center',
    paddingTop: 12,
    paddingBottom: 24,
  },
  outerRing: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.successRing,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  innerCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkIcon: {
    width: 28,
    height: 15,
    borderLeftWidth: 4,
    borderBottomWidth: 4,
    borderColor: colors.white,
    transform: [{ rotate: '-45deg' }, { translateY: -2 }],
  },
  title: {
    fontSize: typography.sizes.title,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    marginTop: 8,
    fontSize: typography.sizes.subtitle,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: typography.sizes.sectionTitle,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  ctaButton: {
    marginTop: 18,
  },
});
