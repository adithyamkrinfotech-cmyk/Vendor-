import { useState } from 'react';
import BankDetailsScreen from '../features/restaurantSetup/screens/BankDetailsScreen';
import RegistrationSuccessScreen from '../features/restaurantSetup/screens/RegistrationSuccessScreen';
import RestaurantSetupScreen from '../features/restaurantSetup/screens/RestaurantSetupScreen';
import UploadDocumentsScreen from '../features/restaurantSetup/screens/UploadDocumentsScreen';
import VerificationStatusScreen from '../features/restaurantSetup/screens/VerificationStatusScreen';
import { routeNames } from '../shared/constants/routeNames';

/**
 * Restaurant Setup & Verification flow navigator:
 * RestaurantSetup (with VerifyOTP modal)
 * -> VerificationStatus (checklist, step 2)
 * -> UploadDocuments / BankDetails
 * -> VerificationStatus ("Almost Done", step 3)
 * -> RegistrationSuccess ("Your All Set!")
 *
 * Integration note for RootNavigator.jsx:
 * - Replace local state with createNativeStackNavigator() once
 *   @react-navigation/native and @react-navigation/native-stack are installed,
 *   using screenOptions={{ headerShown: false }} and presentation: 'transparentModal'
 *   for VerifyOTP.
 */
export default function SetupNavigator({ onExitToAuth, onFinishSetup }) {
  const [currentRoute, setCurrentRoute] = useState(routeNames.RESTAURANT_SETUP);
  const [statusMode, setStatusMode] = useState('checklist');
  const [completedSteps, setCompletedSteps] = useState({
    setup: false,
    documents: false,
    bank: false,
  });
  const [verificationData, setVerificationData] = useState({
    personalInfo: 'approved',
    uploadDocument: 'rejected',
    bankDetail: 'pending',
    rejectionReason: 'PAN number and photo mismatch',
  });

  if (currentRoute === routeNames.UPLOAD_DOCUMENTS) {
    return (
      <UploadDocumentsScreen
        onBack={() => setCurrentRoute(routeNames.VERIFICATION_STATUS)}
        onProceedSuccess={() => {
          setCompletedSteps((prev) => ({ ...prev, documents: true }));
          if (statusMode === 'status') {
            setVerificationData({
              personalInfo: 'approved',
              uploadDocument: 'approved',
              bankDetail: 'approved',
              rejectionReason: '',
            });
          }
          setCurrentRoute(routeNames.VERIFICATION_STATUS);
        }}
      />
    );
  }

  if (currentRoute === routeNames.BANK_DETAILS) {
    return (
      <BankDetailsScreen
        onBack={() => setCurrentRoute(routeNames.VERIFICATION_STATUS)}
        onProceedSuccess={() => {
          setCompletedSteps((prev) => ({ ...prev, bank: true }));
          setCurrentRoute(routeNames.VERIFICATION_STATUS);
        }}
      />
    );
  }

  if (currentRoute === routeNames.VERIFICATION_STATUS) {
    return (
      <VerificationStatusScreen
        mode={statusMode}
        completedSteps={completedSteps}
        verificationData={verificationData}
        onBack={() => {
          if (statusMode === 'status') {
            setStatusMode('checklist');
          } else {
            setCurrentRoute(routeNames.RESTAURANT_SETUP);
          }
        }}
        onOpenSetup={() => setCurrentRoute(routeNames.RESTAURANT_SETUP)}
        onOpenDocuments={() => setCurrentRoute(routeNames.UPLOAD_DOCUMENTS)}
        onOpenBank={() => setCurrentRoute(routeNames.BANK_DETAILS)}
        onSubmitChecklist={() => setStatusMode('status')}
        onGoToDashboard={() =>
          setCurrentRoute(routeNames.REGISTRATION_SUCCESS)
        }
      />
    );
  }

  if (currentRoute === routeNames.REGISTRATION_SUCCESS) {
    return (
      <RegistrationSuccessScreen
        onBack={() => setCurrentRoute(routeNames.VERIFICATION_STATUS)}
        onGoToDashboard={onFinishSetup}
      />
    );
  }

  return (
    <RestaurantSetupScreen
      onBack={onExitToAuth}
      onProceedSuccess={() => {
        setCompletedSteps((prev) => ({ ...prev, setup: true }));
        setStatusMode('checklist');
        setCurrentRoute(routeNames.VERIFICATION_STATUS);
      }}
    />
  );
}
