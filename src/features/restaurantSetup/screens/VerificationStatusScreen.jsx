import { StyleSheet, Text, View } from 'react-native';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import ScreenCardLayout from '../../../shared/components/ScreenCardLayout';
import VerificationRow from '../../../shared/components/VerificationRow';
import { colors } from '../../../shared/constants/colors';
import { routeNames } from '../../../shared/constants/routeNames';
import { typography } from '../../../shared/constants/typography';
import SetupProgress from '../components/SetupProgress';

const DEFAULT_VERIFICATION_DATA = {
  personalInfo: 'approved',
  uploadDocument: 'rejected',
  bankDetail: 'pending',
  rejectionReason: 'PAN number and photo mismatch',
};

/**
 * Step 2 ("Just Few More Steps" checklist) and Step 3 ("Almost Done" status)
 * driven by `mode` ('checklist' | 'status').
 */
export default function VerificationStatusScreen({
  navigation,
  route,
  mode: modeProp,
  completedSteps = { setup: true, documents: false, bank: false },
  verificationData = DEFAULT_VERIFICATION_DATA,
  onBack,
  onOpenSetup,
  onOpenDocuments,
  onOpenBank,
  onSubmitChecklist,
  onGoToDashboard,
}) {
  const mode = modeProp || route?.params?.mode || 'checklist';
  const isChecklist = mode === 'checklist';

  const allChecklistDone =
    Boolean(completedSteps.setup) &&
    Boolean(completedSteps.documents) &&
    Boolean(completedSteps.bank);

  const allApproved =
    verificationData.personalInfo === 'approved' &&
    verificationData.uploadDocument === 'approved' &&
    verificationData.bankDetail === 'approved';

  const hasRejection =
    verificationData.personalInfo === 'rejected' ||
    verificationData.uploadDocument === 'rejected' ||
    verificationData.bankDetail === 'rejected';

  const handleGoBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigation?.goBack?.();
  };

  if (isChecklist) {
    return (
      <ScreenCardLayout
        onBack={handleGoBack}
        headerSlot={<SetupProgress currentStep={2} />}
      >
        <Text style={styles.title}>Just Few More Steps</Text>
        <Text style={styles.subtitle}>
          Complete your registration and start receiving orders
        </Text>

        <Text style={styles.sectionTitle}>Verification Documents</Text>

        <VerificationRow
          title="Restaurant Setup"
          leadingStatus={completedSteps.setup ? 'completed' : 'none'}
          onPress={() => {
            if (onOpenSetup) {
              onOpenSetup();
            } else {
              navigation?.navigate?.(routeNames.RESTAURANT_SETUP);
            }
          }}
        />

        <VerificationRow
          title="Upload Document"
          leadingStatus={completedSteps.documents ? 'completed' : 'none'}
          onPress={() => {
            if (onOpenDocuments) {
              onOpenDocuments();
            } else {
              navigation?.navigate?.(routeNames.UPLOAD_DOCUMENTS);
            }
          }}
        />

        <VerificationRow
          title="Bank Detail"
          leadingStatus={completedSteps.bank ? 'completed' : 'none'}
          onPress={() => {
            if (onOpenBank) {
              onOpenBank();
            } else {
              navigation?.navigate?.(routeNames.BANK_DETAILS);
            }
          }}
        />

        <PrimaryButton
          title="Submit"
          disabled={!allChecklistDone}
          onPress={() => {
            // TODO: integrate API to submit onboarding verification packet
            if (onSubmitChecklist) {
              onSubmitChecklist();
            } else {
              navigation?.navigate?.(routeNames.VERIFICATION_STATUS, {
                mode: 'status',
              });
            }
          }}
          style={styles.bottomButton}
        />
      </ScreenCardLayout>
    );
  }

  return (
    <ScreenCardLayout
      onBack={handleGoBack}
      headerSlot={<SetupProgress currentStep={3} />}
    >
      <Text style={styles.title}>Almost Done</Text>
      <Text style={styles.subtitle}>We are verifying for you to start</Text>

      <Text style={styles.sectionTitle}>Verification Documents</Text>

      <VerificationRow
        title="Personal Information"
        leadingStatus={verificationData.personalInfo}
        badgeStatus={verificationData.personalInfo}
        onPress={onOpenSetup}
      />

      <VerificationRow
        title="Upload Document"
        leadingStatus={verificationData.uploadDocument}
        badgeStatus={verificationData.uploadDocument}
        onPress={() => {
          if (onOpenDocuments) {
            onOpenDocuments();
          } else {
            navigation?.navigate?.(routeNames.UPLOAD_DOCUMENTS);
          }
        }}
      />

      <VerificationRow
        title="Bank Detail"
        leadingStatus={verificationData.bankDetail}
        badgeStatus={verificationData.bankDetail}
        onPress={() => {
          if (onOpenBank) {
            onOpenBank();
          } else {
            navigation?.navigate?.(routeNames.BANK_DETAILS);
          }
        }}
      />

      {hasRejection && verificationData.rejectionReason ? (
        <View style={styles.rejectionCard}>
          <Text style={styles.rejectionTitle}>Rejection reason</Text>
          <Text style={styles.rejectionBody}>
            {verificationData.rejectionReason}
          </Text>
        </View>
      ) : null}

      <PrimaryButton
        title="Go to Dashboard"
        disabled={!allApproved}
        onPress={() => {
          if (onGoToDashboard) {
            onGoToDashboard();
          } else {
            navigation?.navigate?.(routeNames.REGISTRATION_SUCCESS);
          }
        }}
        style={styles.bottomButton}
      />
    </ScreenCardLayout>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: typography.sizes.title,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    letterSpacing: -0.3,
  },
  subtitle: {
    marginTop: 4,
    marginBottom: 22,
    fontSize: typography.sizes.subtitle,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  sectionTitle: {
    fontSize: typography.sizes.sectionTitle,
    fontWeight: typography.weights.medium,
    color: colors.textPrimary,
    marginBottom: 14,
  },
  rejectionCard: {
    marginTop: 4,
    marginBottom: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.uploadBorder,
    backgroundColor: colors.cardBg,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  rejectionTitle: {
    fontSize: typography.sizes.label,
    fontWeight: typography.weights.semibold,
    color: colors.textPrimary,
    marginBottom: 6,
  },
  rejectionBody: {
    fontSize: typography.sizes.input,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  bottomButton: {
    marginTop: 18,
  },
});
