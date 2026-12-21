import { useState } from 'react';
import { StyleSheet, Text } from 'react-native';
import CheckboxRow from '../../../shared/components/CheckboxRow';
import FormField from '../../../shared/components/FormField';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import ScreenCardLayout from '../../../shared/components/ScreenCardLayout';
import SelectField from '../../../shared/components/SelectField';
import { colors } from '../../../shared/constants/colors';
import { typography } from '../../../shared/constants/typography';
import {
  doAccountNumbersMatch,
  isNonEmpty,
  isValidIFSC,
} from '../../../shared/utils/validators';

const BANK_OPTIONS = [
  'State Bank of India',
  'HDFC Bank',
  'ICICI Bank',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Punjab National Bank',
];

const ACCOUNT_TYPES = ['Savings Account', 'Current Account'];

/**
 * Bank Detail Screen — collects payout bank account details.
 */
export default function BankDetailsScreen({
  navigation,
  onBack,
  onProceedSuccess,
}) {
  const [holderName, setHolderName] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [confirmAccountNumber, setConfirmAccountNumber] = useState('');
  const [ifsc, setIfsc] = useState('');
  const [bankName, setBankName] = useState('');
  const [accountType, setAccountType] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!isNonEmpty(holderName)) {
      nextErrors.holderName = 'Account Holder Name is required';
    }
    if (!isNonEmpty(accountNumber) || accountNumber.length < 9) {
      nextErrors.accountNumber = 'Enter a valid bank account number';
    }
    if (!doAccountNumbersMatch(accountNumber, confirmAccountNumber)) {
      nextErrors.confirmAccountNumber = 'Account numbers do not match';
    }
    if (!isValidIFSC(ifsc)) {
      nextErrors.ifsc = 'Enter a valid 11-character IFSC code';
    }
    if (!isNonEmpty(bankName)) {
      nextErrors.bankName = 'Please select your bank';
    }
    if (!isNonEmpty(accountType)) {
      nextErrors.accountType = 'Please select account type';
    }
    if (!confirmed) {
      nextErrors.confirmed = 'Please confirm that your bank details are accurate';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) {
      return;
    }
    // TODO: integrate API to save bank payout details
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
      <Text style={styles.title}>Bank Detail</Text>
      <Text style={styles.subtitle}>
        Enter your bank details to receive your payouts
      </Text>

      <FormField
        label="Account Holder Name"
        required
        value={holderName}
        onChangeText={(text) => {
          setHolderName(text);
          clearError('holderName');
        }}
        placeholder="Enter full name as registered with bank"
        error={errors.holderName}
        autoCapitalize="words"
      />

      <FormField
        label="Account Number"
        required
        value={accountNumber}
        onChangeText={(text) => {
          setAccountNumber(text.replace(/[^0-9]/g, ''));
          clearError('accountNumber');
        }}
        placeholder="Enter bank account number"
        keyboardType="number-pad"
        error={errors.accountNumber}
      />

      <FormField
        label="Confirm Account Number"
        required
        value={confirmAccountNumber}
        onChangeText={(text) => {
          setConfirmAccountNumber(text.replace(/[^0-9]/g, ''));
          clearError('confirmAccountNumber');
        }}
        placeholder="Re-enter account number"
        keyboardType="number-pad"
        error={errors.confirmAccountNumber}
      />

      <FormField
        label="IFSC Code"
        required
        value={ifsc}
        onChangeText={(text) => {
          setIfsc(text.toUpperCase());
          clearError('ifsc');
        }}
        placeholder="e.g. SBIN0001234"
        autoCapitalize="characters"
        maxLength={11}
        error={errors.ifsc}
      />

      <SelectField
        label="Bank Name"
        required
        value={bankName}
        placeholder="Select your bank"
        options={BANK_OPTIONS}
        onSelect={(item) => {
          setBankName(item);
          clearError('bankName');
        }}
        error={errors.bankName}
      />

      <SelectField
        label="Account Type"
        required
        value={accountType}
        placeholder="Select account type"
        options={ACCOUNT_TYPES}
        onSelect={(item) => {
          setAccountType(item);
          clearError('accountType');
        }}
        error={errors.accountType}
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
});
