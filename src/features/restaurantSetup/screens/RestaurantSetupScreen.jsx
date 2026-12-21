import { useState } from 'react';
import { Modal, StyleSheet, Text } from 'react-native';
import CheckboxRow from '../../../shared/components/CheckboxRow';
import FormField from '../../../shared/components/FormField';
import PrimaryButton from '../../../shared/components/PrimaryButton';
import ScreenCardLayout from '../../../shared/components/ScreenCardLayout';
import SelectField from '../../../shared/components/SelectField';
import { colors } from '../../../shared/constants/colors';
import { routeNames } from '../../../shared/constants/routeNames';
import { typography } from '../../../shared/constants/typography';
import {
  isNonEmpty,
  isValidEmail,
  isValidPhone,
} from '../../../shared/utils/validators';
import VerifyOTPScreen from '../../auth/screens/VerifyOTPScreen';
import DocumentUploadCard from '../components/DocumentUploadCard';
import SetupProgress from '../components/SetupProgress';

const RESTAURANT_TYPES = [
  'Fine Dining',
  'Casual Dining',
  'Quick Service (QSR)',
  'Cloud Kitchen',
  'Cafe & Bakery',
  'Food Truck',
];

/**
 * Step 1 of 3 — Restaurant Setup form with phone OTP verification modal.
 */
export default function RestaurantSetupScreen({
  navigation,
  onBack,
  onProceedSuccess,
}) {
  const [businessName, setBusinessName] = useState('');
  const [cuisineType, setCuisineType] = useState('');
  const [restaurantType, setRestaurantType] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [agreed, setAgreed] = useState(false);

  const [phoneVerified, setPhoneVerified] = useState(false);
  const [otpModalVisible, setOtpModalVisible] = useState(false);
  const [errors, setErrors] = useState({});

  const clearError = (field) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleOpenVerify = () => {
    if (!isValidPhone(phone)) {
      setErrors((prev) => ({
        ...prev,
        phone: 'Enter a valid 10-digit phone number to verify',
      }));
      return;
    }
    clearError('phone');
    setOtpModalVisible(true);
  };

  const handlePickPhoto = () => {
    // TODO: integrate image picker
    setPhotoName('restaurant_front.jpg');
    clearError('photo');
  };

  const validate = () => {
    const nextErrors = {};
    if (!isNonEmpty(businessName)) {
      nextErrors.businessName = 'Legal Business Name is required';
    }
    if (!isNonEmpty(cuisineType)) {
      nextErrors.cuisineType = 'Cuisine Type is Required To Proceed';
    }
    if (!isNonEmpty(restaurantType)) {
      nextErrors.restaurantType = 'Please select a restaurant type';
    }
    if (!isNonEmpty(ownerName)) {
      nextErrors.ownerName = 'Owner Name is required';
    }
    if (!isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email ID';
    }
    if (!isValidPhone(phone)) {
      nextErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!isNonEmpty(address)) {
      nextErrors.address = 'Address is required';
    }
    if (!isNonEmpty(photoName)) {
      nextErrors.photo = 'Restaurant photo is required';
    }
    if (!agreed) {
      nextErrors.agreed = 'Please accept Terms of Use and Privacy Policy';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceed = () => {
    if (!validate()) {
      return;
    }
    // TODO: integrate API to save restaurant setup details
    if (onProceedSuccess) {
      onProceedSuccess();
      return;
    }
    navigation?.navigate?.(routeNames.VERIFICATION_STATUS, {
      mode: 'checklist',
    });
  };

  const handleGoBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    navigation?.goBack?.();
  };

  return (
    <ScreenCardLayout
      onBack={handleGoBack}
      headerSlot={<SetupProgress currentStep={1} />}
    >
      <Text style={styles.title}>Restaurant Setup</Text>
      <Text style={styles.subtitle}>
        {"Let's set up your restaurant details to get you started"}
      </Text>

      <FormField
        label="Legal Business Name"
        required
        value={businessName}
        onChangeText={(text) => {
          setBusinessName(text);
          clearError('businessName');
        }}
        placeholder="Enter registered business name here"
        error={errors.businessName}
        autoCapitalize="words"
      />

      <FormField
        label="Cuisine Type"
        required
        value={cuisineType}
        onChangeText={(text) => {
          setCuisineType(text);
          clearError('cuisineType');
        }}
        placeholder=""
        error={errors.cuisineType}
        autoCapitalize="words"
      />

      <SelectField
        label="Restaurant Type"
        required
        value={restaurantType}
        placeholder="Select restaurant type"
        options={RESTAURANT_TYPES}
        onSelect={(item) => {
          setRestaurantType(item);
          clearError('restaurantType');
        }}
        error={errors.restaurantType}
      />

      <FormField
        label="Owner Name"
        required
        value={ownerName}
        onChangeText={(text) => {
          setOwnerName(text);
          clearError('ownerName');
        }}
        placeholder="Enter owner name here"
        error={errors.ownerName}
        autoCapitalize="words"
      />

      <FormField
        label="Email ID"
        required
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          clearError('email');
        }}
        placeholder="Enter email ID here"
        keyboardType="email-address"
        error={errors.email}
      />

      <FormField
        label="Phone Number"
        required
        prefix="+91"
        value={phone}
        onChangeText={(text) => {
          setPhone(text.replace(/[^0-9]/g, ''));
          setPhoneVerified(false);
          clearError('phone');
        }}
        placeholder="Enter phone number here"
        keyboardType="number-pad"
        maxLength={10}
        rightActionText={phoneVerified ? 'Verified' : 'Verify'}
        rightActionActive={phoneVerified || isValidPhone(phone)}
        onPressRightAction={handleOpenVerify}
        error={errors.phone}
      />

      <FormField
        label="Address"
        required
        value={address}
        onChangeText={(text) => {
          setAddress(text);
          clearError('address');
        }}
        placeholder="Enter complete address"
        error={errors.address}
        multiline
      />

      <DocumentUploadCard
        label="Upload your photo"
        required
        fileName={photoName}
        onPick={handlePickPhoto}
        error={errors.photo}
      />

      <CheckboxRow
        checked={agreed}
        onToggle={() => {
          setAgreed((prev) => !prev);
          clearError('agreed');
        }}
        error={errors.agreed}
      >
        <Text style={styles.termsText}>
          {'By creating an account, you are agreeing with the '}
          <Text style={styles.termsBold}>Terms of Use</Text>
          {' and '}
          <Text style={styles.termsBold}>Privacy Policy.</Text>
          <Text style={styles.asterisk}> *</Text>
        </Text>
      </CheckboxRow>

      <PrimaryButton title="Proceed" onPress={handleProceed} />

      <Modal
        visible={otpModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setOtpModalVisible(false)}
      >
        <VerifyOTPScreen
          asModalOverlay
          submitLabel="Verify Phone Number"
          phoneNumber={`+91 ${phone || '8943705339'}`}
          onEditPhone={() => setOtpModalVisible(false)}
          onVerifySuccess={() => {
            setPhoneVerified(true);
            setOtpModalVisible(false);
          }}
        />
      </Modal>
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
  termsText: {
    fontSize: typography.sizes.helper,
    lineHeight: 18,
    color: colors.textPrimary,
  },
  termsBold: {
    fontWeight: typography.weights.semibold,
  },
  asterisk: {
    color: colors.primary,
  },
});
