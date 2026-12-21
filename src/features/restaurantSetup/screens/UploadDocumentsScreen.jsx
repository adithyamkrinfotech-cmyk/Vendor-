import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import CheckboxRow from '../../../shared/components/CheckboxRow';
import FormField from '../../../shared/components/FormField';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import ScreenCardLayout from '../../../shared/components/ScreenCardLayout';
import { colors } from '../../../shared/constants/colors';
import { typography } from '../../../shared/constants/typography';
import {
  isNonEmpty,
  isValidGSTIN,
  isValidPAN,
} from '../../../shared/utils/validators';
import DocumentUploadCard from '../components/DocumentUploadCard';

/**
 * Small coral shield icon for the security/privacy note.
 */
function ShieldNoteIcon() {
  return (
    <View style={styles.shield}>
      <Text style={styles.shieldMark}>!</Text>
    </View>
  );
}

/**
 * Upload Document Screen — registration number, GSTIN, PAN, and document uploads.
 */
export default function UploadDocumentsScreen({
  navigation,
  onBack,
  onProceedSuccess,
}) {
  const [regNumber, setRegNumber] = useState('');
  const [regDocName, setRegDocName] = useState('');
  const [gstin, setGstin] = useState('');
  const [pan, setPan] = useState('');
  const [panDocName, setPanDocName] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!isNonEmpty(regNumber)) {
      nextErrors.regNumber = 'Registration Number is required';
    }
    if (!isNonEmpty(regDocName)) {
      nextErrors.regDoc = 'Registration document is required';
    }
    if (!isValidGSTIN(gstin)) {
      nextErrors.gstin = 'Enter a valid 15-character GSTIN';
    }
    if (!isValidPAN(pan)) {
      nextErrors.pan = 'Enter a valid 10-character Business PAN';
    }
    if (!isNonEmpty(panDocName)) {
      nextErrors.panDoc = 'PAN document is required';
    }
    if (!confirmed) {
      nextErrors.confirmed = 'Please confirm that your documents are accurate';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) {
      return;
    }
    // TODO: integrate API to upload registration and PAN documents
    if (onProceedSuccess) {
      onProceedSuccess();
      return;
    }
    navigation?.goBack?.();
  };

  const handleGoBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigation?.goBack?.();
  };

  return (
    <ScreenCardLayout onBack={handleGoBack}>
      <Text style={styles.title}>Upload Document</Text>
      <Text style={styles.subtitle}>
        Verify your business and start receiving orders
      </Text>

      <FormField
        label="Registration Number"
        required
        value={regNumber}
        onChangeText={(text) => {
          setRegNumber(text);
          clearError('regNumber');
        }}
        placeholder="Enter business registration number here"
        error={errors.regNumber}
        autoCapitalize="characters"
      />

      <DocumentUploadCard
        label="Upload document"
        required
        fileName={regDocName}
        onPick={() => {
          // TODO: integrate image picker
          setRegDocName('business_registration.pdf');
          clearError('regDoc');
        }}
        error={errors.regDoc}
      />

      <FormField
        label="GSTIN"
        required
        value={gstin}
        onChangeText={(text) => {
          setGstin(text.toUpperCase());
          clearError('gstin');
        }}
        placeholder="Enter GSTIN, if applicable"
        helperText="Optional where not applicable"
        error={errors.gstin}
        autoCapitalize="characters"
        maxLength={15}
      />

      <FormField
        label="Business PAN"
        required
        value={pan}
        onChangeText={(text) => {
          setPan(text.toUpperCase());
          clearError('pan');
        }}
        placeholder="Enter business PAN number here"
        error={errors.pan}
        autoCapitalize="characters"
        maxLength={10}
      />

      <DocumentUploadCard
        label="Upload document"
        required
        fileName={panDocName}
        onPick={() => {
          // TODO: integrate image picker
          setPanDocName('business_pan.jpg');
          clearError('panDoc');
        }}
        error={errors.panDoc}
      />

      <CheckboxRow
        checked={confirmed}
        onToggle={() => {
          setConfirmed((prev) => !prev);
          clearError('confirmed');
        }}
        error={errors.confirmed}
      >
        <Text style={styles.confirmText}>
          {
            'I confirm that the personal details and documents submitted are accurate and belong to me.'
          }
          <Text style={styles.asterisk}> *</Text>
        </Text>
      </CheckboxRow>

      <View style={styles.privacyRow}>
        <ShieldNoteIcon />
        <Text style={styles.privacyText}>
          {
            'Your documents will be handled securely and used for identity verification in accordance with our '
          }
          <Text style={styles.privacyBold}>Privacy Policy.</Text>
        </Text>
      </View>

      <PrimaryButton title="Proceed" onPress={handleProceed} />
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
    marginBottom: 18,
    fontSize: typography.sizes.subtitle,
    lineHeight: 19,
    color: colors.textSecondary,
  },
  confirmText: {
    fontSize: typography.sizes.helper,
    lineHeight: 18,
    color: colors.textPrimary,
  },
  asterisk: {
    color: colors.primary,
  },
  privacyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  shield: {
    width: 16,
    height: 18,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    borderTopLeftRadius: 3,
    borderTopRightRadius: 3,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  shieldMark: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    color: colors.white,
  },
  privacyText: {
    flex: 1,
    fontSize: typography.sizes.helper,
    lineHeight: 17,
    color: colors.textSecondary,
  },
  privacyBold: {
    color: colors.textPrimary,
    fontWeight: typography.weights.semibold,
  },
});
